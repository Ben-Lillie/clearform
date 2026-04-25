"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, Pause, Play, Square } from "lucide-react";
import { localeForLanguage, pickVoice } from "@/lib/speech";

const STATES = { IDLE: "idle", PLAYING: "playing", PAUSED: "paused" };

export default function ReadAloudButton({ text, language }) {
  const [supported, setSupported] = useState(false);
  const [state, setState] = useState(STATES.IDLE);
  const utteranceRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      setSupported(true);
      const onVoicesChanged = () => {};
      window.speechSynthesis.addEventListener?.("voiceschanged", onVoicesChanged);
      return () => {
        window.speechSynthesis.cancel();
        window.speechSynthesis.removeEventListener?.("voiceschanged", onVoicesChanged);
      };
    }
    return undefined;
  }, []);

  if (!supported || !text) return null;

  const start = () => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const locale = localeForLanguage(language);
    utterance.lang = locale;
    const voice = pickVoice(locale);
    if (voice) utterance.voice = voice;
    utterance.rate = 0.95;
    utterance.onend = () => setState(STATES.IDLE);
    utterance.onerror = () => setState(STATES.IDLE);
    utteranceRef.current = utterance;
    setState(STATES.PLAYING);
    window.speechSynthesis.speak(utterance);
  };

  const pause = () => {
    window.speechSynthesis.pause();
    setState(STATES.PAUSED);
  };
  const resume = () => {
    window.speechSynthesis.resume();
    setState(STATES.PLAYING);
  };
  const stop = () => {
    window.speechSynthesis.cancel();
    setState(STATES.IDLE);
  };

  const baseBtn =
    "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer";

  if (state === STATES.PLAYING) {
    return (
      <div className="inline-flex items-center gap-1.5 print:hidden">
        <button
          onClick={pause}
          className={`${baseBtn} bg-primary-50 text-primary-700 hover:bg-primary-100`}
          aria-label="Pause reading"
        >
          <Pause className="w-3.5 h-3.5" /> Pause
        </button>
        <button
          onClick={stop}
          className={`${baseBtn} bg-gray-100 text-gray-700 hover:bg-gray-200`}
          aria-label="Stop reading"
        >
          <Square className="w-3.5 h-3.5" /> Stop
        </button>
      </div>
    );
  }

  if (state === STATES.PAUSED) {
    return (
      <div className="inline-flex items-center gap-1.5 print:hidden">
        <button
          onClick={resume}
          className={`${baseBtn} bg-primary-50 text-primary-700 hover:bg-primary-100`}
          aria-label="Resume reading"
        >
          <Play className="w-3.5 h-3.5" /> Resume
        </button>
        <button
          onClick={stop}
          className={`${baseBtn} bg-gray-100 text-gray-700 hover:bg-gray-200`}
          aria-label="Stop reading"
        >
          <Square className="w-3.5 h-3.5" /> Stop
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={start}
      className={`${baseBtn} bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 print:hidden`}
      aria-label="Read this guide aloud"
    >
      <Volume2 className="w-3.5 h-3.5" /> Read aloud
    </button>
  );
}
