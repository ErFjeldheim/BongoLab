"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  Calculator,
  FlaskConical,
  Map,
  GraduationCap,
  Layers,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Flame,
  Sparkles,
  Info,
  Trophy,
} from "lucide-react";
import { useProgress } from "@/context/ProgressContext";
import { MATH_MODULES } from "@/data/mathModules";
import { SCIENCE_MODULES } from "@/data/scienceModules";
import { ALL_ROADMAP_TASKS, ROADMAP_PHASES } from "@/data/roadmap";
import { FLASHCARDS } from "@/data/examAndCards";

function daysUntil(isoDate: string): number {
  const target = new Date(isoDate + "T09:00:00");
  const now = new Date();
  const diff = target.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

export default function DashboardPage() {
  const { progress, streak } = useProgress();

  const mathCompletedCount = MATH_MODULES.filter((m) =>
    progress.completedLessons.includes(`matematikk:${m.slug}`)
  ).length;
  const scienceCompletedCount = SCIENCE_MODULES.filter((m) =>
    progress.completedLessons.includes(`naturfag:${m.slug}`)
  ).length;

  const roadmapDoneCount = ALL_ROADMAP_TASKS.filter((t) =>
    progress.roadmapChecked.includes(t.id)
  ).length;
  const roadmapPct = Math.round((roadmapDoneCount / ALL_ROADMAP_TASKS.length) * 100);

  const easyCards = FLASHCARDS.filter((c) => progress.flashcardRatings[c.id] === "easy").length;

  const nextTaskInfo = useMemo(() => {
    for (const phase of ROADMAP_PHASES) {
      for (const week of phase.weeks) {
        for (const task of week.tasks) {
          if (!progress.roadmapChecked.includes(task.id)) {
            return { phase, week, task };
          }
        }
      }
    }
    return null;
  }, [progress.roadmapChecked]);

  const daysToMath = daysUntil(progress.mathExamDate);
  const daysToScience = daysUntil(progress.scienceExamDate);

  return (
    <div className="space-y-7">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-emerald-950 text-white p-6 sm:p-8 shadow-md">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-xs border border-white/15 px-3 py-1 text-xs font-semibold text-sky-200">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              <span>BongoLab · Personlig eksamensplattform</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
              Hei, Lenard! Klar for eksamen våren 2027?
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Her har du alt pensum, interaktive øvelser, lab-guider og et komplett 20-ukers veikart for{" "}
              <strong className="text-white">Matematikk 2P-Y (MAT1151)</strong> og{" "}
              <strong className="text-white">Naturfag B / Påbygging (NAT1018)</strong>.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/veikart"
                className="inline-flex items-center gap-2 rounded-xl bg-white text-slate-900 px-4 py-2.5 text-sm font-bold hover:bg-slate-100 transition-colors"
              >
                <Map className="h-4 w-4 text-blue-600" />
                <span>Åpne veikartet</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/eksamen"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white px-4 py-2.5 text-sm font-bold transition-colors"
              >
                <GraduationCap className="h-4 w-4 text-emerald-300" />
                <span>Start Eksamenslab</span>
              </Link>
            </div>
          </div>

          {/* Countdown pills */}
          <div className="grid grid-cols-2 gap-3 shrink-0 lg:w-72">
            <div className="rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 p-4">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-sky-300 uppercase tracking-wider">
                <CalendarClock className="h-3.5 w-3.5" />
                <span>2P-Y Skriftlig</span>
              </div>
              <div className="font-mono text-3xl font-extrabold mt-1">{daysToMath}</div>
              <div className="text-[11px] text-slate-300">dager igjen</div>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 p-4">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300 uppercase tracking-wider">
                <CalendarClock className="h-3.5 w-3.5" />
                <span>Naturfag B</span>
              </div>
              <div className="font-mono text-3xl font-extrabold mt-1">{daysToScience}</div>
              <div className="text-[11px] text-slate-300">dager igjen</div>
            </div>
            <div className="col-span-2 rounded-xl bg-black/25 border border-white/10 px-3.5 py-2 flex items-center justify-between text-xs">
              <span className="text-slate-300 flex items-center gap-1.5">
                <Flame className="h-3.5 w-3.5 text-amber-400" />
                Studie-streak: <strong className="text-white">{streak} dager</strong>
              </span>
              <Link href="/verktoy" className="text-sky-300 hover:underline font-semibold">
                Endre datoer
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Important Spring 2027 Info Bar */}
      <section className="rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/25 p-4 flex items-start gap-3">
        <Info className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-amber-950 dark:text-amber-200 leading-relaxed">
          <strong>Viktig for eksamen våren 2027:</strong> Privatistoppmelding har frist{" "}
          <strong>1. februar 2027</strong> (Privatistweb.no). I <strong>Matematikk 2P-Y (MAT1151)</strong> fra og med
          våren 2027 gjennomføres Del 2 uten datamaskin — med <strong>godkjent vitenskapelig kalkulator og trykte/skriftlige notater</strong>. I{" "}
          <strong>Naturfag B (NAT1018)</strong> er eksamen <strong>muntlig-praktisk</strong> med forberedelsestid og forsøk.
        </div>
      </section>

      {/* Next Recommended Step from Roadmap */}
      {nextTaskInfo && (
        <section className="rounded-2xl border border-blue-200/80 dark:border-blue-900/60 bg-white dark:bg-[#111827] p-5 sm:p-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-sky-400">
                <span>Neste steg i planen din</span>
                <span>·</span>
                <span>
                  Uke {nextTaskInfo.week.weekNumber} ({nextTaskInfo.week.dateRange})
                </span>
              </div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {nextTaskInfo.task.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                {nextTaskInfo.phase.title} · Estimert tid: ca. {nextTaskInfo.task.estimatedMinutes} min
              </p>
            </div>
            <Link
              href={nextTaskInfo.task.href ?? "/veikart"}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 text-sm font-bold transition-colors shrink-0"
            >
              <span>Start økten</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      )}

      {/* Subject Progress Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Matematikk 2P-Y card */}
        <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 flex flex-col justify-between gap-5 shadow-xs">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="h-11 w-11 rounded-2xl bg-blue-100 dark:bg-blue-950/70 text-blue-600 dark:text-sky-400 flex items-center justify-center">
                <Calculator className="h-5 w-5" />
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-sky-300">
                MAT1151 · Skriftlig
              </span>
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Matematikk 2P-Y</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                6 moduler som dekker hele MAT06-04: potenser, vekstfaktor, funksjoner, økonomi, statistikk og sannsynlighet.
              </p>
            </div>
            <div className="space-y-1.5 pt-1">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-600 dark:text-slate-300">Fullførte moduler</span>
                <span className="font-mono text-blue-600 dark:text-sky-400">
                  {mathCompletedCount} / {MATH_MODULES.length}
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-blue-600 dark:bg-sky-400 transition-all"
                  style={{ width: `${(mathCompletedCount / MATH_MODULES.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
          <Link
            href="/matematikk"
            className="inline-flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-sm font-bold text-slate-800 dark:text-slate-100 hover:bg-blue-50 dark:hover:bg-blue-950/40 hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
          >
            <span>Gå til Matematikk 2P-Y</span>
            <ArrowRight className="h-4 w-4 text-blue-600 dark:text-sky-400" />
          </Link>
        </div>

        {/* Naturfag B card */}
        <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 flex flex-col justify-between gap-5 shadow-xs">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="h-11 w-11 rounded-2xl bg-emerald-100 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <FlaskConical className="h-5 w-5" />
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                NAT1018 · Muntlig-praktisk
              </span>
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Naturfag B (Påbygging)</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                6 moduler + 6 komplette lab-forsøk etter NAT01-05: Big Bang, stråling, arv & CRISPR, økologi, energi og ernæring.
              </p>
            </div>
            <div className="space-y-1.5 pt-1">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-600 dark:text-slate-300">Fullførte moduler</span>
                <span className="font-mono text-emerald-600 dark:text-emerald-400">
                  {scienceCompletedCount} / {SCIENCE_MODULES.length}
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-600 dark:bg-emerald-400 transition-all"
                  style={{ width: `${(scienceCompletedCount / SCIENCE_MODULES.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
          <Link
            href="/naturfag"
            className="inline-flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-sm font-bold text-slate-800 dark:text-slate-100 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 hover:border-emerald-300 dark:hover:border-emerald-700 transition-colors"
          >
            <span>Gå til Naturfag B</span>
            <ArrowRight className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </Link>
        </div>
      </section>

      {/* Bottom stats & quick links */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          href="/veikart"
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500">Veikart-fremgang</span>
            <Map className="h-4 w-4 text-amber-500" />
          </div>
          <div className="font-mono text-2xl font-extrabold">{roadmapPct}%</div>
          <p className="text-xs text-slate-500 mt-1">
            {roadmapDoneCount} av {ALL_ROADMAP_TASKS.length} oppgaver fullført
          </p>
        </Link>

        <Link
          href="/verktoy"
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500">Mestrede flashcards</span>
            <Layers className="h-4 w-4 text-violet-500" />
          </div>
          <div className="font-mono text-2xl font-extrabold">
            {easyCards} / {FLASHCARDS.length}
          </div>
          <p className="text-xs text-slate-500 mt-1">Begreper & formler merket «Kan godt»</p>
        </Link>

        <Link
          href="/eksamen"
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500">Øvingsoppgaver & Prøver</span>
            <Trophy className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="font-mono text-2xl font-extrabold">
            {progress.solvedQuestions.length} løst
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {progress.examAttempts.length} prøveeksamener gjennomført
          </p>
        </Link>
      </section>

      {/* Recent exam results if any */}
      {progress.examAttempts.length > 0 && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 space-y-3">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500">
            Siste gjennomførte prøveeksamener
          </h3>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {progress.examAttempts.slice(0, 4).map((att) => (
              <div key={att.id} className="py-2.5 flex items-center justify-between text-sm">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  <span className="font-semibold">{att.mode}</span>
                </div>
                <div className="flex items-center gap-3 font-mono text-xs">
                  <span>
                    {att.score}/{att.maxScore} poeng
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-sky-300 font-bold">
                    Karakter ~{att.estimatedGrade}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
