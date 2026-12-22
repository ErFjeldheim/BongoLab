"use client";

import React, { useMemo, useState } from "react";
import type { InteractiveToolId } from "@/types/learning";
import { Dna, Radio, FlaskConical, Zap, Globe2, Atom } from "lucide-react";

const EM_BANDS = [
  {
    name: "Radiobølger",
    wavelength: "> 1 m",
    freq: "< 300 MHz",
    ionizing: false,
    color: "bg-emerald-500",
    uses: "DAB-radio, nødsamband, langdistansekommunikasjon.",
    health: "Ikke-ioniserende. For lav fotonenergi til å skade DNA.",
  },
  {
    name: "Mikrobølger",
    wavelength: "1 mm – 1 m",
    freq: "300 MHz – 300 GHz",
    ionizing: false,
    color: "bg-teal-500",
    uses: "4G/5G mobilnett, Wi-Fi (2,4 og 5 GHz), Bluetooth, radar, mikrobølgeovn.",
    health: "Ikke-ioniserende. Kan varme opp vev ved svært høy effekt, men mobil/Wi-Fi ligger langt under grenseverdier.",
  },
  {
    name: "Infrarød (IR)",
    wavelength: "700 nm – 1 mm",
    freq: "300 GHz – 430 THz",
    ionizing: false,
    color: "bg-amber-500",
    uses: "Varmestråling, varmekameraer, drivhuseffekten (varmestråling fra jorda).",
    health: "Ikke-ioniserende. Oppleves som varme på huden.",
  },
  {
    name: "Synlig lys",
    wavelength: "400 – 700 nm",
    freq: "430 – 750 THz",
    ionizing: false,
    color: "bg-gradient-to-r from-red-500 via-green-400 to-violet-500",
    uses: "Synet vårt, fotosyntese i planter, fiberoptikk.",
    health: "Ikke-ioniserende (men sterkt laserlys/sollys kan skade øynene).",
  },
  {
    name: "Ultrafiolett (UV)",
    wavelength: "10 – 400 nm",
    freq: "750 THz – 30 PHz",
    ionizing: true,
    color: "bg-indigo-500",
    uses: "D-vitaminproduksjon (små mengder), sterilisering av vann. Ozonlaget stopper UV-C og det meste av UV-B.",
    health: "Kortbølget UV er ioniserende / DNA-skadelig → solbrenthet og økt risiko for hudkreft.",
  },
  {
    name: "Røntgen",
    wavelength: "0,01 – 10 nm",
    freq: "30 PHz – 30 EHz",
    ionizing: true,
    color: "bg-purple-600",
    uses: "Medisinsk bildediagnostikk (beinbrudd, tannlege, CT), sikkerhetskontroll på flyplass.",
    health: "Ioniserende stråling. Kan skade DNA — derfor brukes blyforkle og lavest mulig dose.",
  },
  {
    name: "Gamma (γ)",
    wavelength: "< 0,01 nm",
    freq: "> 30 EHz",
    ionizing: true,
    color: "bg-rose-600",
    uses: "Strålebehandling mot kreft, sterilisering av medisinsk utstyr, kommer fra radioaktive kjerner.",
    health: "Svært energirik ioniserende stråling. Krever tykk bly eller betong for skjerming.",
  },
];

function EmSpekterTool() {
  const [selected, setSelected] = useState(1);
  const band = EM_BANDS[selected];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm">
        <Radio className="h-4 w-4" />
        <span>Utforsk det elektromagnetiske spekteret</span>
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {EM_BANDS.map((b, idx) => (
          <button
            key={b.name}
            type="button"
            onClick={() => setSelected(idx)}
            className={`rounded-xl p-2 text-center transition-all border cursor-pointer ${
              selected === idx
                ? "ring-2 ring-emerald-500 border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 scale-[1.02]"
                : "border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 hover:bg-slate-100 dark:hover:bg-slate-800"
            }`}
          >
            <div className={`h-2.5 w-full rounded-full mb-1.5 ${b.color}`} />
            <div className="text-[10px] sm:text-[11px] font-bold leading-tight truncate">{b.name}</div>
          </button>
        ))}
      </div>
      <div className="flex justify-between text-[11px] text-slate-400 px-1">
        <span>← Lang bølgelengde · Lav energi</span>
        <span>Kort bølgelengde · Høy energi →</span>
      </div>

      <div className="rounded-xl border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 space-y-2.5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h4 className="font-bold text-base text-slate-900 dark:text-white">{band.name}</h4>
          <span
            className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
              band.ionizing
                ? "bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300"
                : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300"
            }`}
          >
            {band.ionizing ? "Ioniserende stråling" : "Ikke-ioniserende"}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-lg bg-white dark:bg-slate-900/80 p-2 border border-slate-200/70 dark:border-slate-800">
            <span className="text-slate-400">Bølgelengde (λ):</span> <strong className="font-mono">{band.wavelength}</strong>
          </div>
          <div className="rounded-lg bg-white dark:bg-slate-900/80 p-2 border border-slate-200/70 dark:border-slate-800">
            <span className="text-slate-400">Frekvens (f):</span> <strong className="font-mono">{band.freq}</strong>
          </div>
        </div>
        <p className="text-xs text-slate-700 dark:text-slate-300">
          <strong>Bruksområder:</strong> {band.uses}
        </p>
        <p className="text-xs text-slate-700 dark:text-slate-300">
          <strong>Helse & strålevern:</strong> {band.health}
        </p>
      </div>
    </div>
  );
}

function KrysningsskjemaTool() {
  const [mor, setMor] = useState<[string, string]>(["B", "b"]);
  const [far, setFar] = useState<[string, string]>(["B", "b"]);

  const normalize = (a: string, b: string) => {
    if (a === "B" || b === "B") {
      return a === "B" && b === "B" ? "BB" : "Bb";
    }
    return "bb";
  };

  const grid = useMemo(() => {
    const cells = [
      normalize(mor[0], far[0]),
      normalize(mor[0], far[1]),
      normalize(mor[1], far[0]),
      normalize(mor[1], far[1]),
    ];
    const counts = { BB: 0, Bb: 0, bb: 0 };
    cells.forEach((c) => {
      counts[c as keyof typeof counts]++;
    });
    const domPct = ((counts.BB + counts.Bb) / 4) * 100;
    const recPct = (counts.bb / 4) * 100;
    return { cells, counts, domPct, recPct };
  }, [mor, far]);

  const genotypes: { label: string; pair: [string, string] }[] = [
    { label: "BB (homozygot dom.)", pair: ["B", "B"] },
    { label: "Bb (heterozygot bærer)", pair: ["B", "b"] },
    { label: "bb (homozygot rec.)", pair: ["b", "b"] },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm">
        <Dna className="h-4 w-4" />
        <span>Interaktivt Krysningsskjema (Punnett-kvadrat)</span>
      </div>
      <p className="text-xs text-slate-600 dark:text-slate-300">
        Eksempel: <strong>B</strong> = dominant allel (f.eks. brune øyne), <strong>b</strong> = recessivt allel (f.eks. blå øyne). Velg genotypen til mor og far:
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <div className="text-xs font-bold mb-1.5 text-slate-700 dark:text-slate-200">Mor sin genotype</div>
          <div className="flex flex-wrap gap-1.5">
            {genotypes.map((g) => {
              const active = mor[0] === g.pair[0] && mor[1] === g.pair[1];
              return (
                <button
                  key={`m-${g.label}`}
                  type="button"
                  onClick={() => setMor(g.pair)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                    active
                      ? "bg-emerald-600 text-white border-emerald-600"
                      : "bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700"
                  }`}
                >
                  {g.label}
                </button>
              );
            })}
          </div>
        </div>
        <div>
          <div className="text-xs font-bold mb-1.5 text-slate-700 dark:text-slate-200">Far sin genotype</div>
          <div className="flex flex-wrap gap-1.5">
            {genotypes.map((g) => {
              const active = far[0] === g.pair[0] && far[1] === g.pair[1];
              return (
                <button
                  key={`f-${g.label}`}
                  type="button"
                  onClick={() => setFar(g.pair)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                    active
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700"
                  }`}
                >
                  {g.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div className="grid grid-cols-3 gap-1.5 max-w-64 mx-auto w-full text-center font-mono">
          <div className="p-2 text-xs text-slate-400">Mor \ Far</div>
          <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-950/60 font-bold text-blue-700 dark:text-sky-300">{far[0]}</div>
          <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-950/60 font-bold text-blue-700 dark:text-sky-300">{far[1]}</div>

          <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 font-bold text-emerald-700 dark:text-emerald-300">{mor[0]}</div>
          {[grid.cells[0], grid.cells[1]].map((c, idx) => (
            <div
              key={`r1-${idx}`}
              className={`p-3 rounded-xl font-bold text-base border ${
                c === "bb"
                  ? "bg-sky-50 dark:bg-sky-950/40 border-sky-300 dark:border-sky-700 text-sky-800 dark:text-sky-300"
                  : "bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-300"
              }`}
            >
              {c}
            </div>
          ))}

          <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 font-bold text-emerald-700 dark:text-emerald-300">{mor[1]}</div>
          {[grid.cells[2], grid.cells[3]].map((c, idx) => (
            <div
              key={`r2-${idx}`}
              className={`p-3 rounded-xl font-bold text-base border ${
                c === "bb"
                  ? "bg-sky-50 dark:bg-sky-950/40 border-sky-300 dark:border-sky-700 text-sky-800 dark:text-sky-300"
                  : "bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-300"
              }`}
            >
              {c}
            </div>
          ))}
        </div>

        <div className="space-y-2 text-xs">
          <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-3 space-y-1">
            <div className="font-bold text-slate-900 dark:text-white">Genotypeforhold</div>
            <div className="font-mono">
              BB: {grid.counts.BB * 25}% · Bb: {grid.counts.Bb * 25}% · bb: {grid.counts.bb * 25}%
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-3 space-y-1">
            <div className="font-bold text-slate-900 dark:text-white">Fenotype (synlig egenskap)</div>
            <div>
              Dominant (brune øyne): <strong className="text-amber-700 dark:text-amber-400">{grid.domPct} %</strong>
            </div>
            <div>
              Recessiv (blå øyne): <strong className="text-sky-700 dark:text-sky-400">{grid.recPct} %</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const FOOD_SAMPLES = [
  {
    id: "potet",
    name: "Potet",
    jod: { positive: true, color: "bg-indigo-950 text-white", note: "Mørk blåsvart! Sterk påvisning av stivelse." },
    benedict: { positive: false, color: "bg-sky-500 text-white", note: "Forblir blå — lite fritt glukose." },
    biuret: { positive: false, color: "bg-blue-400 text-white", note: "Forblir blå — svært lite protein." },
    fett: { positive: false, color: "bg-slate-200 text-slate-700", note: "Ingen varig fettflekk etter tørking." },
  },
  {
    id: "druesukker",
    name: "Druesukker (glukose)",
    jod: { positive: false, color: "bg-amber-600 text-white", note: "Forblir brunoransje — ingen stivelse." },
    benedict: { positive: true, color: "bg-orange-600 text-white", note: "Mursteinrød etter oppvarming! Positiv for reduserende sukker." },
    biuret: { positive: false, color: "bg-blue-400 text-white", note: "Forblir blå — ingen proteiner." },
    fett: { positive: false, color: "bg-slate-200 text-slate-700", note: "Ingen fettflekk." },
  },
  {
    id: "eggehvite",
    name: "Eggehvite",
    jod: { positive: false, color: "bg-amber-600 text-white", note: "Forblir brunoransje — ingen stivelse." },
    benedict: { positive: false, color: "bg-sky-500 text-white", note: "Forblir blå — ingen glukose." },
    biuret: { positive: true, color: "bg-purple-700 text-white", note: "Fiolett/lilla farge! Sterk påvisning av proteiner." },
    fett: { positive: false, color: "bg-slate-200 text-slate-700", note: "Ingen fettflekk (fettet sitter i eggeplommen!)." },
  },
  {
    id: "olje",
    name: "Olivenolje",
    jod: { positive: false, color: "bg-amber-600 text-white", note: "Ingen stivelse." },
    benedict: { positive: false, color: "bg-sky-500 text-white", note: "Ingen glukose." },
    biuret: { positive: false, color: "bg-blue-400 text-white", note: "Ingen proteiner." },
    fett: { positive: true, color: "bg-amber-200 text-amber-950", note: "Gjennomsiktig flekk på gråpapir som ikke tørker bort! Positiv for fett." },
  },
];

function NaeringsLabTool() {
  const [foodId, setFoodId] = useState("potet");
  const [reagent, setReagent] = useState<"jod" | "benedict" | "biuret" | "fett">("jod");
  const sample = FOOD_SAMPLES.find((f) => f.id === foodId) ?? FOOD_SAMPLES[0];
  const result = sample[reagent];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm">
        <FlaskConical className="h-4 w-4" />
        <span>Virtuell Påvisningslab (Næringsstoffer)</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <div className="text-xs font-bold mb-1.5">1. Velg matprøve</div>
          <div className="grid grid-cols-2 gap-1.5">
            {FOOD_SAMPLES.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFoodId(f.id)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                  foodId === f.id
                    ? "bg-emerald-600 text-white border-emerald-600"
                    : "bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700"
                }`}
              >
                {f.name}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="text-xs font-bold mb-1.5">2. Velg test / reagens</div>
          <div className="grid grid-cols-2 gap-1.5">
            {[
              { id: "jod" as const, label: "Jod (stivelse)" },
              { id: "benedict" as const, label: "Benedict (glukose)" },
              { id: "biuret" as const, label: "Biuret (protein)" },
              { id: "fett" as const, label: "Gråpapir (fett)" },
            ].map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setReagent(r.id)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                  reagent === r.id
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={`rounded-xl p-4 flex items-center justify-between gap-4 transition-colors ${result.color}`}>
        <div>
          <div className="text-[11px] uppercase tracking-wider font-bold opacity-80">
            {result.positive ? "Positivt utslag ✓" : "Negativt utslag"}
          </div>
          <div className="text-sm font-bold mt-0.5">{result.note}</div>
        </div>
      </div>
    </div>
  );
}

function KarbonBudsjettTool() {
  const [co2Ppm, setCo2Ppm] = useState(425);
  // Pedagogical linear/log approximation from pre-industrial 280 ppm
  const tempIncrease = Math.max(0, 3 * Math.log2(co2Ppm / 280));
  const oceanPh = Math.max(7.6, 8.2 - (co2Ppm - 280) * 0.00075);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm">
        <Globe2 className="h-4 w-4" />
        <span>Klima- & Havforsuring-utforsker</span>
      </div>
      <div>
        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
          CO₂-nivå i atmosfæren: <strong className="font-mono text-emerald-700 dark:text-emerald-400">{co2Ppm} ppm</strong>{" "}
          <span className="text-slate-400">(Førindustrielt: 280 ppm · I dag: ~425 ppm)</span>
        </label>
        <input
          type="range"
          min={280}
          max={700}
          step={5}
          value={co2Ppm}
          onChange={(e) => setCo2Ppm(Number(e.target.value))}
          className="w-full accent-emerald-600"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 p-3.5">
          <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">Estimert likevektstemperatur</div>
          <div className="font-mono text-2xl font-extrabold text-amber-900 dark:text-amber-200 mt-1">
            +{tempIncrease.toFixed(1).replace(".", ",")} °C
          </div>
          <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
            Parisavtalens mål er å begrense oppvarmingen godt under +2,0 °C (helst +1,5 °C).
          </p>
        </div>
        <div className="rounded-xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800/50 p-3.5">
          <div className="text-xs font-semibold text-sky-800 dark:text-sky-300">Estimert pH i overflatehav</div>
          <div className="font-mono text-2xl font-extrabold text-sky-900 dark:text-sky-200 mt-1">
            pH {oceanPh.toFixed(2).replace(".", ",")}
          </div>
          <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
            Førindustriell pH var ca. 8,20. Selv et fall på 0,1 pH betyr ca. 26 % høyere surhet (logaritmisk skala)!
          </p>
        </div>
      </div>
    </div>
  );
}

function EnergiKalkulatorTool() {
  const [tilfort, setTilfort] = useState(1000);
  const [nyttig, setNyttig] = useState(850);
  const eff = tilfort > 0 ? Math.min(100, (nyttig / tilfort) * 100) : 0;
  const tap = Math.max(0, tilfort - nyttig);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm">
        <Zap className="h-4 w-4" />
        <span>Virkningsgrad-kalkulator (η)</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {[
          { label: "Elbilmotor (~88 %)", t: 1000, n: 880 },
          { label: "Bensinmotor (~30 %)", t: 1000, n: 300 },
          { label: "Solcelle (~22 %)", t: 1000, n: 220 },
          { label: "Vannkraft (~90 %)", t: 1000, n: 900 },
        ].map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setTilfort(p.t);
              setNyttig(p.n);
            }}
            className="px-2.5 py-1 rounded-lg text-xs bg-slate-100 dark:bg-slate-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 cursor-pointer"
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold mb-1">Tilført energi (J)</label>
          <input
            type="number"
            value={tilfort}
            onChange={(e) => setTilfort(Math.max(1, Number(e.target.value) || 0))}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 font-mono text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Nyttig energi (J)</label>
          <input
            type="number"
            value={nyttig}
            onChange={(e) => setNyttig(Math.max(0, Math.min(tilfort, Number(e.target.value) || 0)))}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 font-mono text-sm"
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs font-bold">
          <span className="text-emerald-700 dark:text-emerald-400">Nyttig: {eff.toFixed(1).replace(".", ",")} %</span>
          <span className="text-rose-600 dark:text-rose-400">Varmetap: {tap} J ({(100 - eff).toFixed(1).replace(".", ",")} %)</span>
        </div>
        <div className="h-4 w-full rounded-full overflow-hidden bg-rose-200 dark:bg-rose-950 flex">
          <div className="bg-emerald-500 h-full transition-all" style={{ width: `${eff}%` }} />
        </div>
      </div>
    </div>
  );
}

function HalveringstidTool() {
  const [n0, setN0] = useState(800);
  const [halveringer, setHalveringer] = useState(3);
  const rest = n0 * Math.pow(0.5, halveringer);
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm">
        <Atom className="h-4 w-4" />
        <span>Halveringstid-simulator</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold mb-1">Startaktivitet (Bq)</label>
          <input type="number" value={n0} onChange={(e) => setN0(Math.max(1, Number(e.target.value) || 0))} className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 font-mono text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Antall halveringstider: {halveringer}</label>
          <input type="range" min={0} max={8} value={halveringer} onChange={(e) => setHalveringer(Number(e.target.value))} className="w-full accent-emerald-600 mt-2" />
        </div>
      </div>
      <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 p-3 font-mono text-sm">
        Gjenværende: <strong>{rest.toFixed(1).replace(".", ",")} Bq</strong> ({(Math.pow(0.5, halveringer) * 100).toFixed(1).replace(".", ",")} %)
      </div>
    </div>
  );
}

export function ScienceInteractiveWidget({ toolId }: { toolId: InteractiveToolId }) {
  return (
    <div className="rounded-2xl border border-emerald-200/80 dark:border-emerald-900/60 bg-white dark:bg-[#111827] p-5 shadow-xs">
      {toolId === "emspekter" && <EmSpekterTool />}
      {toolId === "krysningsskjema" && <KrysningsskjemaTool />}
      {toolId === "naeringslab" && <NaeringsLabTool />}
      {toolId === "karbonbudsjett" && <KarbonBudsjettTool />}
      {toolId === "energikalkulator" && <EnergiKalkulatorTool />}
      {toolId === "halveringstid" && <HalveringstidTool />}
    </div>
  );
}
