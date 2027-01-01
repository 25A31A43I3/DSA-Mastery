import { NextResponse } from "next/server";
import fs from "node:fs";

const DEFAULT_MSYS2_GPP = "C:\\msys64\\ucrt64\\bin\\g++.exe";

function hasLocalCompiler(): boolean {
  if (process.env.VERCEL || process.env.ENABLE_LOCAL_COMPILER === "false") {
    return false;
  }
  const configured = process.env.LOCAL_CPP_COMPILER_PATH?.trim() || DEFAULT_MSYS2_GPP;
  try {
    return fs.existsSync(configured);
  } catch {
    return false;
  }
}

export async function GET() {
  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
      process.env.NEXT_PUBLIC_SUPABASE_URL.startsWith("http") &&
      !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("your-project-id")
  );

  const localAvailable = hasLocalCompiler();

  const judge0Configured = Boolean(
    process.env.JUDGE0_API_URL &&
      !process.env.JUDGE0_API_URL.includes("your-") &&
      (process.env.JUDGE0_API_KEY
        ? !process.env.JUDGE0_API_KEY.includes("your-rapidapi")
        : !process.env.JUDGE0_API_URL.includes("rapidapi.com"))
  );

  const pistonConfigured = Boolean(
    process.env.PISTON_API_URL &&
      process.env.PISTON_API_URL.startsWith("http") &&
      !process.env.PISTON_API_URL.includes("your-")
  );

  const preferredCompiler = (process.env.COMPILER_PROVIDER || "auto").toLowerCase();
  const compilerProvider =
    preferredCompiler === "local" && localAvailable
      ? "local-msys2"
      : preferredCompiler === "judge0" && judge0Configured
      ? "judge0"
      : preferredCompiler === "piston" && pistonConfigured
      ? "piston"
      : localAvailable
      ? "local-msys2"
      : judge0Configured
      ? "judge0"
      : pistonConfigured
      ? "piston"
      : "unconfigured";

  const aiKey =
    process.env.AI_API_KEY ||
    process.env.GEMINI_API_KEY ||
    process.env.OPENAI_API_KEY ||
    "";
  const aiConfigured = Boolean(
    aiKey &&
      !aiKey.includes("your-ai-api-key") &&
      !aiKey.includes("your-gemini-api-key") &&
      !aiKey.includes("your-openai-api-key")
  );

  return NextResponse.json({
    ok: true,
    services: {
      supabase: supabaseConfigured,
      compiler: {
        available: compilerProvider !== "unconfigured",
        provider: compilerProvider,
      },
      aiTutor: {
        available: aiConfigured,
        provider: (
          process.env.AI_PROVIDER ||
          (process.env.OPENAI_API_KEY && !process.env.GEMINI_API_KEY && !process.env.AI_API_KEY
            ? "openai"
            : "gemini")
        ).toLowerCase(),
        model: process.env.AI_MODEL?.trim() || "gemini-3.5-flash-lite",
      },
    },
    allowPublicSignup: process.env.ALLOW_PUBLIC_SIGNUP === "true",
    timestamp: new Date().toISOString(),
  });
}
