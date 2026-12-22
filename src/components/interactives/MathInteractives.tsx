"use client";

import React, { useMemo, useState } from "react";
import type { InteractiveToolId } from "@/types/learning";
import { RotateCcw, Dices, TrendingUp, Calculator, BarChart3, Landmark, Sparkles } from "lucide-react";

function StandardformTool() {
  const [rawInput, setRawInput] = useState("450000");

  const parsed = useMemo(() => {
    const cleaned = rawInput.replace(/\s+/g, "").replace(",", ".");
    const num = Number(cleaned);
    if (!cleaned || Number.isNaN(num) || !Number.isFinite(num) || num === 0) {
      return null;
    }
    const abs = Math.abs(num);
    const exp = Math.floor(Math.log10(abs));
    const mantissa = abs / Math.pow(10, exp);
    const sign = num < 0 ? "-" : "";
    return {
      num,
      sign,
      mantissa: Number(mantissa.toPrecision(6)),
      exp,
      direction: exp > 0 ? "venstre" : exp < 0 ? "høyre" : "ingen flytting",
    };
  }, [rawInput]);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-blue-700 dark:text-sky-400 font-bold text-sm">
        <Sparkles className="h-4 w-4" />
        <span>Interaktiv Standardform-omformer</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {["450000", "0.00032", "1800000000000", "0.0000075"].map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => setRawInput(preset)}
            className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-slate-800 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors cursor-pointer"
          >
            {preset}
          </button>
        ))}
      </div>
      <div>
        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
          Skriv inn et vanlig tall (bruk punktum eller komma):
        </label>
        <input
          type="text"
          value={rawInput}
          onChange={(e) => setRawInput(e.target.value)}
          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 font-mono text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="f.eks. 0,0045 eller 1250000"
        />
      </div>
      {parsed ? (
        <div className="rounded-xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/60 p-4 space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400">
            Resultat på standardform
          </div>
          <div className="font-mono text-2xl font-bold text-slate-900 dark:text-white">
            {parsed.sign}
            {String(parsed.mantissa).replace(".", ",")} · 10
            <sup>{parsed.exp}</sup>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            {parsed.exp === 0
              ? "Tallet er allerede mellom 1 og 10, så eksponenten er 0."
              : `Kommaet ble flyttet ${Math.abs(parsed.exp)} plasser mot ${parsed.direction}, så eksponenten blir ${parsed.exp > 0 ? `+${parsed.exp}` : parsed.exp}.`}
          </p>
        </div>
      ) : (
        <p className="text-xs text-slate-500">Skriv inn et tall ulikt 0 for å se utregningen.</p>
      )}
    </div>
  );
}

function VekstfaktorTool() {
  const [startVerdi, setStartVerdi] = useState(20000);
  const [prosent, setProsent] = useState(5);
  const [retning, setRetning] = useState<"opp" | "ned">("opp");
  const [aar, setAar] = useState(6);

  const vf = retning === "opp" ? 1 + prosent / 100 : Math.max(0.01, 1 - prosent / 100);
  const points = useMemo(() => {
    return Array.from({ length: aar + 1 }, (_, i) => ({
      year: i,
      value: startVerdi * Math.pow(vf, i),
    }));
  }, [startVerdi, vf, aar]);

  const finalVal = points[points.length - 1]?.value ?? startVerdi;
  const maxVal = Math.max(...points.map((p) => p.value), 1);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-blue-700 dark:text-sky-400 font-bold text-sm">
        <TrendingUp className="h-4 w-4" />
        <span>Vekstfaktor- & Rentesrente-lab</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
            Startverdi (K₀)
          </label>
          <input
            type="number"
            value={startVerdi}
            onChange={(e) => setStartVerdi(Math.max(1, Number(e.target.value) || 0))}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 font-mono text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
            Endring per år (%)
          </label>
          <input
            type="number"
            step="0.5"
            value={prosent}
            onChange={(e) => setProsent(Math.min(95, Math.max(0, Number(e.target.value) || 0)))}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 font-mono text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
            Retning
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => setRetning("opp")}
              className={`py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                retning === "opp"
                  ? "bg-emerald-600 text-white border-emerald-600"
                  : "bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700"
              }`}
            >
              Økning (+)
            </button>
            <button
              type="button"
              onClick={() => setRetning("ned")}
              className={`py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                retning === "ned"
                  ? "bg-rose-600 text-white border-rose-600"
                  : "bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700"
              }`}
            >
              Nedgang (-)
            </button>
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
            Antall år (n): <span className="font-mono">{aar}</span>
          </label>
          <input
            type="range"
            min={1}
            max={15}
            value={aar}
            onChange={(e) => setAar(Number(e.target.value))}
            className="w-full accent-blue-600 mt-2"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-3">
          <div className="text-[11px] font-semibold text-slate-500">Vekstfaktor (V)</div>
          <div className="font-mono text-xl font-bold text-blue-600 dark:text-sky-400">
            {vf.toFixed(3).replace(".", ",")}
          </div>
        </div>
        <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-3">
          <div className="text-[11px] font-semibold text-slate-500">Verdi etter {aar} år</div>
          <div className="font-mono text-xl font-bold text-slate-900 dark:text-white">
            {Math.round(finalVal).toLocaleString("nb-NO")} kr
          </div>
        </div>
        <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-3">
          <div className="text-[11px] font-semibold text-slate-500">Formel</div>
          <div className="font-mono text-xs font-semibold mt-1 text-slate-700 dark:text-slate-300">
            {startVerdi.toLocaleString("nb-NO")} · {vf.toFixed(2).replace(".", ",")}
            <sup>{aar}</sup>
          </div>
        </div>
      </div>

      {/* Bar chart */}
      <div className="pt-2">
        <div className="flex items-end gap-1.5 h-32 px-2">
          {points.map((pt) => {
            const pct = Math.max(8, (pt.value / maxVal) * 100);
            return (
              <div key={pt.year} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                <div
                  className={`w-full rounded-t-md transition-all ${
                    retning === "opp" ? "bg-blue-500/85 dark:bg-sky-500/80" : "bg-rose-500/80"
                  }`}
                  style={{ height: `${pct}%` }}
                  title={`År ${pt.year}: ${Math.round(pt.value).toLocaleString("nb-NO")} kr`}
                />
                <span className="text-[10px] font-mono text-slate-500">{pt.year}</span>
              </div>
            );
          })}
        </div>
        <div className="text-center text-[11px] text-slate-400 mt-1">År (0 til {aar})</div>
      </div>
    </div>
  );
}

function FunksjonsplotterTool() {
  const [a1, setA1] = useState(2);
  const [b1, setB1] = useState(1);
  const [a2, setA2] = useState(-1);
  const [b2, setB2] = useState(7);

  const intersection = useMemo(() => {
    if (a1 === a2) return null;
    const x = (b2 - b1) / (a1 - a2);
    const y = a1 * x + b1;
    return { x, y };
  }, [a1, b1, a2, b2]);

  // SVG coordinate space: x in [-2, 10], y in [-2, 14]
  const mapX = (x: number) => ((x + 2) / 12) * 360;
  const mapY = (y: number) => 220 - ((y + 2) / 16) * 220;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-blue-700 dark:text-sky-400 font-bold text-sm">
        <Calculator className="h-4 w-4" />
        <span>Lineær graftegner & Skjæringspunkt</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="rounded-xl border border-blue-200 dark:border-blue-800/70 bg-blue-50/50 dark:bg-blue-950/30 p-3 space-y-2">
          <div className="font-mono text-xs font-bold text-blue-700 dark:text-sky-400">
            f(x) = {a1}x {b1 >= 0 ? `+ ${b1}` : `- ${Math.abs(b1)}`}
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <label>
              Stigningstall a: <span className="font-mono font-bold">{a1}</span>
              <input type="range" min={-4} max={4} step={0.5} value={a1} onChange={(e) => setA1(Number(e.target.value))} className="w-full accent-blue-600" />
            </label>
            <label>
              Konstantledd b: <span className="font-mono font-bold">{b1}</span>
              <input type="range" min={-2} max={10} step={1} value={b1} onChange={(e) => setB1(Number(e.target.value))} className="w-full accent-blue-600" />
            </label>
          </div>
        </div>
        <div className="rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/50 dark:bg-emerald-950/30 p-3 space-y-2">
          <div className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
            g(x) = {a2}x {b2 >= 0 ? `+ ${b2}` : `- ${Math.abs(b2)}`}
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <label>
              Stigningstall a: <span className="font-mono font-bold">{a2}</span>
              <input type="range" min={-4} max={4} step={0.5} value={a2} onChange={(e) => setA2(Number(e.target.value))} className="w-full accent-emerald-600" />
            </label>
            <label>
              Konstantledd b: <span className="font-mono font-bold">{b2}</span>
              <input type="range" min={-2} max={10} step={1} value={b2} onChange={(e) => setB2(Number(e.target.value))} className="w-full accent-emerald-600" />
            </label>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3 overflow-x-auto">
        <svg viewBox="0 0 360 220" className="w-full max-w-lg mx-auto h-auto">
          {/* Grid */}
          {[-2, 0, 2, 4, 6, 8, 10].map((gx) => (
            <line key={`gx-${gx}`} x1={mapX(gx)} y1={0} x2={mapX(gx)} y2={220} stroke="currentColor" className={gx === 0 ? "text-slate-400 dark:text-slate-500" : "text-slate-200 dark:text-slate-800"} strokeWidth={gx === 0 ? 1.5 : 0.8} />
          ))}
          {[-2, 0, 2, 4, 6, 8, 10, 12, 14].map((gy) => (
            <line key={`gy-${gy}`} x1={0} y1={mapY(gy)} x2={360} y2={mapY(gy)} stroke="currentColor" className={gy === 0 ? "text-slate-400 dark:text-slate-500" : "text-slate-200 dark:text-slate-800"} strokeWidth={gy === 0 ? 1.5 : 0.8} />
          ))}
          {/* Line f(x) */}
          <line x1={mapX(-2)} y1={mapY(a1 * -2 + b1)} x2={mapX(10)} y2={mapY(a1 * 10 + b1)} stroke="#2563eb" strokeWidth={2.5} />
          {/* Line g(x) */}
          <line x1={mapX(-2)} y1={mapY(a2 * -2 + b2)} x2={mapX(10)} y2={mapY(a2 * 10 + b2)} stroke="#059669" strokeWidth={2.5} />
          {/* Intersection dot */}
          {intersection && intersection.x >= -2 && intersection.x <= 10 && intersection.y >= -2 && intersection.y <= 14 && (
            <circle cx={mapX(intersection.x)} cy={mapY(intersection.y)} r={5} fill="#f59e0b" stroke="#ffffff" strokeWidth={2} />
          )}
        </svg>
      </div>

      <div className="text-xs font-medium text-slate-700 dark:text-slate-300 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 rounded-xl px-3.5 py-2.5">
        {intersection ? (
          <span>
            <strong>Skjæringspunkt:</strong> ({intersection.x.toFixed(2).replace(".", ",")},{" "}
            {intersection.y.toFixed(2).replace(".", ",")}) — funnet ved å løse f(x) = g(x).
          </span>
        ) : (
          <span>Linjene har likt stigningstall og er parallelle (ingen skjæringspunkt).</span>
        )}
      </div>
    </div>
  );
}

function LaanTool() {
  const [belop, setBelop] = useState(300000);
  const [rente, setRente] = useState(5.5);
  const [aar, setAar] = useState(5);

  const summary = useMemo(() => {
    const r = rente / 100;
    // Serielån (årlige terminer for enkel 2P-Y-oversikt)
    const fastAvdrag = belop / aar;
    let rest = belop;
    let totalRenteSerie = 0;
    const serieFirst = fastAvdrag + belop * r;
    const serieLast = fastAvdrag + fastAvdrag * r;
    for (let i = 0; i < aar; i++) {
      totalRenteSerie += rest * r;
      rest -= fastAvdrag;
    }

    // Annuitetslån (årlige terminer)
    const annuitetTermin = r === 0 ? belop / aar : (belop * r) / (1 - Math.pow(1 + r, -aar));
    const totalRenteAnnuitet = annuitetTermin * aar - belop;

    return {
      serieFirst,
      serieLast,
      totalRenteSerie,
      annuitetTermin,
      totalRenteAnnuitet,
    };
  }, [belop, rente, aar]);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-blue-700 dark:text-sky-400 font-bold text-sm">
        <Landmark className="h-4 w-4" />
        <span>Serielån vs. Annuitetslån (årlige terminer)</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
            Lånebeløp (kr)
          </label>
          <input
            type="number"
            step={10000}
            value={belop}
            onChange={(e) => setBelop(Math.max(10000, Number(e.target.value) || 0))}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 font-mono text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
            Årsrente (%)
          </label>
          <input
            type="number"
            step={0.5}
            value={rente}
            onChange={(e) => setRente(Math.max(0, Math.min(25, Number(e.target.value) || 0)))}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 font-mono text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
            Nedbetalingstid: <span className="font-mono">{aar} år</span>
          </label>
          <input type="range" min={2} max={20} value={aar} onChange={(e) => setAar(Number(e.target.value))} className="w-full accent-blue-600 mt-2" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-xl border border-blue-200 dark:border-blue-800/60 bg-blue-50/60 dark:bg-blue-950/30 p-3.5 space-y-1">
          <div className="text-xs font-bold text-blue-700 dark:text-sky-400">Serielån</div>
          <div className="text-xs text-slate-600 dark:text-slate-300">
            1. år: <strong className="font-mono">{Math.round(summary.serieFirst).toLocaleString("nb-NO")} kr</strong> · Siste år:{" "}
            <strong className="font-mono">{Math.round(summary.serieLast).toLocaleString("nb-NO")} kr</strong>
          </div>
          <div className="text-sm font-bold text-slate-900 dark:text-white pt-1">
            Totale renter: <span className="font-mono">{Math.round(summary.totalRenteSerie).toLocaleString("nb-NO")} kr</span>
          </div>
        </div>
        <div className="rounded-xl border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/60 dark:bg-emerald-950/30 p-3.5 space-y-1">
          <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">Annuitetslån</div>
          <div className="text-xs text-slate-600 dark:text-slate-300">
            Hvert år (likt): <strong className="font-mono">{Math.round(summary.annuitetTermin).toLocaleString("nb-NO")} kr</strong>
          </div>
          <div className="text-sm font-bold text-slate-900 dark:text-white pt-1">
            Totale renter: <span className="font-mono">{Math.round(summary.totalRenteAnnuitet).toLocaleString("nb-NO")} kr</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function medianOf(sorted: number[]): number {
  const n = sorted.length;
  if (n === 0) return 0;
  const mid = Math.floor(n / 2);
  return n % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

function StatistikkTool() {
  const [input, setInput] = useState("2, 2, 3, 4, 5, 7, 19");

  const stats = useMemo(() => {
    const nums = input
      .split(/[\s,;]+/)
      .map((s) => Number(s.replace(",", ".")))
      .filter((n) => !Number.isNaN(n) && Number.isFinite(n));

    if (nums.length < 2) return null;
    const sorted = [...nums].sort((a, b) => a - b);
    const n = sorted.length;
    const mean = sorted.reduce((acc, v) => acc + v, 0) / n;
    const median = medianOf(sorted);

    const mid = Math.floor(n / 2);
    const lowerHalf = sorted.slice(0, mid);
    const upperHalf = n % 2 === 0 ? sorted.slice(mid) : sorted.slice(mid + 1);
    const q1 = medianOf(lowerHalf);
    const q3 = medianOf(upperHalf);

    const freq = new Map<number, number>();
    sorted.forEach((v) => freq.set(v, (freq.get(v) ?? 0) + 1));
    let maxFreq = 0;
    freq.forEach((c) => {
      if (c > maxFreq) maxFreq = c;
    });
    const modes = maxFreq > 1 ? Array.from(freq.entries()).filter(([, c]) => c === maxFreq).map(([v]) => v) : [];

    const variance = sorted.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / n;
    const stdDev = Math.sqrt(variance);

    return {
      sorted,
      min: sorted[0],
      max: sorted[n - 1],
      mean,
      median,
      q1,
      q3,
      iqr: q3 - q1,
      range: sorted[n - 1] - sorted[0],
      modes,
      stdDev,
    };
  }, [input]);

  const toPct = (v: number) => {
    if (!stats || stats.range === 0) return 50;
    return 8 + ((v - stats.min) / stats.range) * 84;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-blue-700 dark:text-sky-400 font-bold text-sm">
        <BarChart3 className="h-4 w-4" />
        <span>Statistikk- & Boksplott-kalkulator</span>
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setInput("2, 2, 3, 4, 5, 7, 19")}
          className="px-2.5 py-1 rounded-lg text-xs bg-slate-100 dark:bg-slate-800 hover:bg-blue-100 dark:hover:bg-blue-900/50 cursor-pointer"
        >
          Treningstimer (med ekstremverdi)
        </button>
        <button
          type="button"
          onClick={() => setInput("3, 4, 4, 5, 5, 5, 6, 4, 3, 5")}
          className="px-2.5 py-1 rounded-lg text-xs bg-slate-100 dark:bg-slate-800 hover:bg-blue-100 dark:hover:bg-blue-900/50 cursor-pointer"
        >
          Prøvekarakterer
        </button>
      </div>
      <div>
        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
          Skriv inn tall skilt med komma eller mellomrom:
        </label>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 font-mono text-sm"
        />
      </div>

      {stats ? (
        <div className="space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { label: "Gjennomsnitt", value: stats.mean.toFixed(2).replace(".", ",") },
              { label: "Median (Q₂)", value: stats.median.toFixed(2).replace(".", ",") },
              { label: "Typetall", value: stats.modes.length ? stats.modes.join(", ") : "Ingen" },
              { label: "Standardavvik (σ)", value: stats.stdDev.toFixed(2).replace(".", ",") },
              { label: "Variasjonsbredde", value: String(stats.range) },
              { label: "Nedre kvartil (Q₁)", value: String(stats.q1) },
              { label: "Øvre kvartil (Q₃)", value: String(stats.q3) },
              { label: "Kvartilbredde", value: String(stats.iqr) },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-2.5">
                <div className="text-[11px] text-slate-500">{item.label}</div>
                <div className="font-mono font-bold text-sm text-slate-900 dark:text-white">{item.value}</div>
              </div>
            ))}
          </div>

          {/* Boxplot SVG */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3">
            <div className="text-[11px] font-semibold text-slate-500 mb-2">Boksplott (Min – Q₁ – Median – Q₃ – Maks)</div>
            <svg viewBox="0 0 100 24" className="w-full h-16">
              <line x1={toPct(stats.min)} y1={10} x2={toPct(stats.max)} y2={10} stroke="#64748b" strokeWidth={0.8} />
              <line x1={toPct(stats.min)} y1={6} x2={toPct(stats.min)} y2={14} stroke="#0f172a" className="dark:stroke-slate-200" strokeWidth={1} />
              <line x1={toPct(stats.max)} y1={6} x2={toPct(stats.max)} y2={14} stroke="#0f172a" className="dark:stroke-slate-200" strokeWidth={1} />
              <rect
                x={toPct(stats.q1)}
                y={5}
                width={Math.max(1, toPct(stats.q3) - toPct(stats.q1))}
                height={10}
                fill="#3b82f6"
                fillOpacity={0.25}
                stroke="#2563eb"
                strokeWidth={0.9}
              />
              <line x1={toPct(stats.median)} y1={5} x2={toPct(stats.median)} y2={15} stroke="#d97706" strokeWidth={1.5} />
              <text x={toPct(stats.min)} y={21} fontSize="3.2" textAnchor="middle" fill="#64748b">{stats.min}</text>
              <text x={toPct(stats.median)} y={21} fontSize="3.2" textAnchor="middle" fill="#d97706">{stats.median}</text>
              <text x={toPct(stats.max)} y={21} fontSize="3.2" textAnchor="middle" fill="#64748b">{stats.max}</text>
            </svg>
          </div>
        </div>
      ) : (
        <p className="text-xs text-slate-500">Skriv inn minst 2 tall for å regne ut statistikk.</p>
      )}
    </div>
  );
}

function SannsynlighetTool() {
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0, 0, 0]);
  const total = counts.reduce((a, b) => a + b, 0);

  const rollMany = (times: number) => {
    setCounts((prev) => {
      const next = [...prev];
      for (let i = 0; i < times; i++) {
        const face = Math.floor(Math.random() * 6);
        next[face]++;
      }
      return next;
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-blue-700 dark:text-sky-400 font-bold text-sm">
          <Dices className="h-4 w-4" />
          <span>Terning-simulator: Store talls lov</span>
        </div>
        <div className="flex items-center gap-2">
          {[10, 100, 1000].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => rollMany(n)}
              className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors cursor-pointer"
            >
              +{n} kast
            </button>
          ))}
          <button
            type="button"
            onClick={() => setCounts([0, 0, 0, 0, 0, 0])}
            className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            title="Nullstill"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      <p className="text-xs text-slate-600 dark:text-slate-300">
        Teoretisk sannsynlighet per side er <strong>1/6 ≈ 16,7 %</strong>. Test hvordan relativ frekvens nærmer seg 16,7 % når du øker antall kast (totalt kast: <span className="font-mono font-bold">{total}</span>).
      </p>

      <div className="grid grid-cols-6 gap-2">
        {counts.map((c, idx) => {
          const pct = total > 0 ? (c / total) * 100 : 0;
          return (
            <div key={idx} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-2.5 text-center space-y-1.5">
              <div className="font-mono text-sm font-extrabold text-slate-900 dark:text-white">
                {idx + 1}
              </div>
              <div className="h-20 flex items-end justify-center">
                <div
                  className="w-full max-w-8 rounded-t-md bg-blue-500/80 transition-all"
                  style={{ height: `${Math.min(100, pct * 3)}%` }}
                />
              </div>
              <div className="font-mono text-[11px] font-bold text-blue-700 dark:text-sky-400">
                {pct.toFixed(1).replace(".", ",")}%
              </div>
              <div className="text-[10px] text-slate-400">{c} stk</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function MathInteractiveWidget({ toolId }: { toolId: InteractiveToolId }) {
  return (
    <div className="rounded-2xl border border-blue-200/80 dark:border-blue-900/60 bg-white dark:bg-[#111827] p-5 shadow-xs">
      {toolId === "standardform" && <StandardformTool />}
      {toolId === "vekstfaktor" && <VekstfaktorTool />}
      {toolId === "funksjonsplotter" && <FunksjonsplotterTool />}
      {toolId === "laan" && <LaanTool />}
      {toolId === "statistikk" && <StatistikkTool />}
      {toolId === "sannsynlighet" && <SannsynlighetTool />}
    </div>
  );
}
