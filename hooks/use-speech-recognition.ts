"use client";
import { useCallback, useEffect, useRef, useState } from "react";

type RecognitionEventLike = Event & { results: { length: number; [index: number]: { 0: { transcript: string } } } };
type RecognitionErrorLike = Event & { error: string };
type RecognitionInstance = { continuous: boolean; interimResults: boolean; lang: string; start: () => void; stop: () => void; abort: () => void; onresult: ((event: RecognitionEventLike) => void) | null; onerror: ((event: RecognitionErrorLike) => void) | null; onend: (() => void) | null };
type RecognitionConstructor = new () => RecognitionInstance;

export function useSpeechRecognition(language = "en-US", onTranscript?: (text: string) => void) {
  const recognition = useRef<RecognitionInstance | null>(null);
  const startTime = useRef(0);
  const [status, setStatus] = useState<"idle" | "listening" | "paused" | "unsupported" | "error">("idle");
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState("");
  const [transcript, setTranscript] = useState("");
  const supported = typeof window !== "undefined" && Boolean((window as unknown as { SpeechRecognition?: RecognitionConstructor; webkitSpeechRecognition?: RecognitionConstructor }).SpeechRecognition || (window as unknown as { webkitSpeechRecognition?: RecognitionConstructor }).webkitSpeechRecognition);

  useEffect(() => { if (!supported) setStatus("unsupported"); }, [supported]);
  useEffect(() => { if (status !== "listening") return; const interval = window.setInterval(() => setDuration(Math.floor((Date.now() - startTime.current) / 1000)), 1000); return () => window.clearInterval(interval); }, [status]);
  const stop = useCallback(() => { recognition.current?.stop(); setStatus("idle"); }, []);
  const start = useCallback(() => {
    if (!supported) { setStatus("unsupported"); setError("Speech recognition is not available in this browser. You can still type your idea."); return; }
    const Win = window as unknown as { SpeechRecognition?: RecognitionConstructor; webkitSpeechRecognition?: RecognitionConstructor };
    const Constructor = Win.SpeechRecognition || Win.webkitSpeechRecognition;
    if (!Constructor) return;
    const instance = new Constructor(); recognition.current = instance; instance.continuous = true; instance.interimResults = true; instance.lang = language;
    instance.onresult = (event) => { let text = ""; for (let i = 0; i < event.results.length; i += 1) text += event.results[i][0].transcript; setTranscript(text); onTranscript?.(text); };
    instance.onerror = (event) => { setError(event.error === "not-allowed" ? "Microphone permission was not granted." : "Voice capture stopped. Please try again."); setStatus("error"); };
    instance.onend = () => setStatus((current) => current === "paused" ? "paused" : "idle");
    setError(""); setTranscript(""); setDuration(0); startTime.current = Date.now(); setStatus("listening"); instance.start();
  }, [language, onTranscript, supported]);
  const pause = useCallback(() => { recognition.current?.stop(); setStatus("paused"); }, []);
  const resume = useCallback(() => start(), [start]);
  useEffect(() => () => recognition.current?.abort(), []);
  return { supported, status, duration, transcript, error, start, stop, pause, resume };
}
