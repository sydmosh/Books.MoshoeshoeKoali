'use client';

import { useState } from 'react';
import { punnettSquare, transcribeDNA, getComplementaryStrand, getDNABases } from '@/lib/biology-db';
import { Dna, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function GeneticsLab() {
  const [parent1, setParent1] = useState('Aa');
  const [parent2, setParent2] = useState('Aa');
  const [dnaInput, setDnaInput] = useState('ATGCGATCATGC');
  const [activeTab, setActiveTab] = useState<'punnett' | 'dna'>('punnett');

  const crossResult = punnettSquare(parent1, parent2);
  const bases = getDNABases();

  return (
    <div className="bg-slate-900 text-slate-100 p-6 rounded-3xl border border-slate-800 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Dna className="h-5 w-5 text-emerald-400" /> Genetics & DNA Laboratory
          </h3>
          <p className="text-xs text-slate-400">Punnett squares for monohybrid crosses and DNA transcription tools.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setActiveTab('punnett')} className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${activeTab === 'punnett' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'}`}>
            Punnett Square
          </button>
          <button onClick={() => setActiveTab('dna')} className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${activeTab === 'dna' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'}`}>
            DNA Transcription
          </button>
        </div>
      </div>

      {activeTab === 'punnett' && (
        <div className="space-y-5">
          {/* Parent Inputs */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Parent 1 Genotype</label>
              <input
                value={parent1}
                onChange={e => setParent1(e.target.value.slice(0, 2))}
                maxLength={2}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl font-mono text-lg font-bold text-center text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Parent 2 Genotype</label>
              <input
                value={parent2}
                onChange={e => setParent2(e.target.value.slice(0, 2))}
                maxLength={2}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl font-mono text-lg font-bold text-center text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* Punnett Square Grid */}
          <div className="flex justify-center">
            <div className="inline-block">
              <table className="border-collapse">
                <thead>
                  <tr>
                    <th className="p-2 text-xs text-slate-500"></th>
                    {parent2.split('').map((allele, i) => (
                      <th key={i} className="p-3 text-center font-mono text-lg font-bold text-emerald-400 border border-slate-700 bg-slate-950 min-w-[60px]">
                        {allele}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {crossResult.punnettSquare.map((row, ri) => (
                    <tr key={ri}>
                      <td className="p-3 text-center font-mono text-lg font-bold text-emerald-400 border border-slate-700 bg-slate-950">
                        {parent1[ri]}
                      </td>
                      {row.map((cell, ci) => (
                        <td key={ci} className="p-3 text-center font-mono text-base font-bold text-white border border-slate-700 bg-slate-900 min-w-[60px]">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Ratios */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            {Object.entries(crossResult.ratios).map(([key, val]) => (
              <div key={key} className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
                <span className="text-[10px] text-slate-400 block">{key}</span>
                <span className="text-lg font-bold font-mono text-cyan-400">{val}/4</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'dna' && (
        <div className="space-y-5">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">DNA Template Strand (3'→5')</label>
            <input
              value={dnaInput}
              onChange={e => setDnaInput(e.target.value.toUpperCase().replace(/[^ATGC]/g, ''))}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl font-mono text-sm font-bold tracking-wider text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Enter DNA bases (A, T, G, C)"
            />
          </div>

          {/* Base Pair Legend */}
          <div className="flex gap-3 flex-wrap">
            {bases.map(b => (
              <div key={b.letter} className="flex items-center gap-1.5 text-xs">
                <div className="h-3 w-3 rounded-full" style={{ background: b.color }} />
                <span className="font-mono font-bold" style={{ color: b.color }}>{b.letter}</span>
                <span className="text-slate-500">({b.name})</span>
              </div>
            ))}
          </div>

          {/* Visual Strand */}
          <div className="space-y-3 p-4 bg-slate-950 rounded-2xl border border-slate-800">
            <div className="space-y-1">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Template DNA (3'→5')</span>
              <div className="flex gap-0.5 flex-wrap font-mono text-sm font-bold tracking-wider">
                {dnaInput.split('').map((base, i) => {
                  const b = bases.find(x => x.letter === base);
                  return <span key={i} style={{ color: b?.color || '#fff' }}>{base}</span>;
                })}
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Complementary DNA (5'→3')</span>
              <div className="flex gap-0.5 flex-wrap font-mono text-sm font-bold tracking-wider">
                {getComplementaryStrand(dnaInput).split('').map((base, i) => {
                  const b = bases.find(x => x.letter === base);
                  return <span key={i} style={{ color: b?.color || '#fff' }}>{base}</span>;
                })}
              </div>
            </div>

            <div className="flex items-center gap-2 text-slate-500 text-xs">
              <ArrowRight className="h-3 w-3" /> Transcription
            </div>

            <div className="space-y-1">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">mRNA (5'→3')</span>
              <div className="flex gap-0.5 flex-wrap font-mono text-sm font-bold tracking-wider text-rose-400">
                {transcribeDNA(dnaInput)}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
