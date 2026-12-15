'use client';

import { useState, useMemo } from 'react';
import { MapPin, Grid3x3, ClipboardCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

type SamplingMethod = 'Quadrat' | 'Belt transect';

interface QuadratCell {
  grass: number;
  flower: number;
  insect: number;
}

const SITES = 16;
const SPECIES: (keyof QuadratCell)[] = ['grass', 'flower', 'insect'];
const SPECIES_LABEL: Record<keyof QuadratCell, string> = {
  grass: 'Grass',
  flower: 'Flower',
  insect: 'Insect',
};

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/30 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100';

export default function BiologyFieldwork() {
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [topic, setTopic] = useState('');
  const [method, setMethod] = useState<SamplingMethod>('Quadrat');
  const [samples, setSamples] = useState(5);

  // Deterministic pseudo-random organism counts per cell.
  const grid = useMemo<QuadratCell[]>(
    () =>
      Array.from({ length: SITES }, (_, i) => ({
        grass: 2 + ((i * 7) % 5),
        flower: (i * 3) % 4,
        insect: (i * 5) % 3,
      })),
    []
  );

  const [placed, setPlaced] = useState<number[]>([]);

  function toggle(i: number) {
    setPlaced((prev) => {
      if (prev.includes(i)) return prev.filter((x) => x !== i);
      if (prev.length >= Math.max(1, samples)) return prev;
      return [...prev, i];
    });
  }

  const counts = placed.reduce<QuadratCell>(
    (acc, i) => {
      acc.grass += grid[i].grass;
      acc.flower += grid[i].flower;
      acc.insect += grid[i].insect;
      return acc;
    },
    { grass: 0, flower: 0, insect: 0 }
  );

  const total = placed.length || 1;
  const totalOrganisms = counts.grass + counts.flower + counts.insect;

  const results = SPECIES.map((sp) => {
    const present = placed.filter((i) => grid[i][sp] > 0).length;
    const frequency = Math.round((present / total) * 100);
    const abundance =
      totalOrganisms > 0 ? +(counts[sp] / totalOrganisms) * 100 : 0;
    return { species: sp, frequency, abundance, present, sum: counts[sp] };
  });

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
          <MapPin className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Fieldwork Module</h2>
          <p className="text-xs text-slate-500">
            Plan a sampling activity then record your quadrat data (spec §15).
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Teacher-defined activity form */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
            <ClipboardCheck className="h-4 w-4 text-emerald-600" />
            Activity Plan
          </div>
          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Location
              </label>
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. School field"
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Date
              </label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Topic
              </label>
              <input
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. Distribution of plants"
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Sampling method
              </label>
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value as SamplingMethod)}
                className={inputClass}
              >
                <option value="Quadrat">Quadrat</option>
                <option value="Belt transect">Belt transect</option>
              </select>
            </div>
            <div>
              <label className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                <span>Number of samples</span>
                <span className="font-mono text-emerald-600">{samples}</span>
              </label>
              <input
                type="range"
                min={1}
                max={SITES}
                step={1}
                value={samples}
                onChange={(e) => setSamples(parseInt(e.target.value))}
                className="w-full accent-emerald-500"
              />
            </div>
          </div>
          <div className="mt-3 rounded-lg bg-emerald-500/10 px-3 py-2 text-xs text-emerald-700 dark:text-emerald-300">
            {location || 'Unnamed site'} · {method} · {samples} sample{samples === 1 ? '' : 's'}
            {date && ` · ${date}`}
          </div>
        </div>

        {/* Learner recording area */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
            <Grid3x3 className="h-4 w-4 text-emerald-600" />
            Quadrat Recording ({placed.length}/{samples})
          </div>
          <div className="grid grid-cols-4 gap-2">
            {grid.map((cell, i) => {
              const active = placed.includes(i);
              return (
                <button
                  key={i}
                  onClick={() => toggle(i)}
                  className={`h-16 rounded-lg border text-[10px] font-mono transition-colors ${
                    active
                      ? 'border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                      : 'border-slate-300 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-800'
                  }`}
                  title={`Grass ${cell.grass} · Flower ${cell.flower} · Insect ${cell.insect}`}
                >
                  <div>G{cell.grass}</div>
                  <div>F{cell.flower}</div>
                  <div>I{cell.insect}</div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 space-y-2">
            {results.map((r) => (
              <div
                key={r.species}
                className="rounded-xl bg-white p-3 dark:bg-slate-800"
              >
                <div className="flex items-center justify-between text-sm font-semibold text-slate-800 dark:text-slate-100">
                  <span>{SPECIES_LABEL[r.species]}</span>
                  <span className="font-mono text-emerald-600">
                    {r.frequency}% freq · {r.abundance.toFixed(1)}% abund
                  </span>
                </div>
                <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                  <div className="h-full bg-emerald-500" style={{ width: `${r.frequency}%` }} />
                </div>
                <p className="mt-1 text-[11px] text-slate-500">
                  In {r.present} of {placed.length || 0} quadrats · total count {r.sum}
                </p>
              </div>
            ))}
          </div>

          {placed.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              className="mt-3 border-emerald-500 text-emerald-700 hover:bg-emerald-500/10 dark:text-emerald-300"
              onClick={() => setPlaced([])}
            >
              Reset quadrats
            </Button>
          )}
          <p className="mt-2 text-xs text-slate-500">
            Percentage frequency = (quadrats with species ÷ total quadrats) × 100. Abundance = share of total
            organisms recorded.
          </p>
        </div>
      </div>
    </div>
  );
}
