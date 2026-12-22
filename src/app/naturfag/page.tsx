"use client";

import React from "react";
import Link from "next/link";
import { FlaskConical, CheckCircle2, ArrowRight, Sparkles, Clock, Info } from "lucide-react";
import { SCIENCE_MODULES } from "@/data/scienceModules";
import { useProgress } from "@/context/ProgressContext";

export default function NaturfagOverviewPage() {
  const { progress } = useProgress();

  const completed = SCIENCE_MODULES.filter((m) =>
    progress.completedLessons.includes(`naturfag:${m.slug}`)
  ).length;

  return (
    <div className="space-y-7">
      <section className="rounded-3xl bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-emerald-950/40 dark:via-[#111827] dark:to-slate-900 border border-emerald-200/80 dark:border-emerald-900/60 p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
            <FlaskConical className="h-3.5 w-3.5" />
            Fagkode NAT1018 · Læreplan NAT01-05 (84 timer)
          </span>
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300">
            {completed} / {SCIENCE_MODULES.length} moduler fullført
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Naturfag B (Vg3 Påbygging – NAT1018)
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Bygger videre på Vg1 yrkesfag og dekker hele studiekompetansekravet i naturfag. Hver modul har teori,
          interaktive verktøy og et eksamensklart lab-forsøk med feilkilder og sensorspørsmål!
        </p>

        <div className="rounded-2xl bg-white/80 dark:bg-slate-900/70 border border-emerald-200/70 dark:border-emerald-800/50 p-4 flex items-start gap-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
          <Info className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <strong>Muntlig-praktisk eksamen:</strong> Du får ca. 45 minutter forberedelsestid etter at du trekker tema,
            og holder deretter en presentasjon + gjennomfører/forklarer et praktisk forsøk og har en fagsamtale med sensor.
            Øv på ekte trekkoppgaver i <Link href="/eksamen" className="font-bold text-emerald-700 dark:text-emerald-400 underline">Eksamenslab</Link>!
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {SCIENCE_MODULES.map((mod) => {
          const isDone = progress.completedLessons.includes(`naturfag:${mod.slug}`);
          const solvedInMod = mod.questions.filter((q) => progress.solvedQuestions.includes(q.id)).length;

          return (
            <Link
              key={mod.slug}
              href={`/naturfag/${mod.slug}`}
              className={`group rounded-2xl border p-6 bg-white dark:bg-[#111827] hover:border-emerald-400 dark:hover:border-emerald-500 transition-all shadow-xs flex flex-col justify-between gap-4 ${
                isDone ? "border-emerald-300 dark:border-emerald-800/70" : "border-slate-200 dark:border-slate-800"
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                    Modul {mod.order}
                  </span>
                  {isDone ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" />
                      Fullført
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-slate-400">
                      Inkl. lab-forsøk
                    </span>
                  )}
                </div>
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {mod.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {mod.subtitle}
                </p>
                {mod.labExperiment && (
                  <div className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                    <FlaskConical className="h-3 w-3 shrink-0" />
                    <span className="truncate">Lab: {mod.labExperiment.title}</span>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />~{mod.estimatedHours} t
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
                    {solvedInMod}/{mod.questions.length} spørsmål
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400 group-hover:translate-x-0.5 transition-transform">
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
