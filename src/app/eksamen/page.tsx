"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  GraduationCap,
  Calculator,
  FlaskConical,
  Timer,
  Play,
  Pause,
  RotateCcw,
  Shuffle,
  CheckCircle2,
  XCircle,
  Award,
  MessageSquareText,
  BookOpenCheck,
} from "lucide-react";
import { MATH_MOCK_EXAM, ORAL_EXAM_PROMPTS } from "@/data/examAndCards";
import { useProgress } from "@/context/ProgressContext";
import { AiEvaluatorPanel } from "@/components/AiEvaluatorPanel";
import { isNumericAnswerCorrect, parseMathAnswer } from "@/lib/mathAnswer";

const MATH_OPEN_TASKS = [
  {
    id: "open-m1",
    title: "Modellering & gyldighetsområde",
    prompt:
      "Antall elbiler i en kommune modelleres med funksjonen E(t) = 1 200 · 1,18ᵗ, der t er antall år etter 2024.\n1) Forklar hva tallene 1 200 og 1,18 betyr i praksis.\n2) Regn ut hvor mange elbiler modellen gir i 2029 (t = 5).\n3) Drøft hvor lenge du mener denne modellen er gyldig i virkeligheten.",
  },
  {
    id: "open-m2",
    title: "Statistikk: Median vs. gjennomsnitt",
    prompt:
      "I en liten bedrift med 7 ansatte er årslønnene (i tusen kr): 460, 480, 500, 510, 520, 530 og 1 900.\n1) Finn gjennomsnittslønn og medianlønn.\n2) Arbeidsgiveren reklamerer med gjennomsnittslønna, mens fagforeningen bruker medianlønna. Drøft hvilket sentralmål som gir det mest rettvisende bildet, og nevn et passende spredningsmål.",
  },
  {
    id: "open-m3",
    title: "Serielån vs. annuitetslån",
    prompt:
      "Lenard skal låne 300 000 kr til bil/bolig og vurderer serielån eller annuitetslån over 10 år med 5,5 % rente.\nForklar tydelig forskjellen mellom de to lånetypene (avdrag, renter og terminbeløp over tid), og drøft fordeler og ulemper ved begge valg for en ung voksen.",
  },
  {
    id: "open-m4",
    title: "Fri oppgave (lim inn egen 2P-Y-oppgave)",
    prompt:
      "Skriv gjerne både oppgaveteksten og hele din egen utregning/begrunnelse i feltet under, så vurderer AI-sensoren metode, mellomregninger og svar!",
  },
];

type MathMode = "full" | "del1" | "del2";

function estimateGrade(score: number, max: number): number {
  const pct = max > 0 ? (score / max) * 100 : 0;
  if (pct >= 90) return 6;
  if (pct >= 75) return 5;
  if (pct >= 60) return 4;
  if (pct >= 42) return 3;
  if (pct >= 25) return 2;
  return 1;
}

function formatClock(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function ExamLabPage() {
  const { progress, addExamAttempt, saveOralNote } = useProgress();
  const [activeTab, setActiveTab] = useState<"matte" | "naturfag">("matte");

  // --- Matematikk 2P-Y Exam Simulator State ---
  const [mathMode, setMathMode] = useState<MathMode>("full");
  const [examState, setExamState] = useState<"idle" | "running" | "finished">("idle");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [selectedOpenTaskId, setSelectedOpenTaskId] = useState(MATH_OPEN_TASKS[0].id);
  const currentOpenTask =
    MATH_OPEN_TASKS.find((t) => t.id === selectedOpenTaskId) ?? MATH_OPEN_TASKS[0];

  const activeQuestions = useMemo(() => {
    if (mathMode === "del1") return MATH_MOCK_EXAM.filter((q) => q.part === "Del 1");
    if (mathMode === "del2") return MATH_MOCK_EXAM.filter((q) => q.part === "Del 2");
    return MATH_MOCK_EXAM;
  }, [mathMode]);

  useEffect(() => {
    if (examState !== "running") return;
    const id = window.setInterval(() => {
      setSecondsElapsed((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [examState]);

  const startMathExam = (mode: MathMode) => {
    setMathMode(mode);
    setAnswers({});
    setSecondsElapsed(0);
    setExamState("running");
  };

  const evaluateQuestion = (q: (typeof MATH_MOCK_EXAM)[number], raw: string | undefined): boolean => {
    if (raw === undefined || raw.trim() === "") return false;
    if (q.type === "mcq") {
      return Number(raw) === q.correctOptionIndex;
    }
    return isNumericAnswerCorrect(raw, q.numericAnswer ?? 0, q.numericTolerance ?? 0.05);
  };

  const finishMathExam = () => {
    const score = activeQuestions.filter((q) => evaluateQuestion(q, answers[q.id])).length;
    const grade = estimateGrade(score, activeQuestions.length);
    const label =
      mathMode === "full"
        ? "2P-Y Full Prøveeksamen"
        : mathMode === "del1"
        ? "2P-Y Del 1 (uten hjelpemidler)"
        : "2P-Y Del 2 (kalkulator & notater)";
    addExamAttempt({
      subject: "matematikk",
      mode: label,
      score,
      maxScore: activeQuestions.length,
      estimatedGrade: grade,
      durationSeconds: secondsElapsed,
    });
    setExamState("finished");
  };

  // --- Naturfag B Oral-Practical Trainer State ---
  const [selectedPromptId, setSelectedPromptId] = useState(ORAL_EXAM_PROMPTS[0].id);
  const currentPrompt =
    ORAL_EXAM_PROMPTS.find((p) => p.id === selectedPromptId) ?? ORAL_EXAM_PROMPTS[0];

  const [timerMode, setTimerMode] = useState<"prep" | "present">("prep");
  const [oralSecondsLeft, setOralSecondsLeft] = useState(45 * 60);
  const [oralRunning, setOralRunning] = useState(false);
  const [showSensorAnswers, setShowSensorAnswers] = useState(false);
  const [checklist, setChecklist] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!oralRunning) return;
    const id = window.setInterval(() => {
      setOralSecondsLeft((prev) => {
        if (prev <= 1) {
          setOralRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [oralRunning]);

  const switchOralTimer = (mode: "prep" | "present") => {
    setTimerMode(mode);
    setOralRunning(false);
    setOralSecondsLeft(mode === "prep" ? 45 * 60 : 10 * 60);
  };

  const drawRandomPrompt = () => {
    const others = ORAL_EXAM_PROMPTS.filter((p) => p.id !== selectedPromptId);
    const pick = others[Math.floor(Math.random() * others.length)] ?? ORAL_EXAM_PROMPTS[0];
    setSelectedPromptId(pick.id);
    setShowSensorAnswers(false);
    switchOralTimer("prep");
  };

  const mathScore =
    examState === "finished"
      ? activeQuestions.filter((q) => evaluateQuestion(q, answers[q.id])).length
      : 0;
  const mathGrade = estimateGrade(mathScore, activeQuestions.length);

  return (
    <div className="space-y-7">
      {/* Header */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-8 space-y-4">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
          <GraduationCap className="h-4 w-4" />
          <span>Eksamenslab · Våren 2027</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Tren akkurat slik eksamen fungerer
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl">
          Velg mellom skriftlig prøveeksamen i <strong>Matematikk 2P-Y (MAT1151)</strong> og muntlig-praktisk
          eksamenstrening i <strong>Naturfag B (NAT1018)</strong> med 45-minutters forberedelsestimer og sensorspørsmål.
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => setActiveTab("matte")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold border transition-all cursor-pointer ${
              activeTab === "matte"
                ? "bg-blue-600 text-white border-blue-600 shadow-xs"
                : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
            }`}
          >
            <Calculator className="h-4 w-4" />
            Matematikk 2P-Y (Skriftlig)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("naturfag")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold border transition-all cursor-pointer ${
              activeTab === "naturfag"
                ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
            }`}
          >
            <FlaskConical className="h-4 w-4" />
            Naturfag B (Muntlig-praktisk)
          </button>
        </div>
      </section>

      {/* TAB 1: MATEMATIKK 2P-Y */}
      {activeTab === "matte" && (
        <div className="space-y-6">
          {examState === "idle" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  mode: "del1" as const,
                  title: "Del 1 Hurtigtest",
                  subtitle: "6 oppgaver · Uten hjelpemidler",
                  desc: "Kun penn, papir og hodet! Tester potenser, standardform, prosent, median, lineære funksjoner og sannsynlighet.",
                  time: "Anbefalt: 20–30 min",
                },
                {
                  mode: "del2" as const,
                  title: "Del 2 Problemløsning",
                  subtitle: "6 oppgaver · Kalkulator & notater",
                  desc: "Tilpasset Vår 2027-reglene (uten PC): bruk vitenskapelig kalkulator og ditt eget formelhefte!",
                  time: "Anbefalt: 30–40 min",
                },
                {
                  mode: "full" as const,
                  title: "Full Prøveeksamen",
                  subtitle: "12 oppgaver · Del 1 + Del 2",
                  desc: "Komplett sjekk av hele 2P-Y-pensumet med automatisk karakterestimat (1–6) og fulle løsningsforslag.",
                  time: "Anbefalt: 60 min",
                },
              ].map((card) => (
                <div
                  key={card.mode}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 flex flex-col justify-between gap-4 shadow-xs"
                >
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-blue-600 dark:text-sky-400">
                      {card.subtitle}
                    </span>
                    <h2 className="text-lg font-extrabold">{card.title}</h2>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {card.desc}
                    </p>
                    <div className="text-xs font-semibold text-slate-400 pt-1">{card.time}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => startMathExam(card.mode)}
                    className="w-full py-2.5 rounded-xl bg-slate-900 dark:bg-blue-600 text-white text-sm font-bold hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    Start prøve
                  </button>
                </div>
              ))}
            </div>
          )}

          {examState === "running" && (
            <div className="space-y-5">
              <div className="sticky top-16 lg:top-4 z-20 rounded-2xl bg-slate-900 text-white px-5 py-3.5 flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-3">
                  <Timer className="h-5 w-5 text-sky-400" />
                  <span className="font-mono text-lg font-bold">{formatClock(secondsElapsed)}</span>
                  <span className="text-xs text-slate-300 hidden sm:inline">
                    Besvart: {Object.values(answers).filter((v) => v.trim() !== "").length} / {activeQuestions.length}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setExamState("idle")}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 cursor-pointer"
                  >
                    Avbryt
                  </button>
                  <button
                    type="button"
                    onClick={finishMathExam}
                    className="px-4 py-1.5 rounded-lg text-xs font-bold bg-emerald-500 hover:bg-emerald-600 text-slate-950 cursor-pointer"
                  >
                    Lever besvarelse
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {activeQuestions.map((q, idx) => (
                  <div
                    key={q.id}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 space-y-3"
                  >
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-extrabold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800">
                        Oppgave {idx + 1}
                      </span>
                      <span className="font-bold text-blue-600 dark:text-sky-400">{q.part}</span>
                    </div>
                    <p className="text-sm sm:text-base font-semibold">{q.prompt}</p>
                    {q.type === "mcq" && q.options ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt, optIdx) => {
                          const picked = answers[q.id] === String(optIdx);
                          return (
                            <button
                              key={optIdx}
                              type="button"
                              onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: String(optIdx) }))}
                              className={`text-left px-3.5 py-2.5 rounded-xl border text-sm font-medium cursor-pointer ${
                                picked
                                  ? "border-blue-600 bg-blue-50 dark:bg-blue-950/50 text-blue-900 dark:text-sky-200"
                                  : "border-slate-200 dark:border-slate-700"
                              }`}
                            >
                              <strong className="mr-2">{String.fromCharCode(65 + optIdx)}.</strong>
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="space-y-1.5 max-w-sm">
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={answers[q.id] ?? ""}
                            onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                            placeholder="Skriv tall eller uttrykk (f.eks. 25, 5² eller 1/2)..."
                            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 font-mono text-sm"
                          />
                          {q.unit && <span className="text-sm text-slate-500">{q.unit}</span>}
                        </div>
                        {(answers[q.id] ?? "").trim() !== "" &&
                          /[²³⁴⁵⁶⁷⁸⁹⁰¹⁻^/*+√]/.test(answers[q.id] ?? "") &&
                          parseMathAnswer(answers[q.id]) !== null && (
                            <p className="text-[11px] font-mono text-blue-600 dark:text-sky-400">
                              Tolket verdi: = {String(Number(parseMathAnswer(answers[q.id])!.toPrecision(8))).replace(".", ",")}
                            </p>
                          )}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={finishMathExam}
                  className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm cursor-pointer"
                >
                  Lever og se resultat (+100 XP)
                </button>
              </div>
            </div>
          )}

          {examState === "finished" && (
            <div className="space-y-5">
              <div className="rounded-3xl bg-gradient-to-br from-blue-600 to-emerald-600 text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-100">
                    <Award className="h-4 w-4" />
                    Resultat registrert (+100 XP)
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold">
                    {mathScore} av {activeQuestions.length} riktige — Estimert karakter: {mathGrade}
                  </h2>
                  <p className="text-sm text-blue-50">
                    Tid brukt: {formatClock(secondsElapsed)}. Gå gjennom løsningsforslagene under for å tette eventuelle hull!
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setExamState("idle")}
                  className="px-5 py-2.5 rounded-xl bg-white text-slate-900 font-bold text-sm hover:bg-slate-100 cursor-pointer shrink-0"
                >
                  Ny prøve
                </button>
              </div>

              <div className="space-y-3">
                {activeQuestions.map((q, idx) => {
                  const ok = evaluateQuestion(q, answers[q.id]);
                  const userDisplay =
                    q.type === "mcq" && q.options && answers[q.id] !== undefined
                      ? q.options[Number(answers[q.id])]
                      : answers[q.id] || "Ikke besvart";
                  const correctDisplay =
                    q.type === "mcq" && q.options && q.correctOptionIndex !== undefined
                      ? q.options[q.correctOptionIndex]
                      : `${q.numericAnswer} ${q.unit ?? ""}`;

                  return (
                    <div
                      key={q.id}
                      className={`rounded-2xl border p-5 bg-white dark:bg-[#111827] space-y-2 ${
                        ok ? "border-emerald-300 dark:border-emerald-800" : "border-rose-300 dark:border-rose-800"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold">Oppgave {idx + 1}</span>
                        {ok ? (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 className="h-4 w-4" /> Riktig
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 dark:text-rose-400">
                            <XCircle className="h-4 w-4" /> Feil / Ubesvart
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-semibold">{q.prompt}</p>
                      <div className="text-xs flex flex-wrap gap-4 text-slate-600 dark:text-slate-300">
                        <span>
                          Ditt svar: <strong className="font-mono">{userDisplay}</strong>
                        </span>
                        <span>
                          Fasit: <strong className="font-mono text-emerald-700 dark:text-emerald-400">{correctDisplay}</strong>
                        </span>
                      </div>
                      <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 p-3 text-xs text-slate-700 dark:text-slate-300 space-y-1">
                        {q.solution.map((s, sIdx) => (
                          <p key={sIdx}>{s}</p>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Open Math Reasoning with Groq AI Sensor */}
          {examState === "idle" && (
            <div className="space-y-4 pt-2">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 space-y-3">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                    Del 2 · Drøfting & framgangsmåte
                  </span>
                  <h2 className="text-lg font-extrabold mt-0.5">
                    Få AI-sensor til å rette utregning og begrunnelse i 2P-Y
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    På eksamen må du vise mellomregninger og drøfte om svar er realistiske. Velg en oppgave og skriv svaret ditt:
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {MATH_OPEN_TASKS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedOpenTaskId(t.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                        selectedOpenTaskId === t.id
                          ? "bg-blue-600 text-white border-blue-600"
                          : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      {t.title}
                    </button>
                  ))}
                </div>
                <div className="rounded-xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-800/60 p-4 text-sm text-slate-800 dark:text-slate-100 whitespace-pre-line leading-relaxed">
                  {currentOpenTask.prompt}
                </div>
              </div>

              <AiEvaluatorPanel
                key={currentOpenTask.id}
                mode="math_open"
                subject="matematikk"
                topic={`2P-Y Skriftlig: ${currentOpenTask.title}`}
                prompt={currentOpenTask.prompt}
                title="AI-sensor for Matematikk 2P-Y (Groq)"
                description="Vis formler, mellomregninger og skriftlig konklusjon — sensoren vurderer etter Udir MAT06-04-kriteriene."
                placeholder="Skriv hele utregningen og drøftingen din steg for steg her..."
              />
            </div>
          )}

          {/* Attempt History */}
          {progress.examAttempts.length > 0 && examState === "idle" && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 space-y-3">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500">
                Tidligere forsøk
              </h3>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                {progress.examAttempts.map((a) => (
                  <div key={a.id} className="py-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold">{a.mode}</span>
                    <div className="flex items-center gap-3 font-mono text-xs">
                      <span className="text-slate-400">{formatClock(a.durationSeconds)}</span>
                      <span>
                        {a.score}/{a.maxScore}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-sky-300 font-bold">
                        Karakter ~{a.estimatedGrade}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: NATURFAG B MUNTLIG-PRAKTISK */}
      {activeTab === "naturfag" && (
        <div className="space-y-6">
          {/* Prompt Picker & Random Draw */}
          <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-white dark:bg-[#111827] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold">Velg eller trekk eksamensoppgave (NAT1018)</h2>
                <p className="text-xs text-slate-500">
                  Simuler ekte muntlig-praktisk eksamen: trekk tema, forbered deg i 45 min, og hold 10 min foredrag!
                </p>
              </div>
              <button
                type="button"
                onClick={drawRandomPrompt}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold cursor-pointer"
              >
                <Shuffle className="h-4 w-4" />
                Trekk tilfeldig oppgave
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {ORAL_EXAM_PROMPTS.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setSelectedPromptId(p.id);
                    setShowSensorAnswers(false);
                  }}
                  className={`rounded-xl px-3 py-2 text-left border text-xs font-bold transition-colors cursor-pointer ${
                    selectedPromptId === p.id
                      ? "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-800 dark:text-emerald-300"
                      : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  <div>Oppgave {idx + 1}</div>
                  <div className="text-[10px] font-medium opacity-80 truncate">{p.theme}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Timer Bar */}
          <div className="rounded-2xl bg-slate-900 text-white p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="font-mono text-3xl font-extrabold text-emerald-400">
                {formatClock(oralSecondsLeft)}
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => switchOralTimer("prep")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    timerMode === "prep" ? "bg-emerald-500 text-slate-950" : "bg-white/10 text-slate-200"
                  }`}
                >
                  45 min forberedelse
                </button>
                <button
                  type="button"
                  onClick={() => switchOralTimer("present")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    timerMode === "present" ? "bg-emerald-500 text-slate-950" : "bg-white/10 text-slate-200"
                  }`}
                >
                  10 min presentasjon
                </button>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setOralRunning((r) => !r)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-slate-900 text-xs font-bold cursor-pointer"
              >
                {oralRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {oralRunning ? "Pause" : "Start klokke"}
              </button>
              <button
                type="button"
                onClick={() => switchOralTimer(timerMode)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer"
                title="Nullstill klokke"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Prompt Details */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2 space-y-5">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 space-y-4">
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  {currentPrompt.code}
                </span>
                <h3 className="text-xl font-extrabold">{currentPrompt.title}</h3>
                <p className="text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-900/70 rounded-xl p-4 border border-slate-200/70 dark:border-slate-800 leading-relaxed">
                  {currentPrompt.scenario}
                </p>

                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Oppgavepunkter du bør dekke
                  </div>
                  <ol className="space-y-2 list-decimal list-inside text-sm text-slate-700 dark:text-slate-300">
                    {currentPrompt.tasks.map((t, i) => (
                      <li key={i} className="leading-relaxed">
                        {t}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 p-3.5 text-xs sm:text-sm text-emerald-950 dark:text-emerald-200">
                  <strong>Praktisk lab-kobling:</strong> {currentPrompt.suggestedLab}
                </div>
              </div>

              {/* Groq AI Oral Examiner */}
              <AiEvaluatorPanel
                key={`oral-ai-${currentPrompt.id}`}
                mode="oral_science"
                subject="naturfag"
                topic={currentPrompt.title}
                prompt={`Scenario: ${currentPrompt.scenario}\nOppgaver:\n- ${currentPrompt.tasks.join("\n- ")}`}
                context={`Anbefalt forsøk: ${currentPrompt.suggestedLab}. Kompetansemål: ${currentPrompt.competenceGoals.join(", ")}`}
                title="AI-sensor for muntlig-praktisk (Groq)"
                description="Skriv presentasjonen din eller trykk på mikrofonen for å snakke den inn på norsk — AI-sensoren gir karakter 1–6, tilbakemelding på fagbegreper/lab og et ekte oppfølgingsspørsmål!"
                placeholder="Start presentasjonen din her (eller bruk «Snakk inn svar» med mikrofon)..."
                enableVoice
              />

              {/* Sensor follow-up questions */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-extrabold">
                    <MessageSquareText className="h-5 w-5 text-violet-500" />
                    <span>Simulerte sensorspørsmål</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowSensorAnswers((v) => !v)}
                    className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-violet-100 dark:bg-violet-950/60 text-violet-800 dark:text-violet-300 cursor-pointer"
                  >
                    {showSensorAnswers ? "Skjul fasitsvar" : "Vis karakter 4 vs. 6-svar"}
                  </button>
                </div>

                <div className="space-y-3">
                  {currentPrompt.sensorFollowUps.map((sf, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2.5"
                    >
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        Sensor spør: «{sf.question}»
                      </p>
                      {showSensorAnswers && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                          <div className="rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 p-3">
                            <div className="font-bold text-amber-800 dark:text-amber-300 mb-1">
                              Nivå karakter 4
                            </div>
                            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{sf.grade4}</p>
                          </div>
                          <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 p-3">
                            <div className="font-bold text-emerald-800 dark:text-emerald-300 mb-1">
                              Nivå karakter 6
                            </div>
                            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{sf.grade6}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right column: Checklist & Notes */}
            <div className="space-y-5">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 space-y-3">
                <div className="flex items-center gap-2 text-sm font-extrabold">
                  <BookOpenCheck className="h-4 w-4 text-emerald-600" />
                  <span>Sjekkliste for 10-min presentasjon</span>
                </div>
                <div className="space-y-2">
                  {[
                    "Start med tydelig problemstilling & disposisjon",
                    "Bruk presise fagbegreper (f.eks. ioniserende, meiose, pH)",
                    "Knytt teorien konkret til et lab-forsøk",
                    "Nevn kontrollgruppe og minst 2 feilkilder",
                    "Avslutt med nyansert drøfting (for og mot) + konklusjon",
                  ].map((item, idx) => {
                    const key = `${currentPrompt.id}-${idx}`;
                    return (
                      <label key={key} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={!!checklist[key]}
                          onChange={(e) => setChecklist((prev) => ({ ...prev, [key]: e.target.checked }))}
                          className="mt-0.5 accent-emerald-600 rounded"
                        />
                        <span className={checklist[key] ? "line-through opacity-60" : ""}>{item}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 space-y-2.5">
                <div className="text-sm font-extrabold">Lenards stikkord / disposisjon</div>
                <p className="text-[11px] text-slate-400">Lagres automatisk lokalt for denne oppgaven.</p>
                <textarea
                  rows={9}
                  value={progress.oralNotes[currentPrompt.id] ?? ""}
                  onChange={(e) => saveOralNote(currentPrompt.id, e.target.value)}
                  placeholder="Skriv stikkord til innledning, nøkkelbegreper, forsøk og konklusjon..."
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
