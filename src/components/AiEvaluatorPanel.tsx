"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Loader2,
  Mic,
  MicOff,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  MessageSquareQuote,
  Settings2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import type { AiEvalRequest, AiEvalResult } from "@/app/api/ai/evaluate/route";
import { fetchAiStatus, getLocalGroqKey, runAiEvaluation } from "@/lib/groqClient";

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}
interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
}
interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}
interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((ev: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface AiEvaluatorPanelProps {
  mode: AiEvalRequest["mode"];
  subject: AiEvalRequest["subject"];
  topic: string;
  prompt: string;
  context?: string;
  title?: string;
  description?: string;
  placeholder?: string;
  initialText?: string;
  enableVoice?: boolean;
  onTextChange?: (text: string) => void;
  onEvaluated?: (result: AiEvalResult) => void;
}

export function AiEvaluatorPanel({
  mode,
  subject,
  topic,
  prompt,
  context,
  title = "AI-sensor (Groq)",
  description = "Skriv svaret eller utregningen din og få umiddelbar norsk sensorvurdering med karakterestimat (1–6).",
  placeholder = "Skriv svaret ditt her...",
  initialText,
  enableVoice = false,
  onTextChange,
  onEvaluated,
}: AiEvaluatorPanelProps) {
  const [answer, setAnswer] = useState(initialText ?? "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [missingKey, setMissingKey] = useState(false);
  const [result, setResult] = useState<AiEvalResult | null>(null);
  const [showModelAnswer, setShowModelAnswer] = useState(false);

  const [aiReadyLabel, setAiReadyLabel] = useState<"checking" | "server" | "local" | "unconfigured">("checking");
  const [listening, setListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  useEffect(() => {
    if (initialText !== undefined) {
      setAnswer(initialText);
    }
  }, [initialText]);

  useEffect(() => {
    let active = true;
    const localKey = getLocalGroqKey();
    fetchAiStatus().then((st) => {
      if (!active) return;
      if (localKey) {
        setAiReadyLabel("local");
      } else if (st.configuredOnServer) {
        setAiReadyLabel("server");
      } else {
        setAiReadyLabel("unconfigured");
      }
    });

    if (typeof window !== "undefined") {
      const w = window as unknown as {
        SpeechRecognition?: new () => SpeechRecognitionInstance;
        webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
      };
      setSpeechSupported(Boolean(w.SpeechRecognition || w.webkitSpeechRecognition));
    }

    return () => {
      active = false;
      recognitionRef.current?.stop();
    };
  }, []);

  const updateAnswer = (next: string) => {
    setAnswer(next);
    onTextChange?.(next);
  };

  const toggleVoice = () => {
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }
    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Ctor) return;

    const rec = new Ctor();
    rec.lang = "nb-NO";
    rec.continuous = true;
    rec.interimResults = false;
    rec.onresult = (ev) => {
      let chunk = "";
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        if (ev.results[i].isFinal) {
          chunk += ev.results[i][0].transcript + " ";
        }
      }
      if (chunk.trim()) {
        setAnswer((prev) => {
          const next = (prev ? prev.trimEnd() + " " : "") + chunk.trim();
          onTextChange?.(next);
          return next;
        });
      }
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    recognitionRef.current = rec;
    setListening(true);
    rec.start();
  };

  const handleEvaluate = async () => {
    setError(null);
    setMissingKey(false);
    setLoading(true);
    setShowModelAnswer(false);

    const res = await runAiEvaluation({
      mode,
      subject,
      topic,
      prompt,
      studentAnswer: answer,
      context,
    });

    setLoading(false);
    if (!res.ok) {
      setError(res.error);
      if (res.code === "MISSING_API_KEY") {
        setMissingKey(true);
      }
      return;
    }
    setResult(res.data);
    onEvaluated?.(res.data);
  };

  const gradeBadgeStyle = (grade: number) => {
    if (grade >= 5) return "bg-emerald-600 text-white";
    if (grade >= 3) return "bg-blue-600 text-white";
    return "bg-rose-600 text-white";
  };

  return (
    <div className="rounded-2xl border border-violet-200/80 dark:border-violet-900/60 bg-white dark:bg-[#111827] p-5 sm:p-6 space-y-4 shadow-xs">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-violet-700 dark:text-violet-400 font-extrabold text-sm">
            <Sparkles className="h-4 w-4" />
            <span>{title}</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">{description}</p>
        </div>

        <div className="shrink-0">
          {aiReadyLabel === "server" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/60">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Groq AI aktiv (server)
            </span>
          )}
          {aiReadyLabel === "local" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-sky-300 border border-blue-200/70 dark:border-blue-800/60">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              Groq AI aktiv (egen nøkkel)
            </span>
          )}
          {aiReadyLabel === "unconfigured" && (
            <Link
              href="/verktoy?tab=innstillinger"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60 hover:underline"
            >
              <Settings2 className="h-3 w-3" />
              Legg inn gratis Groq-nøkkel
            </Link>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <textarea
          rows={5}
          value={answer}
          onChange={(e) => updateAnswer(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {enableVoice && speechSupported && (
              <button
                type="button"
                onClick={toggleVoice}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                  listening
                    ? "bg-rose-600 text-white border-rose-600 animate-pulse"
                    : "bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                {listening ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
                <span>{listening ? "Stopp opptak..." : "Snakk inn svar (Norsk)"}</span>
              </button>
            )}
            <span className="text-[11px] text-slate-400">{answer.trim().length} tegn</span>
          </div>

          <button
            type="button"
            disabled={loading || answer.trim().length < 10}
            onClick={handleEvaluate}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            <span>{loading ? "Sensoren vurderer..." : "Vurder med AI-sensor"}</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/60 p-3.5 flex items-start gap-2.5 text-xs text-rose-800 dark:text-rose-200">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <p>{error}</p>
            {missingKey && (
              <Link
                href="/verktoy?tab=innstillinger"
                className="inline-flex items-center gap-1 font-bold underline text-rose-900 dark:text-rose-100"
              >
                Gå til Innstillinger for å legge inn Groq API-nøkkel →
              </Link>
            )}
          </div>
        </div>
      )}

      {result && (
        <div className="rounded-2xl border border-violet-200 dark:border-violet-800/60 bg-violet-50/40 dark:bg-violet-950/20 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={`h-12 w-12 rounded-2xl font-mono text-2xl font-extrabold flex items-center justify-center shadow-xs ${gradeBadgeStyle(
                  result.grade
                )}`}
              >
                {result.grade}
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                  Karakterestimat fra AI-sensor
                </div>
                <div className="text-[11px] text-slate-500 font-mono">Modell: {result.modelUsed}</div>
              </div>
            </div>
          </div>

          <p className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed font-medium">
            {result.summary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {result.strengths.length > 0 && (
              <div className="rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/50 p-3.5 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Dette gjorde du bra</span>
                </div>
                <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300 list-disc list-inside">
                  {result.strengths.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
            )}

            {result.improvements.length > 0 && (
              <div className="rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/50 p-3.5 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
                  <TrendingUp className="h-3.5 w-3.5" />
                  <span>Slik løfter du karakteren</span>
                </div>
                <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300 list-disc list-inside">
                  {result.improvements.map((imp, i) => (
                    <li key={i}>{imp}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {result.missingConcepts.length > 0 && (
            <div className="space-y-1.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Nøkkelbegreper / formler å ta med
              </div>
              <div className="flex flex-wrap gap-1.5">
                {result.missingConcepts.map((c, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 border border-violet-200 dark:border-violet-800 text-violet-800 dark:text-violet-300"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          )}

          {result.followUpQuestion && (
            <div className="rounded-xl bg-slate-900 text-white p-3.5 flex items-start gap-2.5 text-xs">
              <MessageSquareQuote className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-sky-300 mb-0.5">Neste oppfølgingsspørsmål fra sensor:</div>
                <p className="text-slate-100 leading-relaxed">«{result.followUpQuestion}»</p>
              </div>
            </div>
          )}

          {result.modelAnswer && (
            <div>
              <button
                type="button"
                onClick={() => setShowModelAnswer((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 dark:text-violet-300 hover:underline cursor-pointer"
              >
                {showModelAnswer ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                <span>{showModelAnswer ? "Skjul karakter 6-eksempel" : "Vis eksempel på karakter 6-svar"}</span>
              </button>
              {showModelAnswer && (
                <div className="mt-2 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 p-3.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                  {result.modelAnswer}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
