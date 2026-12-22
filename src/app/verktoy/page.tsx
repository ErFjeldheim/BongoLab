"use client";

import React, { useMemo, useState } from "react";
import {
  Layers,
  BookMarked,
  Settings2,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Printer,
  Download,
  Upload,
  Trash2,
  Check,
} from "lucide-react";
import { FLASHCARDS, FORMULA_SHEET_SECTIONS } from "@/data/examAndCards";
import { useProgress } from "@/context/ProgressContext";

export default function VerktoyPage() {
  const {
    progress,
    rateFlashcard,
    updateExamDates,
    exportProgressJson,
    importProgressJson,
    resetProgress,
  } = useProgress();

  const [tab, setTab] = useState<"kort" | "formler" | "innstillinger">("kort");

  // Flashcards state
  const [cardFilter, setCardFilter] = useState<"alle" | "matematikk" | "naturfag" | "repeter">("alle");
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const filteredCards = useMemo(() => {
    if (cardFilter === "matematikk") return FLASHCARDS.filter((c) => c.subject === "matematikk");
    if (cardFilter === "naturfag") return FLASHCARDS.filter((c) => c.subject === "naturfag");
    if (cardFilter === "repeter") {
      return FLASHCARDS.filter((c) => progress.flashcardRatings[c.id] !== "easy");
    }
    return FLASHCARDS;
  }, [cardFilter, progress.flashcardRatings]);

  const safeIndex = filteredCards.length > 0 ? cardIndex % filteredCards.length : 0;
  const activeCard = filteredCards[safeIndex];

  // Settings / Backup state
  const [mathDate, setMathDate] = useState(progress.mathExamDate);
  const [scienceDate, setScienceDate] = useState(progress.scienceExamDate);
  const [dateSaved, setDateSaved] = useState(false);
  const [importText, setImportText] = useState("");
  const [importStatus, setImportStatus] = useState<"idle" | "ok" | "error">("idle");

  const handleDownloadBackup = () => {
    const json = exportProgressJson();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bongolab-lenard-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const ok = importProgressJson(importText);
    setImportStatus(ok ? "ok" : "error");
    if (ok) setImportText("");
  };

  return (
    <div className="space-y-7">
      <section className="no-print rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-8 space-y-4">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-sky-400">
          <Layers className="h-4 w-4" />
          <span>Studieverktøy</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Flashcards, Formelark & Innstillinger
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl">
          Pugg nøkkelbegreper med repetisjonskort, skriv ut et ryddig formelark til 2P-Y Del 2-notatheftet ditt, eller
          ta sikkerhetskopi av fremgangen din.
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          {[
            { id: "kort" as const, label: `Flashcards (${FLASHCARDS.length})`, icon: Layers },
            { id: "formler" as const, label: "Formelark (Utskriftsvennlig)", icon: BookMarked },
            { id: "innstillinger" as const, label: "Eksamensdatoer & Backup", icon: Settings2 },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold border transition-all cursor-pointer ${
                  tab === t.id
                    ? "bg-slate-900 dark:bg-blue-600 text-white border-transparent"
                    : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* TAB 1: FLASHCARDS */}
      {tab === "kort" && (
        <div className="space-y-5 max-w-2xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: "alle" as const, label: "Alle" },
                { id: "matematikk" as const, label: "Matematikk 2P-Y" },
                { id: "naturfag" as const, label: "Naturfag B" },
                { id: "repeter" as const, label: "Må øves mer" },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setCardFilter(f.id);
                    setCardIndex(0);
                    setFlipped(false);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                    cardFilter === f.id
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <span className="font-mono text-xs font-bold text-slate-500">
              {filteredCards.length > 0 ? `${safeIndex + 1} / ${filteredCards.length}` : "0 / 0"}
            </span>
          </div>

          {activeCard ? (
            <div className="space-y-4">
              <div
                onClick={() => setFlipped((v) => !v)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setFlipped((v) => !v);
                  }
                }}
                className="min-h-68 rounded-3xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111827] p-7 sm:p-9 shadow-sm flex flex-col justify-between cursor-pointer hover:border-blue-400 dark:hover:border-sky-500 transition-colors select-none"
              >
                <div className="flex items-center justify-between text-xs">
                  <span
                    className={`px-2.5 py-1 rounded-full font-bold ${
                      activeCard.subject === "matematikk"
                        ? "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-sky-300"
                        : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                    }`}
                  >
                    {activeCard.subject === "matematikk" ? "2P-Y" : "Naturfag B"} · {activeCard.topic}
                  </span>
                  <span className="text-slate-400 font-semibold uppercase tracking-wider">
                    {flipped ? "Fasit / Forklaring" : "Spørsmål"}
                  </span>
                </div>

                <div className="py-6 text-center space-y-4">
                  {!flipped ? (
                    <p className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
                      {activeCard.front}
                    </p>
                  ) : (
                    <>
                      <p className="text-base sm:text-lg font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
                        {activeCard.back}
                      </p>
                      {activeCard.formula && (
                        <div className="inline-block rounded-xl bg-slate-900 text-sky-300 font-mono text-xs sm:text-sm px-4 py-2.5">
                          {activeCard.formula}
                        </div>
                      )}
                    </>
                  )}
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400">
                  <RotateCw className="h-3.5 w-3.5" />
                  <span>Klikk på kortet for å snu</span>
                </div>
              </div>

              {/* Rating + navigation */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setCardIndex((i) => (i - 1 + filteredCards.length) % filteredCards.length);
                    setFlipped(false);
                  }}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" /> Forrige
                </button>

                <div className="flex items-center gap-2">
                  {[
                    { id: "hard" as const, label: "Vanskelig", cls: "bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300" },
                    { id: "medium" as const, label: "Øv litt mer", cls: "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300" },
                    { id: "easy" as const, label: "Kan godt ✓", cls: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300" },
                  ].map((r) => {
                    const active = progress.flashcardRatings[activeCard.id] === r.id;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => {
                          rateFlashcard(activeCard.id, r.id);
                          setCardIndex((i) => (i + 1) % filteredCards.length);
                          setFlipped(false);
                        }}
                        className={`px-3 py-2 rounded-xl text-xs font-bold cursor-pointer transition-transform active:scale-95 ${
                          r.cls
                        } ${active ? "ring-2 ring-offset-1 ring-slate-900 dark:ring-white" : ""}`}
                      >
                        {r.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setCardIndex((i) => (i + 1) % filteredCards.length);
                    setFlipped(false);
                  }}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold cursor-pointer"
                >
                  Neste <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/20 p-8 text-center">
              <p className="text-base font-bold text-emerald-800 dark:text-emerald-300">
                Alle kort i denne kategorien er merket «Kan godt»!
              </p>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: FORMELARK */}
      {tab === "formler" && (
        <div className="space-y-5">
          <div className="no-print flex items-center justify-between flex-wrap gap-3">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Tips: Skriv ut dette arket og ta det med i notatpermen din til <strong>Matematikk 2P-Y Del 2</strong>!
            </p>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 dark:bg-blue-600 text-white text-xs font-bold cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              Skriv ut / Lagre som PDF
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FORMULA_SHEET_SECTIONS.map((sec) => (
              <div
                key={sec.title}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 space-y-3"
              >
                <h2 className="text-base font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
                  {sec.title}
                </h2>
                <div className="space-y-2.5">
                  {sec.items.map((item) => (
                    <div key={item.label} className="space-y-0.5">
                      <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {item.label}
                      </div>
                      <div className="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-sky-300 bg-slate-50 dark:bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-200/70 dark:border-slate-800">
                        {item.formula}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: INNSTILLINGER & BACKUP */}
      {tab === "innstillinger" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 space-y-4">
            <h2 className="text-lg font-extrabold">Eksamensdatoer (Våren 2027)</h2>
            <p className="text-xs text-slate-500">
              Oppdater eksakte datoer så snart du får eksamensplanen fra skolen eller Privatistweb — nedtellingen på
              oversikten oppdateres med én gang.
            </p>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold mb-1">Matematikk 2P-Y (skriftlig)</label>
                <input
                  type="date"
                  value={mathDate}
                  onChange={(e) => {
                    setMathDate(e.target.value);
                    setDateSaved(false);
                  }}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 font-mono text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Naturfag B (muntlig-praktisk)</label>
                <input
                  type="date"
                  value={scienceDate}
                  onChange={(e) => {
                    setScienceDate(e.target.value);
                    setDateSaved(false);
                  }}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 font-mono text-sm"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  updateExamDates(mathDate, scienceDate);
                  setDateSaved(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold cursor-pointer"
              >
                <Check className="h-4 w-4" />
                {dateSaved ? "Lagret!" : "Lagre eksamensdatoer"}
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 space-y-4">
            <h2 className="text-lg font-extrabold">Sikkerhetskopi av fremgang</h2>
            <p className="text-xs text-slate-500">
              All fremgang lagres automatisk i nettleseren din. Vil du flytte fremgangen mellom PC og mobil, kan du
              eksportere og importere en JSON-fil her.
            </p>
            <button
              type="button"
              onClick={handleDownloadBackup}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-emerald-600 text-white text-xs font-bold cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Last ned sikkerhetskopi (.json)
            </button>

            <div className="pt-2 space-y-2">
              <label className="block text-xs font-bold">Importer JSON-kopi:</label>
              <textarea
                rows={3}
                value={importText}
                onChange={(e) => {
                  setImportText(e.target.value);
                  setImportStatus("idle");
                }}
                placeholder="Lim inn innholdet fra backup-filen din her..."
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-2.5 font-mono text-xs"
              />
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleImport}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold cursor-pointer"
                >
                  <Upload className="h-3.5 w-3.5" />
                  Importer
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm("Er du sikker på at du vil nullstille all fremgang?")) {
                      resetProgress();
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Nullstill alt
                </button>
              </div>
              {importStatus === "ok" && (
                <p className="text-xs font-semibold text-emerald-600">Fremgang importert!</p>
              )}
              {importStatus === "error" && (
                <p className="text-xs font-semibold text-rose-600">Ugyldig JSON-format — sjekk at hele filen er limt inn.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
