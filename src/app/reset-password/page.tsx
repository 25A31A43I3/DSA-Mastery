"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const supabase = createClient();
    if (!supabase) return;
    const { error: err } = await supabase.auth.updateUser({ password });
    if (err) {
      setError(err.message);
    } else {
      setStatus("Password updated! Redirecting to dashboard...");
      setTimeout(() => router.push("/"), 1400);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg-app)] p-6">
      <div className="card-surface w-full max-w-md rounded-2xl p-8">
        <div className="mb-5 flex items-center gap-2.5">
          <KeyRound className="h-6 w-6 text-indigo-500" />
          <h1 className="text-xl font-bold">Set New Password</h1>
        </div>
        <form onSubmit={handleUpdate} className="space-y-4">
          <input
            type="password"
            minLength={8}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="New strong password (min 8 chars)"
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-4 py-2.5 text-sm outline-none focus:border-indigo-500"
          />
          {error && <p className="text-xs text-rose-500">{error}</p>}
          {status && <p className="text-xs text-emerald-500">{status}</p>}
          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}
