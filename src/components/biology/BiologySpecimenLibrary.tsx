'use client';

import { useState, useMemo } from 'react';
import { Search, Bug, Leaf } from 'lucide-react';
import { getBiologySpecimens } from '@/lib/biology-db';
import { BiologySpecimen } from '@/types/biology-lab';
import { Button } from '@/components/ui/button';

const GROUP_STYLES: Record<BiologySpecimen['biologicalGroup'], string> = {
  Plant: 'bg-emerald-500/10 text-emerald-700 border-emerald-500 dark:text-emerald-300',
  Animal: 'bg-amber-500/10 text-amber-700 border-amber-500 dark:text-amber-300',
  Microorganism: 'bg-rose-500/10 text-rose-700 border-rose-500 dark:text-rose-300',
  Tissue: 'bg-sky-500/10 text-sky-700 border-sky-500 dark:text-sky-300',
  'Prepared slide': 'bg-violet-500/10 text-violet-700 border-violet-500 dark:text-violet-300',
  Invertebrate: 'bg-orange-500/10 text-orange-700 border-orange-500 dark:text-orange-300',
  Vertebrate: 'bg-teal-500/10 text-teal-700 border-teal-500 dark:text-teal-300',
};

export default function BiologySpecimenLibrary() {
  const specimens = useMemo(() => getBiologySpecimens(), []);
  const [selectedId, setSelectedId] = useState<string>(specimens[0]?.id ?? '');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return specimens;
    return specimens.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        (s.scientificName?.toLowerCase().includes(q) ?? false) ||
        s.classification.toLowerCase().includes(q) ||
        s.biologicalGroup.toLowerCase().includes(q) ||
        s.syllabusTopic.toLowerCase().includes(q)
    );
  }, [specimens, query]);

  const selected: BiologySpecimen | undefined =
    specimens.find((s) => s.id === selectedId) ?? specimens[0];

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
          <Bug className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Specimen Library</h2>
          <p className="text-xs text-slate-500">
            Browse ECOL practical specimens by name, group or syllabus topic.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[260px_1fr]">
        {/* Left list */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search specimens…"
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/30 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>
          <div className="max-h-[420px] space-y-1 overflow-y-auto pr-1">
            {filtered.map((s) => {
              const active = s.id === selected?.id;
              return (
                <button
                  key={s.id}
                  onClick={() => setSelectedId(s.id)}
                  className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                    active
                      ? 'bg-emerald-500/15 font-semibold text-emerald-700 dark:text-emerald-300'
                      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {s.biologicalGroup === 'Plant' ? (
                    <Leaf className="h-4 w-4 shrink-0 opacity-70" />
                  ) : (
                    <Bug className="h-4 w-4 shrink-0 opacity-70" />
                  )}
                  <span className="truncate">{s.name}</span>
                </button>
              );
            })}
            {filtered.length === 0 && (
              <p className="px-3 py-4 text-center text-sm text-slate-400">No specimens match.</p>
            )}
          </div>
        </div>

        {/* Main panel */}
        {selected ? (
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">{selected.name}</h3>
                {selected.scientificName && (
                  <p className="italic text-sm text-emerald-700 dark:text-emerald-300">
                    {selected.scientificName}
                  </p>
                )}
              </div>
              <span
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${GROUP_STYLES[selected.biologicalGroup]}`}
              >
                {selected.biologicalGroup}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Field label="Classification" value={selected.classification} />
              {selected.habitat && <Field label="Habitat" value={selected.habitat} />}
              <Field label="Syllabus Topic" value={selected.syllabusTopic} />
              <Field label="Image Hint" value={selected.imageHint} />
            </div>

            <ListBlock title="Key Features" items={selected.keyFeatures} />
            <ListBlock title="Adaptations" items={selected.adaptations} />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-emerald-500/10 p-3">
                <div className="text-[11px] font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                  Function
                </div>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">{selected.function}</p>
              </div>
              <div className="rounded-xl bg-rose-500/10 p-3">
                <div className="text-[11px] font-semibold uppercase tracking-wide text-rose-700 dark:text-rose-300">
                  Safety
                </div>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">{selected.safety}</p>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              className="border-emerald-500 text-emerald-700 hover:bg-emerald-500/10 dark:text-emerald-300"
              onClick={() => setSelectedId(specimens[0]?.id ?? '')}
            >
              Reset selection
            </Button>
          </div>
        ) : (
          <div className="flex items-center justify-center rounded-2xl border border-dashed border-slate-300 p-10 text-sm text-slate-400 dark:border-slate-700">
            Select a specimen to view details.
          </div>
        )}
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white p-3 dark:bg-slate-800">
      <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{label}</div>
      <div className="mt-0.5 text-sm font-medium text-slate-800 dark:text-slate-100">{value}</div>
    </div>
  );
}

function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-xl bg-white p-3 dark:bg-slate-800">
      <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">{title}</div>
      <ul className="space-y-1.5">
        {items.map((it, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}
