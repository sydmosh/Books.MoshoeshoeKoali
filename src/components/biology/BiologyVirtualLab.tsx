'use client';

import { useState, useMemo } from 'react';
import { BiologyVirtualLabConfig } from '@/types/biology-lab';
import { getSpecimenById } from '@/data/biology/specimens';

interface Reading {
  id: number;
  values: Record<string, number>;
}

// Virtual Biology Laboratory (§14). Generates realistic, decision-driven data
// so learners explore models rather than read predetermined answers.
export default function BiologyVirtualLab({ config }: { config: BiologyVirtualLabConfig }) {
  if (config.engine === 'none') {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        This experiment is performed as a <strong>Physical Laboratory Experiment</strong>. Use the equipment list
        and procedure, then enter your real observations in the table below.
      </div>
    );
  }

  if (config.engine === 'microscopy') return <MicroscopyLab config={config} />;
  if (config.engine === 'ecology') return <EcologyLab config={config} />;

  return <SimulationLab config={config} />;
}

// ── Enzyme / Photosynthesis / Transpiration simulations ──
function SimulationLab({ config }: { config: BiologyVirtualLabConfig }) {
  const [controls, setControls] = useState<Record<string, number>>(
    Object.fromEntries(config.controls.map((c) => [c.label, c.min + (c.max - c.min) / 2]))
  );
  const [readings, setReadings] = useState<Reading[]>([]);
  const [label, setLabel] = useState('');

  function set(label: string, value: number) {
    setControls((prev) => ({ ...prev, [label]: value }));
  }

  const derived = useMemo(() => computeDerived(config.engine, controls), [config.engine, controls]);

  function collect() {
    setReadings((prev) => [...prev, { id: prev.length + 1, values: { ...controls, ...derived } }]);
  }

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="rounded-lg bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
        Virtual Experiment — adjust the controls, then collect readings.
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {config.controls.map((c) => (
          <div key={c.label}>
            <label className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
              <span>{c.label}</span>
              <span className="font-mono text-emerald-600 dark:text-emerald-400">
                {controls[c.label]} {c.unit}
              </span>
            </label>
            <input
              type="range"
              min={c.min}
              max={c.max}
              step={c.step}
              value={controls[c.label]}
              onChange={(e) => set(c.label, parseFloat(e.target.value))}
              className="mt-1 w-full accent-emerald-500"
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {Object.entries(derived).map(([k, val]) => (
          <div key={k} className="rounded-xl bg-slate-100 p-3 text-center dark:bg-slate-800">
            <div className="text-[10px] uppercase tracking-wide text-slate-500">{k}</div>
            <div className="text-lg font-bold font-mono text-slate-900 dark:text-slate-100">{val}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <input
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="Reading label (e.g. 37°C)"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
        />
        <button
          onClick={collect}
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500"
        >
          Collect Reading
        </button>
      </div>

      {readings.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="text-slate-500">
              <tr>
                <th className="p-2">#</th>
                {Object.keys(readings[0].values).map((k) => (
                  <th key={k} className="p-2">{k}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {readings.map((r) => (
                <tr key={r.id} className="border-t border-slate-200 dark:border-slate-800">
                  <td className="p-2">{r.id}</td>
                  {Object.entries(r.values).map(([k, val]) => (
                    <td key={k} className="p-2 font-mono">{val}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="text-xs text-slate-500">
        Graph: {config.graphY} (y) vs {config.graphX} (x). {config.gradientMeaning}
      </p>
    </div>
  );
}

function computeDerived(engine: string, v: Record<string, number>): Record<string, number> {
  const gauss = (x: number, mu: number, s: number) => Math.exp(-((x - mu) ** 2) / (2 * s * s));
  if (engine === 'enzyme') {
    const rate = +(v['Substrate concentration'] * gauss(v['Temperature'], 37, 15) * gauss(v['pH'], 7, 2) * 0.2).toFixed(3);
    return { 'Reaction rate': rate };
  }
  if (engine === 'photosynthesis') {
    const light = 1 - Math.exp(-v['Light intensity'] / 40);
    const co2 = 1 - Math.exp(-v['CO₂ level'] / 40);
    const temp = gauss(v['Temperature'], 30, 12);
    const starch = +(light * co2 * temp * 100).toFixed(1);
    return { 'Starch produced': starch };
  }
  if (engine === 'transpiration') {
    const rate = +(
      (0.4 + v['Wind speed'] * 0.08) *
      (0.5 + v['Temperature'] / 60) *
      (0.5 + v['Light intensity'] / 200) *
      (1 - v['Humidity'] / 140)
    ).toFixed(2);
    return { 'Transpiration rate': rate };
  }
  return {};
}

// ── Virtual microscope (§9) ──
function MicroscopyLab({ config }: { config: BiologyVirtualLabConfig }) {
  const specimens = config.specimens ?? [];
  const [selected, setSelected] = useState(specimens[0]?.id ?? '');
  const [mag, setMag] = useState(100);
  const [showLabels, setShowLabels] = useState(false);
  const specimen = getSpecimenById(selected);

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="rounded-lg bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
        Virtual Microscope — select a specimen, change magnification and focus.
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
        >
          {specimens.map((s) => (
            <option key={s.id} value={s.id}>{s.label}</option>
          ))}
        </select>
        <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
          Magnification: <span className="font-mono text-emerald-600">{mag}x</span>
          <input type="range" min={40} max={400} step={20} value={mag} onChange={(e) => setMag(parseInt(e.target.value))} className="w-40 accent-emerald-500" />
        </label>
        <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
          <input type="checkbox" checked={showLabels} onChange={(e) => setShowLabels(e.target.checked)} /> Show labels
        </label>
      </div>

      <div className="flex justify-center rounded-xl bg-black p-4">
        <svg viewBox="0 0 200 200" className="h-56 w-56">
          <circle cx="100" cy="100" r="92" fill="#0b1020" stroke="#1f2937" />
          {Array.from({ length: 6 }).map((_, i) => (
            <rect
              key={i}
              x={60 + (i % 3) * 30}
              y={60 + Math.floor(i / 3) * 30}
              width={26 * (mag / 100)}
              height={26 * (mag / 100)}
              fill="#3f9d6b"
              stroke="#1f6b46"
              strokeWidth={1.5}
              opacity={0.85}
            />
          ))}
          {showLabels &&
            Array.from({ length: 6 }).map((_, i) => (
              <text key={`l${i}`} x={60 + (i % 3) * 30} y={55 + Math.floor(i / 3) * 30} fill="#a7f3d0" fontSize={7}>
                cell
              </text>
            ))}
        </svg>
      </div>

      <div className="text-xs text-slate-500">
        <p className="font-semibold text-slate-700 dark:text-slate-200">{specimen?.name}</p>
        <p>Magnification = Image size ÷ Actual size. Record structures and draw what you observe.</p>
      </div>
    </div>
  );
}

// ── Ecology fieldwork tool (§8) ──
function EcologyLab(_props: { config: BiologyVirtualLabConfig }) {
  const sites = 16;
  // Deterministic pseudo-random organism counts per cell
  const grid = useMemo(
    () =>
      Array.from({ length: sites }, (_, i) => ({
        grass: 2 + ((i * 7) % 5),
        flower: (i * 3) % 4,
        insect: (i * 5) % 3,
      })),
    []
  );
  const [placed, setPlaced] = useState<number[]>([]);

  function toggle(i: number) {
    setPlaced((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));
  }

  const counts = placed.reduce(
    (acc, i) => {
      acc.grass += grid[i].grass;
      acc.flower += grid[i].flower;
      acc.insect += grid[i].insect;
      return acc;
    },
    { grass: 0, flower: 0, insect: 0 }
  );
  const total = placed.length || 1;
  const freq = (n: number) => Math.round((counts[n === 0 ? 'grass' : n === 1 ? 'flower' : 'insect'] > 0 ? (placed.filter((i) => (n === 0 ? grid[i].grass : n === 1 ? grid[i].flower : grid[i].insect) > 0).length / total) * 100 : 0));

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="rounded-lg bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
        Virtual Fieldwork — click squares to place quadrats, then calculate frequency &amp; abundance.
      </div>
      <div className="grid grid-cols-4 gap-2">
        {grid.map((cell, i) => (
          <button
            key={i}
            onClick={() => toggle(i)}
            className={`h-16 rounded-lg border text-[10px] font-mono ${
              placed.includes(i)
                ? 'border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                : 'border-slate-300 bg-slate-50 text-slate-500 dark:border-slate-700 dark:bg-slate-800'
            }`}
          >
            <div>G{cell.grass}</div>
            <div>F{cell.flower}</div>
            <div>I{cell.insect}</div>
          </button>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-3 text-center text-sm">
        <div className="rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
          <div className="text-[10px] uppercase text-slate-500">Grass freq %</div>
          <div className="font-bold font-mono">{freq(0)}</div>
        </div>
        <div className="rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
          <div className="text-[10px] uppercase text-slate-500">Flower freq %</div>
          <div className="font-bold font-mono">{freq(1)}</div>
        </div>
        <div className="rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
          <div className="text-[10px] uppercase text-slate-500">Insect freq %</div>
          <div className="font-bold font-mono">{freq(2)}</div>
        </div>
      </div>
      <p className="text-xs text-slate-500">
        Quadrats placed: {placed.length}. Percentage frequency = (quadrats with species ÷ total quadrats) × 100.
      </p>
    </div>
  );
}
