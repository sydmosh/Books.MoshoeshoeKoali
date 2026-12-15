'use client';

import { useState } from 'react';
import { getBiologyEquipment } from '@/lib/biology-db';
import { BiologyEquipmentItem } from '@/types/biology-lab';
import { Wrench, ShieldAlert, Info } from 'lucide-react';

export default function BiologyEquipmentLibrary() {
  const equipment = getBiologyEquipment();
  const [selected, setSelected] = useState<BiologyEquipmentItem | null>(
    equipment[0] ?? null
  );

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <div className="space-y-2">
          {equipment.map((e) => (
            <button
              key={e.id}
              onClick={() => setSelected(e)}
              className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left text-sm transition-all ${
                selected?.id === e.id
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30'
                  : 'border-slate-200 hover:border-emerald-400 dark:border-slate-700'
              }`}
            >
              <Wrench className="h-4 w-4 text-emerald-500" />
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {e.name}
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="lg:col-span-2">
        {selected ? (
          <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-emerald-600/10 p-3 text-emerald-600 dark:text-emerald-400">
                <Wrench className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {selected.name}
                </h3>
                <p className="text-xs text-slate-500">Category: {selected.category}</p>
              </div>
            </div>
            <p className="flex gap-2 text-sm text-slate-700 dark:text-slate-300">
              <Info className="h-4 w-4 shrink-0 text-slate-400" />
              {selected.function}
            </p>
            <div className="rounded-xl bg-slate-100 p-3 text-sm dark:bg-slate-800">
              <div className="font-semibold text-slate-800 dark:text-slate-200">
                Function
              </div>
              <p className="text-slate-600 dark:text-slate-300">{selected.function}</p>
            </div>
            <div className="rounded-xl bg-slate-100 p-3 text-sm dark:bg-slate-800">
              <div className="font-semibold text-slate-800 dark:text-slate-200">
                Correct use
              </div>
              <p className="text-slate-600 dark:text-slate-300">{selected.correctUse}</p>
            </div>
            <div className="flex gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
              <ShieldAlert className="h-4 w-4 shrink-0" />
              <span>
                <span className="font-semibold">Safety:</span> {selected.safety}
              </span>
            </div>
          </div>
        ) : (
          <div className="flex h-full items-center justify-center rounded-3xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-400 dark:border-slate-700">
            Select an item to view its details, function and safety information.
          </div>
        )}
      </div>
    </div>
  );
}
