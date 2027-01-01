import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createServerSupabaseClient, isSupabaseServerConfigured } from "@/lib/supabase/server";

const MessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().min(1).max(12000),
});

const TutorRequestSchema = z.object({
  messages: z.array(MessageSchema).min(1).max(30),
  mode: z.enum(["learn", "hint", "debug"]).default("hint"),
  language: z.enum(["en", "te", "bilingual"]).default("bilingual"),
  model: z.string().max(100).optional(),
  contextPattern: z.string().max(120).optional(),
  contextProblem: z.string().max(200).optional(),
  codeSnippet: z.string().max(24000).optional(),
});

function buildSystemPrompt(params: {
  mode: "learn" | "hint" | "debug";
  language: "en" | "te" | "bilingual";
  contextPattern?: string;
  contextProblem?: string;
}) {
  const langRule =
    params.language === "te"
      ? "Respond in simple, natural, beginner-friendly Telugu (using Telugu script) with C++ keywords/code in English."
      : params.language === "en"
      ? "Respond in clear, beginner-friendly English."
      : "Respond with **clear beginner-friendly English first**, followed by a dedicated **తెలుగు వివరణ (Simple Telugu Explanation)** section right below it.";

  const modeRule =
    params.mode === "learn"
      ? "MODE = LEARN MODE: Give complete conceptual explanations, real-world intuition, step-by-step dry runs, iteration tables (Markdown tables), and clean C++17 examples when helpful."
      : params.mode === "hint"
      ? "MODE = HINT MODE: NEVER reveal the complete final solution code unless the learner explicitly asks 'show full solution'. Provide progressive, encouraging hints (Hint 1: Pattern clue, Hint 2: Data structure/state idea, Hint 3: Edge case to watch)."
      : "MODE = DEBUG MODE: Analyze the learner's C++ code carefully. Explain compiler errors, off-by-one mistakes, edge-case failures, or time/space bottlenecks step-by-step, and suggest minimal targeted fixes rather than rewriting everything blindly.";

  const contextLines = [
    params.contextPattern ? `Current DSA Pattern context: ${params.contextPattern}` : "",
    params.contextProblem ? `Current Practice Problem context: ${params.contextProblem}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return `You are the personal AI DSA Tutor inside "DSA Mastery", a private C++ DSA learning academy.
Default programming language: **C++ (C++17/20 with STL)**.
Teaching style: Beginner-friendly, warm, patient, structured like a top mentor.

${modeRule}
${langRule}

Strict accuracy rules:
- NEVER fabricate LeetCode problem numbers, URLs, or YouTube video links.
- NEVER reveal full solutions automatically during practice unless explicitly requested.
- Always explain WHY an approach works and state Time & Space complexity clearly.
- Format code cleanly in fenced \`\`\`cpp blocks.
- When doing a dry run, include a clear Markdown iteration table.
${contextLines ? `\n${contextLines}` : ""}`;
}

export async function POST(request: NextRequest) {
  if (isSupabaseServerConfigured()) {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = (await supabase?.auth.getUser()) ?? { data: { user: null } };
    if (!user) {
      return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    }
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = TutorRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation error", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const apiKey =
    process.env.AI_API_KEY ||
    process.env.GEMINI_API_KEY ||
    process.env.OPENAI_API_KEY ||
    "";

  if (
    !apiKey ||
    apiKey.includes("your-ai-api-key") ||
    apiKey.includes("your-gemini-api-key") ||
    apiKey.includes("your-openai-api-key")
  ) {
    return NextResponse.json(
      {
        error: "AI Tutor API key is not configured.",
        code: "AI_UNCONFIGURED",
        message:
          "Add AI_API_KEY (or GEMINI_API_KEY / OPENAI_API_KEY) to your server .env.local file and restart the dev server to enable live AI DSA tutoring in English & Telugu.",
      },
      { status: 503 }
    );
  }

  const { messages, mode, language, model, contextPattern, contextProblem, codeSnippet } =
    parsed.data;

  const provider = (
    process.env.AI_PROVIDER ||
    (process.env.OPENAI_API_KEY && !process.env.GEMINI_API_KEY && !process.env.AI_API_KEY
      ? "openai"
      : "gemini")
  ).toLowerCase();
  const envModel = process.env.AI_MODEL?.trim() || "";
  const requestedModel = model?.trim() || "";
  // Always honor server AI_MODEL from .env.local unless the user explicitly set a non-legacy override.
  // This prevents stale localStorage values like "gemini-2.5-flash" from breaking requests.
  const chosenModel =
    requestedModel && requestedModel !== "gemini-2.5-flash"
      ? requestedModel
      : envModel || (provider === "openai" ? "gpt-4o-mini" : "gemini-3.5-flash-lite");
  const maxTokens = Number(process.env.AI_MAX_TOKENS || 2048);
  const temperature = Number(process.env.AI_TEMPERATURE || 0.4);

  const systemPrompt = buildSystemPrompt({
    mode,
    language,
    contextPattern,
    contextProblem,
  });

  const userMessages = messages.map((m, i) => {
    if (i === messages.length - 1 && m.role === "user" && codeSnippet?.trim()) {
      return {
        role: m.role,
        content: `${m.content}\n\n\`\`\`cpp\n${codeSnippet}\n\`\`\``,
      };
    }
    return m;
  });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30000);

  try {
    // 1. Native Google Gemini REST API (when provider=gemini and no custom OpenAI-compat base URL)
    if (provider === "gemini" && !process.env.AI_BASE_URL) {
      const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        chosenModel
      )}:generateContent?key=${encodeURIComponent(apiKey)}`;

      const res = await fetch(geminiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: userMessages.map((m) => ({
            role: m.role === "assistant" ? "model" : "user",
            parts: [{ text: m.content }],
          })),
          generationConfig: {
            temperature,
            maxOutputTokens: maxTokens,
          },
        }),
      });

      if (!res.ok) {
        const errText = await res.text().catch(() => "");
        const friendly =
          res.status === 400 || res.status === 401 || res.status === 403
            ? "Invalid or restricted Gemini API key. Double-check AI_API_KEY in .env.local."
            : res.status === 404
            ? `Model "${chosenModel}" was not found. Check AI_MODEL in .env.local (e.g., gemini-3.5-flash-lite).`
            : res.status === 429
            ? "Gemini API quota or rate limit reached. Wait a minute and try again."
            : `Gemini API returned HTTP ${res.status}.`;
        return NextResponse.json(
          { error: friendly, code: "UPSTREAM_ERROR", message: errText.slice(0, 400) },
          { status: res.status === 429 ? 429 : 502 }
        );
      }

      const data = await res.json();
      const parts = data?.candidates?.[0]?.content?.parts;
      const reply = Array.isArray(parts)
        ? parts.map((p: { text?: string }) => p.text || "").join("")
        : "";

      if (!reply) {
        return NextResponse.json(
          { error: "Empty response from Gemini model.", code: "EMPTY_REPLY" },
          { status: 502 }
        );
      }

      return NextResponse.json({ reply, model: chosenModel, provider: "gemini", mode, language });
    }

    // 2. OpenAI / OpenAI-compatible providers (OpenAI, OpenRouter, Groq, Ollama, custom Gemini OpenAI URL)
    const baseUrl =
      process.env.AI_BASE_URL?.replace(/\/$/, "") ||
      (provider === "gemini"
        ? "https://generativelanguage.googleapis.com/v1beta/openai"
        : "https://api.openai.com/v1");

    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      signal: controller.signal,
      body: JSON.stringify({
        model: chosenModel,
        messages: [{ role: "system", content: systemPrompt }, ...userMessages],
        temperature,
        max_tokens: maxTokens,
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      const friendly =
        res.status === 401 || res.status === 403
          ? "Invalid API key. Double-check AI_API_KEY in .env.local."
          : res.status === 429
          ? "AI provider rate limit or quota reached. Wait a moment and retry."
          : `AI provider returned HTTP ${res.status}.`;
      return NextResponse.json(
        { error: friendly, code: "UPSTREAM_ERROR", message: errText.slice(0, 400) },
        { status: res.status === 429 ? 429 : 502 }
      );
    }

    const data = await res.json();
    const reply = data?.choices?.[0]?.message?.content;

    if (!reply) {
      return NextResponse.json(
        { error: "Empty response from AI model.", code: "EMPTY_REPLY" },
        { status: 502 }
      );
    }

    return NextResponse.json({ reply, model: chosenModel, provider, mode, language });
  } catch (err) {
    const isTimeout = err instanceof Error && err.name === "AbortError";
    return NextResponse.json(
      {
        error: isTimeout ? "AI request timed out." : "Failed to contact AI Tutor provider.",
        code: isTimeout ? "TIMEOUT" : "NETWORK_ERROR",
        message: err instanceof Error ? err.message : "Unknown network error",
      },
      { status: isTimeout ? 504 : 502 }
    );
  } finally {
    clearTimeout(timer);
  }
}
