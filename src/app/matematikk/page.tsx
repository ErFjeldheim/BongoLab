"use client";

import React from "react";
import Link from "next/link";
import { Calculator, CheckCircle2, ArrowRight, Sparkles, Clock, Info } from "lucide-react";
import { MATH_MODULES } from "@/data/mathModules";
import { useProgress } from "@/context/ProgressContext";

export default function MatematikkOverviewPage() {
  const { progress } = useProgress();

  const completed = MATH_MODULES.filter((m) =>
    progress.completedLessons.includes(`matematikk:${m.slug}`)
  ).length;

  return (
    <div className="space-y-7">
      <section className="rounded-3xl bg-gradient-to-br from-blue-50 via-white to-sky-50 dark:from-blue-950/40 dark:via-[#111827] dark:to-slate-900 border border-blue-200/80 dark:border-blue-900/60 p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-800 dark:text-sky-300 text-xs font-bold">
            <Calculator className="h-3.5 w-3.5" />
            Fagkode MAT1151 · Læreplan MAT06-04
          </span>
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300">
            {completed} / {MATH_MODULES.length} moduler fullført
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Matematikk 2P-Y</h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Praktisk matematikk for Vg3 påbygging til generell studiekompetanse. Her dekker du alle kompetansemål med
          klare forklaringer, interaktive kalkulatorer/grafer og eksamensnære oppgaver for både Del 1 og Del 2.
        </p>

        <div className="rounded-2xl bg-white/80 dark:bg-slate-900/70 border border-blue-200/70 dark:border-blue-800/50 p-4 flex items-start gap-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
          <Info className="h-4.5 w-4.5 text-blue-600 dark:text-sky-400 shrink-0 mt-0.5" />
          <div>
            <strong>Eksamensformat Våren 2027 (5 timer skriftlig):</strong> Del 1 (3 timer) uten hjelpemidler, og Del 2 (2 timer) med godkjent vitenskapelig kalkulator og trykte/skriftlige notater (ikke PC). Derfor trener BongoLab både hoderegning, formelbruk og ryddig føring!
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {MATH_MODULES.map((mod) => {
          const isDone = progress.completedLessons.includes(`matematikk:${mod.slug}`);
          const solvedInMod = mod.questions.filter((q) => progress.solvedQuestions.includes(q.id)).length;

          return (
            <Link
              key={mod.slug}
              href={`/matematikk/${mod.slug}`}
              className={`group rounded-2xl border p-6 bg-white dark:bg-[#111827] hover:border-blue-400 dark:hover:border-sky-500 transition-all shadow-xs flex flex-col justify-between gap-4 ${
                isDone ? "border-emerald-300 dark:border-emerald-800/70" : "border-slate-200 dark:border-slate-800"
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-blue-600 dark:text-sky-400 uppercase tracking-wider">
                    Modul {mod.order}
                  </span>
                  {isDone ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" />
                      Fullført
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-slate-400">
                      Eksamensvekt: {mod.examWeight}
                    </span>
                  )}
                </div>
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
                  {mod.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {mod.subtitle}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />~{mod.estimatedHours} t
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Sparkles className="h-3.5 w-3.5 text-blue-500" />
                    {solvedInMod}/{mod.questions.length} oppgaver
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 font-bold text-blue-600 dark:text-sky-400 group-hover:translate-x-0.5 transition-transform">
                  Åpne
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
