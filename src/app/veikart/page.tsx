"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Circle, Clock, ArrowUpRight, Flag, Map } from "lucide-react";
import { ROADMAP_PHASES, ALL_ROADMAP_TASKS } from "@/data/roadmap";
import { useProgress } from "@/context/ProgressContext";

const ACCENT_MAP = {
  blue: "border-blue-200 dark:border-blue-900/60 bg-blue-50/70 dark:bg-blue-950/30 text-blue-800 dark:text-sky-300",
  emerald: "border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300",
  amber: "border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300",
  violet: "border-violet-200 dark:border-violet-900/60 bg-violet-50/70 dark:bg-violet-950/30 text-violet-800 dark:text-violet-300",
  rose: "border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/30 text-rose-800 dark:text-rose-300",
};

export default function RoadmapPage() {
  const { progress, toggleRoadmapTask } = useProgress();
  const [filter, setFilter] = useState<"alle" | "matematikk" | "naturfag" | "felles">("alle");

  const totalDone = ALL_ROADMAP_TASKS.filter((t) => progress.roadmapChecked.includes(t.id)).length;
  const totalPct = Math.round((totalDone / ALL_ROADMAP_TASKS.length) * 100);

  return (
    <div className="space-y-7">
      {/* Header */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-sky-400">
              <Map className="h-4 w-4" />
              <span>20-ukers eksamensplan · Desember 2026 – Juni 2027</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Lenards veikart til våren 2027
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
              En realistisk uke-for-uke-plan med ca. 2–3 konsentrerte økter i uka (totalt 3–5 timer/uke). Kryss av
              etter hvert som du fullfører oppgavene — fremgangen lagres automatisk!
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 p-4 text-center min-w-36">
            <div className="font-mono text-3xl font-extrabold text-blue-600 dark:text-sky-400">
              {totalPct}%
            </div>
            <div className="text-xs font-semibold text-slate-500 mt-0.5">
              {totalDone} / {ALL_ROADMAP_TASKS.length} oppgaver
            </div>
          </div>
        </div>

        {/* Overall progress bar */}
        <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-600 via-sky-500 to-emerald-500 transition-all duration-300"
            style={{ width: `${totalPct}%` }}
          />
        </div>

        {/* Filter pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {[
            { id: "alle" as const, label: "Alle oppgaver" },
            { id: "matematikk" as const, label: "Kun Matematikk 2P-Y" },
            { id: "naturfag" as const, label: "Kun Naturfag B" },
            { id: "felles" as const, label: "Felles & Eksamen" },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                filter === f.id
                  ? "bg-slate-900 dark:bg-blue-600 text-white border-transparent"
                  : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      {/* Phases */}
      <div className="space-y-8">
        {ROADMAP_PHASES.map((phase) => {
          const phaseTasks = phase.weeks.flatMap((w) => w.tasks);
          const phaseDone = phaseTasks.filter((t) => progress.roadmapChecked.includes(t.id)).length;
          const phasePct = Math.round((phaseDone / phaseTasks.length) * 100);

          return (
            <section
              key={phase.id}
              className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden shadow-xs"
            >
              <div className={`p-5 sm:p-6 border-b ${ACCENT_MAP[phase.accent]}`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider opacity-80">
                      {phase.period}
                    </div>
                    <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                      {phase.title}
                    </h2>
                  </div>
                  <div className="font-mono text-sm font-extrabold bg-white/80 dark:bg-slate-900/70 px-3 py-1 rounded-full border border-current/20 self-start sm:self-center">
                    {phaseDone}/{phaseTasks.length} ({phasePct}%)
                  </div>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 mt-2">{phase.goal}</p>
                <div className="mt-3 inline-flex items-center gap-2 text-xs font-bold bg-white/80 dark:bg-slate-900/70 px-3 py-1.5 rounded-xl border border-current/15">
                  <Flag className="h-3.5 w-3.5 shrink-0" />
                  <span>{phase.milestone}</span>
                </div>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {phase.weeks.map((week) => {
                  const visibleTasks =
                    filter === "alle" ? week.tasks : week.tasks.filter((t) => t.subject === filter);
                  if (visibleTasks.length === 0) return null;

                  return (
                    <div key={week.weekNumber} className="p-5 sm:p-6 space-y-3">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <span className="font-mono text-xs font-bold text-slate-400 mr-2">
                            UKE {week.weekNumber} · {week.dateRange}
                          </span>
                          <h3 className="text-base font-bold text-slate-900 dark:text-white inline">
                            {week.title}
                          </h3>
                        </div>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{week.focus}</p>

                      <div className="space-y-2 pt-1">
                        {visibleTasks.map((task) => {
                          const checked = progress.roadmapChecked.includes(task.id);
                          const badgeClass =
                            task.subject === "matematikk"
                              ? "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-sky-300"
                              : task.subject === "naturfag"
                              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                              : "bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300";

                          return (
                            <div
                              key={task.id}
                              className={`flex items-start sm:items-center justify-between gap-3 rounded-xl border p-3 transition-colors ${
                                checked
                                  ? "border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/15"
                                  : "border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => toggleRoadmapTask(task.id)}
                                className="flex items-start gap-3 text-left flex-1 cursor-pointer"
                              >
                                {checked ? (
                                  <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                                ) : (
                                  <Circle className="h-5 w-5 text-slate-300 dark:text-slate-600 shrink-0 mt-0.5" />
                                )}
                                <div className="space-y-1">
                                  <div
                                    className={`text-sm font-semibold ${
                                      checked ? "line-through text-slate-400 dark:text-slate-500" : "text-slate-800 dark:text-slate-100"
                                    }`}
                                  >
                                    {task.title}
                                  </div>
                                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                                    <span className={`px-2 py-0.5 rounded-full font-bold ${badgeClass}`}>
                                      {task.subject === "matematikk"
                                        ? "2P-Y"
                                        : task.subject === "naturfag"
                                        ? "Naturfag B"
                                        : "Felles"}
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-slate-400">
                                      <Clock className="h-3 w-3" />
                                      ca. {task.estimatedMinutes} min
                                    </span>
                                  </div>
                                </div>
                              </button>

                              {task.href && (
                                <Link
                                  href={task.href}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-blue-700 dark:text-sky-400 bg-blue-50 dark:bg-blue-950/40 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors shrink-0"
                                >
                                  <span>Åpne</span>
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </Link>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
