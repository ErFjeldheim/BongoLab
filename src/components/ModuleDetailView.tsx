"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  BookOpen,
  Lightbulb,
  FlaskConical,
  AlertTriangle,
  HelpCircle,
  ChevronRight,
  ChevronLeft,
  Sparkles,
} from "lucide-react";
import type { CurriculumModule, PracticeQuestion } from "@/types/learning";
import { useProgress } from "@/context/ProgressContext";
import { isNumericAnswerCorrect, parseMathAnswer } from "@/lib/mathAnswer";
import { MathInteractiveWidget } from "@/components/interactives/MathInteractives";
import { ScienceInteractiveWidget } from "@/components/interactives/ScienceInteractives";
import { AiEvaluatorPanel } from "@/components/AiEvaluatorPanel";

function QuestionCard({ question, index }: { question: PracticeQuestion; index: number }) {
  const { progress, markQuestionSolved } = useProgress();
  const alreadySolved = progress.solvedQuestions.includes(question.id);

  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [numericValue, setNumericValue] = useState("");
  const [status, setStatus] = useState<"idle" | "correct" | "wrong">("idle");
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const handleCheck = () => {
    let isCorrect = false;
    if (question.type === "mcq") {
      if (selectedOption === null) return;
      isCorrect = selectedOption === question.correctOptionIndex;
    } else {
      if (parseMathAnswer(numericValue) === null) return;
      const target = question.numericAnswer ?? 0;
      const tol = question.numericTolerance ?? 0.05;
      isCorrect = isNumericAnswerCorrect(numericValue, target, tol);
    }
    setStatus(isCorrect ? "correct" : "wrong");
    if (isCorrect) {
      markQuestionSolved(question.id);
      setShowSolution(true);
    }
  };

  return (
    <div
      className={`rounded-2xl border p-5 transition-colors bg-white dark:bg-[#111827] ${
        alreadySolved || status === "correct"
          ? "border-emerald-300 dark:border-emerald-800"
          : "border-slate-200 dark:border-slate-800"
      }`}
    >
      <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
            Oppgave {index + 1}
          </span>
          {question.part && (
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-sky-300">
              {question.part}
            </span>
          )}
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300">
            {question.difficulty}
          </span>
        </div>
        {(alreadySolved || status === "correct") && (
          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="h-4 w-4" />
            Løst (+20 XP)
          </span>
        )}
      </div>

      <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-relaxed mb-4">
        {question.prompt}
      </p>

      {question.type === "mcq" && question.options ? (
        <div className="space-y-2 mb-4">
          {question.options.map((opt, optIdx) => {
            const picked = selectedOption === optIdx;
            const revealCorrect = showSolution && optIdx === question.correctOptionIndex;
            const revealWrong = status === "wrong" && picked && optIdx !== question.correctOptionIndex;
            return (
              <button
                key={optIdx}
                type="button"
                onClick={() => {
                  setSelectedOption(optIdx);
                  setStatus("idle");
                }}
                className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all cursor-pointer flex items-center gap-3 ${
                  revealCorrect
                    ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200"
                    : revealWrong
                    ? "border-rose-400 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200"
                    : picked
                    ? "border-blue-500 bg-blue-50/70 dark:bg-blue-950/40 text-blue-900 dark:text-sky-200"
                    : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
                }`}
              >
                <span className="h-6 w-6 rounded-full border border-current flex items-center justify-center text-xs font-bold shrink-0">
                  {String.fromCharCode(65 + optIdx)}
                </span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="space-y-1.5 mb-4 max-w-sm">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={numericValue}
              onChange={(e) => {
                setNumericValue(e.target.value);
                setStatus("idle");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleCheck();
              }}
              placeholder="Skriv tall eller uttrykk (f.eks. 25, 5² eller 1/2)..."
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {question.unit && (
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 shrink-0">
                {question.unit}
              </span>
            )}
          </div>
          {numericValue.trim() !== "" &&
            /[²³⁴⁵⁶⁷⁸⁹⁰¹⁻^/*+√]/.test(numericValue) &&
            parseMathAnswer(numericValue) !== null && (
              <p className="text-[11px] font-mono text-blue-600 dark:text-sky-400">
                Tolket verdi: = {String(Number(parseMathAnswer(numericValue)!.toPrecision(8))).replace(".", ",")}
              </p>
            )}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleCheck}
          className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-blue-600 text-white text-xs font-bold hover:opacity-90 transition-opacity cursor-pointer"
        >
          Sjekk svar
        </button>
        <button
          type="button"
          onClick={() => setShowHint((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
        >
          <HelpCircle className="h-3.5 w-3.5" />
          {showHint ? "Skjul hint" : "Vis hint"}
        </button>
        <button
          type="button"
          onClick={() => setShowSolution((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
        >
          {showSolution ? "Skjul løsning" : "Vis løsningsforslag"}
        </button>
      </div>

      {status === "wrong" && (
        <p className="mt-3 text-xs font-semibold text-rose-600 dark:text-rose-400">
          Ikke helt riktig ennå — sjekk hintet og prøv en gang til!
        </p>
      )}
      {status === "correct" && (
        <p className="mt-3 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
          Helt riktig! Bra jobbet, Lenard!
        </p>
      )}

      {showHint && (
        <div className="mt-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 p-3 text-xs text-amber-900 dark:text-amber-200">
          <strong>Hint:</strong> {question.hint}
        </div>
      )}

      {showSolution && (
        <div className="mt-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-3.5 space-y-1.5">
          <div className="text-xs font-bold text-slate-900 dark:text-white">Løsningsforslag:</div>
          {question.solution.map((step, i) => (
            <p key={i} className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {step}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

export function ModuleDetailView({
  module,
  prevModule,
  nextModule,
}: {
  module: CurriculumModule;
  prevModule?: CurriculumModule;
  nextModule?: CurriculumModule;
}) {
  const { progress, toggleLessonComplete } = useProgress();
  const lessonKey = `${module.subject}:${module.slug}`;
  const isCompleted = progress.completedLessons.includes(lessonKey);
  const isMath = module.subject === "matematikk";
  const backHref = isMath ? "/matematikk" : "/naturfag";

  return (
    <div className="space-y-8">
      {/* Top breadcrumb & complete toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Tilbake til {isMath ? "Matematikk 2P-Y" : "Naturfag B"}
        </Link>

        <button
          type="button"
          onClick={() => toggleLessonComplete(lessonKey)}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
            isCompleted
              ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
              : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:border-emerald-500"
          }`}
        >
          {isCompleted ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
          {isCompleted ? "Modul fullført (+50 XP)" : "Marker modul som fullført"}
        </button>
      </div>

      {/* Hero header */}
      <div
        className={`rounded-3xl p-6 sm:p-8 border ${
          isMath
            ? "bg-gradient-to-br from-blue-50 via-white to-sky-50/70 dark:from-blue-950/40 dark:via-[#111827] dark:to-slate-900 border-blue-200/80 dark:border-blue-900/60"
            : "bg-gradient-to-br from-emerald-50 via-white to-teal-50/70 dark:from-emerald-950/40 dark:via-[#111827] dark:to-slate-900 border-emerald-200/80 dark:border-emerald-900/60"
        }`}
      >
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span
            className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
              isMath
                ? "bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-sky-300"
                : "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300"
            }`}
          >
            Modul {module.order} · {module.curriculumCode}
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/80 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700">
            Ca. {module.estimatedHours} timer · Eksamensvekt: {module.examWeight}
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {module.title}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl">
          {module.subtitle}
        </p>

        {/* UDIR competence goals */}
        <div className="mt-5 rounded-2xl bg-white/80 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800 p-4">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Kompetansemål fra Udir
          </div>
          <ul className="space-y-1.5">
            {module.competenceGoals.map((goal, idx) => (
              <li key={idx} className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2">
                <span className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${isMath ? "bg-blue-500" : "bg-emerald-500"}`} />
                <span>{goal}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Theory sections */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <BookOpen className={`h-5 w-5 ${isMath ? "text-blue-600 dark:text-sky-400" : "text-emerald-600 dark:text-emerald-400"}`} />
          <h2 className="text-xl font-extrabold">Pensum og forklaringer</h2>
        </div>

        <div className="space-y-4">
          {module.sections.map((sec, idx) => (
            <article
              key={idx}
              className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 sm:p-6 space-y-3.5"
            >
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{sec.heading}</h3>
              {sec.body.map((p, pIdx) => (
                <p key={pIdx} className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.keyFormula && (
                <div className="rounded-xl bg-slate-900 dark:bg-slate-950 text-sky-300 font-mono text-xs sm:text-sm px-4 py-3 overflow-x-auto border border-slate-800">
                  {sec.keyFormula}
                </div>
              )}
              {sec.keyPoints && (
                <ul className="space-y-2 pt-1">
                  {sec.keyPoints.map((kp, kIdx) => (
                    <li key={kIdx} className="text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2.5">
                      <Sparkles className={`h-4 w-4 mt-0.5 shrink-0 ${isMath ? "text-blue-500" : "text-emerald-500"}`} />
                      <span>{kp}</span>
                    </li>
                  ))}
                </ul>
              )}
              {sec.warning && (
                <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
                  <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                  <span>{sec.warning}</span>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Interactive tool */}
      {module.interactiveTool && (
        <section className="space-y-3">
          <h2 className="text-xl font-extrabold">Prøv selv i BongoLab</h2>
          {isMath ? (
            <MathInteractiveWidget toolId={module.interactiveTool} />
          ) : (
            <ScienceInteractiveWidget toolId={module.interactiveTool} />
          )}
        </section>
      )}

      {/* Worked examples */}
      {module.examples.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-amber-500" />
            <h2 className="text-xl font-extrabold">Gjennomgåtte eksempler</h2>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {module.examples.map((ex, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 sm:p-6 space-y-3"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  Eksempel {idx + 1}
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{ex.title}</h3>
                <p className="text-sm font-medium bg-slate-50 dark:bg-slate-900/70 rounded-xl p-3.5 border border-slate-200/70 dark:border-slate-800">
                  {ex.problem}
                </p>
                <ol className="space-y-2 list-decimal list-inside text-sm text-slate-700 dark:text-slate-300">
                  {ex.steps.map((s, sIdx) => (
                    <li key={sIdx} className="leading-relaxed">
                      {s}
                    </li>
                  ))}
                </ol>
                <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 px-4 py-2.5 text-sm font-bold text-emerald-900 dark:text-emerald-200">
                  Svar: {ex.answer}
                </div>
                {ex.examTip && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                    Eksamensråd: {ex.examTip}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Lab Experiment for Naturfag B */}
      {module.labExperiment && (
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <FlaskConical className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-xl font-extrabold">Muntlig-praktisk lab-forsøk</h2>
          </div>
          <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-white dark:bg-[#111827] p-5 sm:p-6 space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Eksamenstema · NAT1018 Lab
              </span>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-0.5">
                {module.labExperiment.title}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 p-3.5 border border-slate-200/70 dark:border-slate-800">
                <div className="text-xs font-bold text-slate-500 mb-1">Hensikt</div>
                <p className="text-slate-700 dark:text-slate-300">{module.labExperiment.purpose}</p>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 p-3.5 border border-slate-200/70 dark:border-slate-800">
                <div className="text-xs font-bold text-slate-500 mb-1">Hypotese</div>
                <p className="text-slate-700 dark:text-slate-300">{module.labExperiment.hypothesis}</p>
              </div>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Utstyr</div>
              <div className="flex flex-wrap gap-1.5">
                {module.labExperiment.equipment.map((eq, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg text-xs font-medium bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/50">
                    {eq}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Fremgangsmåte</div>
              <ol className="space-y-1.5 list-decimal list-inside text-sm text-slate-700 dark:text-slate-300">
                {module.labExperiment.procedure.map((step, i) => (
                  <li key={i} className="leading-relaxed">{step}</li>
                ))}
              </ol>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 p-3.5 border border-emerald-200/70 dark:border-emerald-800/50">
                <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300 mb-1">Resultat & faglig teori</div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">{module.labExperiment.expectedResult}</p>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-2">{module.labExperiment.theoryConnection}</p>
              </div>
              <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/30 p-3.5 border border-amber-200/70 dark:border-amber-800/50">
                <div className="text-xs font-bold text-amber-800 dark:text-amber-300 mb-1">Feilkilder (viktig for karakter 5–6!)</div>
                <ul className="space-y-1.5 list-disc list-inside text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  {module.labExperiment.errorSources.map((err, i) => (
                    <li key={i}>{err}</li>
                  ))}
                </ul>
              </div>
            </div>

            {module.labExperiment.sensorQuestions.length > 0 && (
              <div className="rounded-xl bg-slate-900 dark:bg-slate-950 text-white p-4 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Typisk oppfølgingsspørsmål fra sensor
                </div>
                {module.labExperiment.sensorQuestions.map((sq, i) => (
                  <div key={i} className="space-y-1">
                    <p className="text-sm font-bold text-white">«{sq.question}»</p>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      <strong className="text-emerald-300">Godt svar:</strong> {sq.modelAnswer}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Practice questions */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold">Øvingsoppgaver ({module.questions.length})</h2>
          <span className="text-xs font-semibold text-slate-500">
            {module.questions.filter((q) => progress.solvedQuestions.includes(q.id)).length} / {module.questions.length} løst
          </span>
        </div>
        <div className="space-y-4">
          {module.questions.map((q, idx) => (
            <QuestionCard key={q.id} question={q} index={idx} />
          ))}
        </div>
      </section>

      {/* AI understanding check */}
      <section className="space-y-3">
        <h2 className="text-xl font-extrabold">AI-sensor: Test forståelsen din</h2>
        <AiEvaluatorPanel
          mode="module_check"
          subject={module.subject}
          topic={module.title}
          prompt={
            isMath
              ? `Forklar de viktigste reglene eller formlene i «${module.title}» med egne ord, og gi et kort praktisk eksempel med utregning.`
              : `Forklar hovedpoengene i «${module.title}» som om du satt på muntlig-praktisk eksamen — gjerne med kobling til forsøket «${module.labExperiment?.title ?? "i modulen"}».`
          }
          context={`Kompetansemål: ${module.competenceGoals.join(" | ")}`}
          title={`AI-veileder for ${module.shortTitle} (Groq)`}
          description={
            isMath
              ? "Skriv inn din egen utregning eller forklaring av et begrep i denne modulen — AI-sensoren gir karakterestimat (1–6) og tips."
              : "Øv på å forklare temaet og lab-forsøket med egne ord (eller bruk mikrofonen!) — AI-sensoren gir konkret tilbakemelding."
          }
          placeholder={
            isMath
              ? "Eksempel: Vekstfaktor bruker vi når noe øker eller minker i prosent. Hvis en jakke på 1200 kr har 20 % rabatt..."
              : "Eksempel: I dette temaet ser vi at... I lab-forsøket bruker vi kontrollgruppe fordi..."
          }
          enableVoice={!isMath}
        />
      </section>

      {/* Bottom Prev / Next navigation */}
      <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        {prevModule ? (
          <Link
            href={`/${module.subject}/${prevModule.slug}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Forrige: {prevModule.shortTitle}</span>
          </Link>
        ) : (
          <div />
        )}
        {nextModule && (
          <Link
            href={`/${module.subject}/${nextModule.slug}`}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white transition-opacity hover:opacity-90 ${
              isMath ? "bg-blue-600" : "bg-emerald-600"
            }`}
          >
            <span>Neste: {nextModule.shortTitle}</span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </div>
  );
}
