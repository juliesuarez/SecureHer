"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

// Passwordless sign-in via magic link. No passwords to store or leak — the user
// gets a one-time link by email. Best security/effort ratio for a capstone.
export function AuthForm() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    setLoading(false);
    if (error) setError(error.message);
    else setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-semibold">Check your email</h2>
        <p className="mt-1 text-sm text-slate-600">
          We sent a secure sign-in link to <strong>{email}</strong>. Open it on
          this device to continue.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-slate-200 bg-white p-6"
    >
      <h2 className="font-semibold">Sign in to continue</h2>
      <p className="mt-1 text-sm text-slate-600">
        Your reports are private to you. We use a one-time email link — no
        password needed.
      </p>
      <label htmlFor="email" className="mt-4 block text-sm font-medium">
        Email address
      </label>
      <input
        id="email"
        type="email"
        required
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
        placeholder="you@example.com"
      />
      {error && <p className="mt-2 text-sm text-severity-critical">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="mt-4 w-full rounded-lg bg-brand px-4 py-2.5 font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
      >
        {loading ? "Sending…" : "Send me a sign-in link"}
      </button>
    </form>
  );
}
