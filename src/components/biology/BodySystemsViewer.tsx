'use client';

import { useState } from 'react';
import { getBodySystems } from '@/lib/biology-db';
import { Activity, Heart, CheckCircle2 } from 'lucide-react';

export default function BodySystemsViewer() {
  const systems = getBodySystems();
  const [selectedId, setSelectedId] = useState(systems[0].id);

  const selected = systems.find(s => s.id === selectedId) || systems[0];

  return (
    <div className="bg-slate-900 text-slate-100 p-6 rounded-3xl border border-slate-800 shadow-xl space-y-6">
      <div>
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Heart className="h-5 w-5 text-rose-400" /> Human Anatomy & Body Systems
        </h3>
        <p className="text-xs text-slate-400">Explore key human organ systems, major organs, and physiological functions.</p>
      </div>

      {/* System Selector Buttons */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {systems.map(s => (
          <button
            key={s.id}
            onClick={() => setSelectedId(s.id)}
            className={`px-3 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all border ${
              selectedId === s.id
                ? 'bg-rose-600 text-white border-rose-500 shadow-md'
                : 'bg-slate-800/60 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>

      {/* Detail View */}
      <div className="p-6 bg-slate-950 rounded-2xl border border-slate-800 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="h-4 w-4 rounded-full" style={{ background: selected.color }} />
            <h4 className="text-xl font-bold text-white">{selected.name}</h4>
          </div>
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-900 text-slate-400 border border-slate-800">
            {selected.organs.length} Major Organs
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Organs List */}
          <div className="space-y-2">
            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Major Organs</h5>
            <div className="flex flex-wrap gap-2">
              {selected.organs.map(o => (
                <span key={o} className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-rose-300">
                  {o}
                </span>
              ))}
            </div>
          </div>

          {/* Functions List */}
          <div className="space-y-2">
            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Physiological Functions</h5>
            <div className="space-y-1.5">
              {selected.functions.map((f, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
