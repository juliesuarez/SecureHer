"use client";

import { useEffect, useState } from "react";
import { Square, Volume2 } from "lucide-react";
import { langInfo } from "@/i18n/dictionaries";
import { useLang } from "@/i18n/LangProvider";

// Reads text aloud with the phone's built-in voice. Most phones have English and
// Swahili voices but NOT Luganda or Runyankole, so the button only appears when
// a matching voice exists. (Next step: Sunbird AI speech for Ugandan languages.)
export function SpeakButton({ text }: { text: string }) {
  const { lang, t } = useLang();
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const code = langInfo(lang).speech;
    const pick = () => {
      const voices = window.speechSynthesis.getVoices();
      setVoice(voices.find((v) => v.lang.toLowerCase().startsWith(code)) ?? null);
    };
    pick();
    window.speechSynthesis.addEventListener("voiceschanged", pick);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", pick);
      window.speechSynthesis.cancel();
    };
  }, [lang]);

  if (!voice) return null;

  function toggle() {
    const synth = window.speechSynthesis;
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice;
    u.lang = voice!.lang;
    u.rate = 0.9;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    synth.cancel();
    synth.speak(u);
    setSpeaking(true);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex items-center gap-2 rounded-lg border-2 border-brand px-4 py-2.5 text-base font-semibold text-brand hover:bg-brand-light"
    >
      {speaking ? <Square aria-hidden className="h-5 w-5" /> : <Volume2 aria-hidden className="h-5 w-5" />}
      {speaking ? t.checker.stop : t.checker.readAloud}
    </button>
  );
}
