"use client";

import { useEffect, useRef, useState } from "react";
import {
  Camera, CircleCheck, Flag, LoaderCircle, Lock, RotateCcw, Search,
  ShieldAlert, ShieldCheck, TriangleAlert, X, type LucideIcon,
} from "lucide-react";
import { useLang } from "@/i18n/LangProvider";
import { Icon } from "@/components/Icon";
import { SpeakButton } from "@/components/SpeakButton";
import { SCAM_PATTERNS } from "@/lib/uganda";
import type { CheckResult, Verdict } from "@/lib/scam/check";

const EXAMPLE_IDS = ["wrong-transfer", "fake-promo", "job-abroad", "hacked-relative", "sim-swap"];
const EXAMPLES = SCAM_PATTERNS.filter((p) => EXAMPLE_IDS.includes(p.id));

const STYLE: Record<Verdict, { box: string; icon: LucideIcon; text: string; badge: string }> = {
  scam: { box: "border-red-600 bg-red-50", icon: ShieldAlert, text: "text-red-700", badge: "bg-red-600" },
  careful: { box: "border-amber-500 bg-amber-50", icon: TriangleAlert, text: "text-amber-700", badge: "bg-amber-500" },
  ok: { box: "border-green-600 bg-green-50", icon: ShieldCheck, text: "text-green-700", badge: "bg-green-600" },
};

type Img = { mimeType: "image/jpeg"; data: string; preview: string };

// Shrink photos on the phone before upload: saves the user's data bundle and
// keeps requests small. Max 1280px on the long side, JPEG quality 0.8.
async function shrinkImage(file: File): Promise<Img> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = reject;
      el.src = url;
    });
    const scale = Math.min(1, 1280 / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.8);
    return { mimeType: "image/jpeg", data: dataUrl.split(",")[1], preview: dataUrl };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function ScamChecker() {
  const { lang, t } = useLang();
  const c = t.checker;
  const [text, setText] = useState("");
  const [image, setImage] = useState<Img | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CheckResult | null>(null);
  const [reported, setReported] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  // Show the verdict from its top on small screens.
  useEffect(() => {
    if (result) topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [result]);

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    try {
      const img = await shrinkImage(file);
      if (img.data.length > 2_800_000) throw new Error("too big");
      setImage(img);
    } catch {
      setError(c.tooBig);
    }
  }

  async function check(e?: React.FormEvent, overrideText?: string) {
    e?.preventDefault();
    const message = (overrideText ?? text).trim();
    if (!message && !image) {
      setError(c.empty);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: message || undefined,
          image: image ? { mimeType: image.mimeType, data: image.data } : undefined,
          lang,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setResult(json as CheckResult);
      setReported(false);
    } catch (err) {
      setError((err as Error).message || c.error);
    } finally {
      setLoading(false);
    }
  }

  async function report() {
    if (!result) return;
    setReported(true);
    await fetch("/api/scam-reports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ category: result.category === "none" ? "other" : result.category }),
    }).catch(() => {});
  }

  function reset() {
    setResult(null);
    setText("");
    setImage(null);
    setError(null);
    if (fileRef.current) fileRef.current.value = "";
  }

  if (result) {
    const s = STYLE[result.verdict];
    const label = t.verdict[result.verdict];
    const spoken = `${label}. ${result.reason} ${c.doNow}: ${result.steps.join(" ")}`;
    return (
      <div ref={topRef} className="scroll-mt-32 space-y-4" aria-live="polite">
        <div className={`rounded-2xl border-4 p-5 sm:p-6 ${s.box}`}>
          <p className={`flex items-center gap-3 text-3xl font-extrabold ${s.text}`}>
            <span className={`flex h-12 w-12 items-center justify-center rounded-full text-white ${s.badge}`}>
              <s.icon aria-hidden className="h-7 w-7" strokeWidth={2.5} />
            </span>
            {label}
          </p>
          <p className="mt-4 text-sm font-bold uppercase tracking-wide text-slate-500">{c.why}</p>
          <p className="mt-1 text-lg text-slate-900">{result.reason}</p>
          <p className="mt-4 text-sm font-bold uppercase tracking-wide text-slate-500">{c.doNow}</p>
          <ol className="mt-2 space-y-2">
            {result.steps.map((step, i) => (
              <li key={i} className="flex gap-3 text-lg text-slate-900">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white font-bold">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <p className="mt-4 text-xs text-slate-500">
            {result.source === "ai" ? c.sourceAi : c.sourceRules} · {c.privacy}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <SpeakButton text={spoken} />
          {result.verdict !== "ok" &&
            (reported ? (
              <p className="rounded-lg bg-brand-light px-4 py-2.5 text-base font-medium text-brand-dark">
                <CircleCheck aria-hidden className="mr-1.5 inline h-5 w-5" /> {c.reported}
              </p>
            ) : (
              <button
                type="button"
                onClick={report}
                className="inline-flex items-center gap-2 rounded-lg border-2 border-slate-300 bg-white px-4 py-2.5 text-base font-semibold"
              >
                <Flag aria-hidden className="h-5 w-5" /> {c.report}
              </button>
            ))}
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-base font-semibold text-white hover:bg-brand-dark"
          >
            <RotateCcw aria-hidden className="h-5 w-5" /> {c.another}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={check} className="space-y-4">
      <label htmlFor="message" className="sr-only">
        {c.label}
      </label>
      <textarea
        id="message"
        rows={5}
        maxLength={4000}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={c.placeholder}
        className="w-full rounded-2xl border-2 border-slate-300 bg-white p-4 text-lg focus:border-brand"
      />

      {image ? (
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image.preview} alt="" className="h-20 w-20 rounded-lg border object-cover" />
          <button
            type="button"
            onClick={() => {
              setImage(null);
              if (fileRef.current) fileRef.current.value = "";
            }}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-base"
          >
            <X aria-hidden className="mr-1 inline h-4 w-4" /> {c.removeImage}
          </button>
        </div>
      ) : (
        <div>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-dashed border-slate-400 bg-white px-4 py-3 text-base font-semibold text-slate-700 hover:border-brand">
            <Camera aria-hidden className="h-5 w-5" /> {c.upload}
            <input ref={fileRef} type="file" accept="image/*" onChange={onFile} className="sr-only" />
          </label>
          <p className="mt-1 text-sm text-slate-500">{c.uploadTip}</p>
        </div>
      )}

      {error && <p className="text-base font-medium text-red-700">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand px-6 py-4 text-xl font-bold text-white hover:bg-brand-dark disabled:opacity-60 sm:w-auto"
      >
        {loading ? (
          <LoaderCircle aria-hidden className="h-6 w-6 animate-spin" />
        ) : (
          <Search aria-hidden className="h-6 w-6" strokeWidth={2.5} />
        )}
        {loading ? c.checking : c.check}
      </button>
      <p className="flex items-center gap-1.5 text-sm text-slate-600">
        <Lock aria-hidden className="h-4 w-4" /> {c.privacy}
      </p>

      <div>
        <p className="text-sm font-semibold text-slate-600">{c.examples}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {EXAMPLES.map((ex) => (
            <button
              key={ex.id}
              type="button"
              onClick={() => {
                setText(ex.example);
                check(undefined, ex.example);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-sm hover:border-brand"
            >
              <Icon name={ex.icon} className="h-4 w-4 text-brand" /> {t.patterns[ex.id]}
            </button>
          ))}
        </div>
      </div>
    </form>
  );
}
