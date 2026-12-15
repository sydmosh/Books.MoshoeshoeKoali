'use client';

import { useState } from 'react';
import Link from 'next/link';
import AtomVisualizer3D from '@/components/chemistry/AtomVisualizer3D';
import { PERIODIC_ELEMENTS } from '@/data/chemistry/elements';
import { ElementData } from '@/types/chemistry';
import { ArrowLeft, Atom, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AtomExplorerPage() {
  const [selectedSymbol, setSelectedSymbol] = useState<string>('He');

  const selectedElement: ElementData =
    PERIODIC_ELEMENTS.find(e => e.symbol.toLowerCase() === selectedSymbol.toLowerCase()) || PERIODIC_ELEMENTS[1];

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-6 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Link href="/education/chemistry">
              <Button variant="ghost" size="sm" className="rounded-xl">
                <ArrowLeft className="mr-1 h-4 w-4" /> Dashboard
              </Button>
            </Link>
            <span className="text-slate-400">/</span>
            <span className="text-sm font-bold text-blue-600 dark:text-blue-400">3D Atom Visualizer</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100 flex items-center gap-2.5">
            <Atom className="h-8 w-8 text-cyan-500" /> Interactive 3D Atom Explorer
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Inspect 3D proton/neutron nuclear clusters, tilted electron orbital shells, and real-time particle dynamics for any of the 118 elements.
          </p>
        </div>

        {/* Element Selection Dropdown */}
        <div className="flex items-center gap-3 bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <label htmlFor="atom-select" className="text-xs font-bold text-slate-600 dark:text-slate-300 whitespace-nowrap">
            Select Element:
          </label>
          <select
            id="atom-select"
            value={selectedSymbol}
            onChange={(e) => setSelectedSymbol(e.target.value)}
            className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-semibold py-1.5 px-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 border-none font-mono cursor-pointer"
          >
            {PERIODIC_ELEMENTS.map(el => (
              <option key={el.atomicNumber} value={el.symbol}>
                #{el.atomicNumber} {el.name} ({el.symbol})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main 3D Visualizer Canvas */}
      <AtomVisualizer3D element={selectedElement} height="h-[520px]" />

      {/* Element Specs Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm text-xs">
        <div>
          <span className="text-slate-400 block text-[10px]">Element</span>
          <span className="text-base font-bold text-slate-900 dark:text-slate-100">{selectedElement.name} ({selectedElement.symbol})</span>
        </div>
        <div>
          <span className="text-slate-400 block text-[10px]">Protons / Electrons</span>
          <span className="text-base font-bold font-mono text-rose-600 dark:text-rose-400">{selectedElement.atomicNumber} p⁺ / {selectedElement.atomicNumber} e⁻</span>
        </div>
        <div>
          <span className="text-slate-400 block text-[10px]">Estimated Neutrons</span>
          <span className="text-base font-bold font-mono text-indigo-600 dark:text-indigo-400">
            {Math.max(0, Math.round(selectedElement.atomicMass) - selectedElement.atomicNumber)} n⁰
          </span>
        </div>
        <div>
          <span className="text-slate-400 block text-[10px]">Electron Configuration</span>
          <span className="text-base font-bold font-mono text-emerald-600 dark:text-emerald-400">{selectedElement.electronConfiguration}</span>
        </div>
      </div>
    </div>
  );
}
