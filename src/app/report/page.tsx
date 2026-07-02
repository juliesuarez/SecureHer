"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { AuthForm } from "@/components/AuthForm";
import { SeverityBadge } from "@/components/SeverityBadge";
import {
  INCIDENT_TYPES,
  INCIDENT_TYPE_LABELS,
  type Incident,
  type IncidentType,
} from "@/lib/types";

export default function ReportPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [type, setType] = useState<IncidentType>("harassment");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Incident | null>(null);

  useEffect(() => {
    // Guard: if Supabase isn't configured, don't crash — just show the form
    // gated behind sign-in (which will explain it's unavailable).
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
      setAuthed(false);
      return;
    }
    try {
      const supabase = createClient();
      supabase.auth.getUser().then(({ data }) => setAuthed(!!data.user));
    } catch {
      setAuthed(false);
    }
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const res = await fetch("/api/incidents", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, description }),
    });
    const json = await res.json();
    setSubmitting(false);

    if (!res.ok) {
      setError(json.error ?? "Something went wrong.");
      return;
    }
    setResult(json.incident as Incident);
    setDescription("");
  }

  if (authed === null) return <p className="text-slate-500">Loading…</p>;
  if (!authed) {
    return (
      <div className="max-w-md">
        <h1 className="mb-4 text-2xl font-bold">Report an incident</h1>
        <AuthForm />
      </div>
    );
  }

  if (result) {
    const fr = result.ai_first_response;
    return (
      <div className="max-w-2xl space-y-4">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold">Report received</h1>
          <SeverityBadge severity={result.severity} />
        </div>
        {fr && (
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <p className="font-medium text-slate-800">{fr.summary}</p>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-slate-700">
              {fr.steps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
            <p className="mt-4 text-xs text-slate-400">
              Guidance source: {fr.source === "ai" ? "AI assistant" : "SecureHer rulebook"}
            </p>
          </div>
        )}
        <div className="flex gap-3">
          <Link href="/dashboard" className="rounded-lg bg-brand px-4 py-2 font-semibold text-white hover:bg-brand-dark">
            Track this in my dashboard
          </Link>
          <button
            onClick={() => setResult(null)}
            className="rounded-lg border border-slate-300 px-4 py-2 font-semibold"
          >
            Report another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold">Report an incident</h1>
      <p className="mt-1 text-slate-600">
        Tell us what happened. You&apos;ll get immediate guidance and can track
        the status afterwards. Your report is private to you.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div>
          <label htmlFor="type" className="block text-sm font-medium">
            What kind of incident?
          </label>
          <select
            id="type"
            value={type}
            onChange={(e) => setType(e.target.value as IncidentType)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
          >
            {INCIDENT_TYPES.map((t) => (
              <option key={t} value={t}>
                {INCIDENT_TYPE_LABELS[t]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium">
            What happened?
          </label>
          <textarea
            id="description"
            required
            minLength={10}
            maxLength={5000}
            rows={6}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
            placeholder="Describe what happened. Don't include passwords or OTPs."
          />
          <p className="mt-1 text-xs text-slate-400">
            {description.length}/5000 · Avoid sharing passwords, PINs, or OTPs.
          </p>
        </div>

        {error && <p className="text-sm text-severity-critical">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="rounded-lg bg-brand px-5 py-2.5 font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
        >
          {submitting ? "Getting guidance…" : "Submit & get guidance"}
        </button>
      </form>
    </div>
  );
}
