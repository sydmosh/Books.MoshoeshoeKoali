'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Atom,
  Zap,
  Flame,
  ShieldAlert,
  BookOpen,
  FlaskConical,
  Sparkles,
  ArrowLeft,
  Share2,
  Check,
  Layers,
  ChevronRight
} from 'lucide-react';
import { ElementData } from '@/types/chemistry';
import { ELEMENT_CATEGORIES, PERIODIC_ELEMENTS } from '@/data/chemistry/elements';
import { Button } from '@/components/ui/button';
import AtomVisualizer3D from '@/components/chemistry/AtomVisualizer3D';

interface ElementExplorerProps {
  element: ElementData;
}

export default function ElementExplorer({ element }: ElementExplorerProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'atomic' | 'properties' | 'uses' | 'safety'>('overview');
  const [copied, setCopied] = useState(false);

  const catInfo = ELEMENT_CATEGORIES[element.category];

  // Previous and next elements for navigation
  const prevElement = PERIODIC_ELEMENTS.find(e => e.atomicNumber === element.atomicNumber - 1);
  const nextElement = PERIODIC_ELEMENTS.find(e => e.atomicNumber === element.atomicNumber + 1);

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      {/* Top Header Navigation */}
      <div className="flex items-center justify-between">
        <Link href="/education/chemistry/periodic-table">
          <Button variant="ghost" size="sm" className="rounded-xl">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Periodic Table
          </Button>
        </Link>
        <div className="flex items-center gap-2">
          {prevElement && (
            <Link href={`/education/chemistry/elements/${prevElement.symbol}`}>
              <Button variant="outline" size="sm" className="rounded-xl text-xs">
                ← #{prevElement.atomicNumber} {prevElement.symbol}
              </Button>
            </Link>
          )}
          {nextElement && (
            <Link href={`/education/chemistry/elements/${nextElement.symbol}`}>
              <Button variant="outline" size="sm" className="rounded-xl text-xs">
                #{nextElement.atomicNumber} {nextElement.symbol} →
              </Button>
            </Link>
          )}
          <Button variant="outline" size="icon" onClick={handleShare} className="rounded-xl" title="Share link">
            {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Share2 className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Hero Element Overview Banner */}
      <div className={`p-8 rounded-3xl border shadow-xl backdrop-blur-xl relative overflow-hidden ${catInfo.color}`}>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="h-28 w-28 rounded-2xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-md border border-white/60 dark:border-slate-700/60 shadow-lg flex flex-col items-center justify-center font-mono shrink-0">
              <span className="text-xs font-semibold self-start pl-3 opacity-80">{element.atomicNumber}</span>
              <span className="text-4xl font-black tracking-tight">{element.symbol}</span>
              <span className="text-xs opacity-90">{element.atomicMass}</span>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-3">
                <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-slate-100">{element.name}</h1>
                <span className="px-3 py-1 text-xs font-bold rounded-full bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border border-white/40 shadow-sm">
                  {catInfo.name}
                </span>
              </div>
              <p className="text-sm font-mono text-slate-700 dark:text-slate-300">
                Period {element.period} • Group {element.group ?? 'N/A'} • {element.block.toUpperCase()}-Block
              </p>
              <p className="text-xs sm:text-sm max-w-2xl text-slate-700 dark:text-slate-300 pt-1 leading-relaxed">
                {element.description}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 w-full md:w-auto shrink-0 bg-white/40 dark:bg-slate-900/40 p-4 rounded-2xl border border-white/40 dark:border-slate-800/40 text-xs">
            <div>
              <span className="text-slate-500 dark:text-slate-400 text-[10px] block">State @ 20°C</span>
              <span className="font-bold capitalize text-slate-900 dark:text-slate-100">{element.stateAtRoomTemp}</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 text-[10px] block">Discovery</span>
              <span className="font-bold text-slate-900 dark:text-slate-100">{element.discoveryYear}</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 text-[10px] block">Electron Config</span>
              <span className="font-mono font-bold text-slate-900 dark:text-slate-100">{element.electronConfiguration}</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 text-[10px] block">Valence Electrons</span>
              <span className="font-bold text-slate-900 dark:text-slate-100">{element.valenceElectrons}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 gap-2 overflow-x-auto">
        <TabButton id="overview" label="Overview" icon={BookOpen} activeTab={activeTab} onClick={setActiveTab} />
        <TabButton id="atomic" label="Atomic Structure & Shells" icon={Atom} activeTab={activeTab} onClick={setActiveTab} />
        <TabButton id="properties" label="Physical & Chemical" icon={Zap} activeTab={activeTab} onClick={setActiveTab} />
        <TabButton id="uses" label="Common Uses & Compounds" icon={FlaskConical} activeTab={activeTab} onClick={setActiveTab} />
        <TabButton id="safety" label="Safety & Educational Notes" icon={ShieldAlert} activeTab={activeTab} onClick={setActiveTab} />
      </div>

      {/* Tab Content */}
      <div className="pt-2">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* 3D Atom Interactive Visualizer Card */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Atom className="h-5 w-5 text-cyan-500" /> Interactive 3D Atom Model
                </h3>
                <span className="text-xs text-slate-500 font-mono">
                  Drag to rotate in 3D • Scroll to zoom • Toggle 2D/3D mode
                </span>
              </div>
              <AtomVisualizer3D element={element} height="h-96" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-blue-500" /> Summary & History
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {element.description}
                </p>
                <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-2 text-xs">
                  <div className="flex justify-between py-1">
                    <span className="text-slate-500">Discovered By</span>
                    <span className="font-medium text-slate-900 dark:text-slate-100">{element.discoveredBy}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-500">Discovery Year</span>
                    <span className="font-medium text-slate-900 dark:text-slate-100">{element.discoveryYear}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-500">Natural Abundance</span>
                    <span className="font-medium text-slate-900 dark:text-slate-100">{element.abundance}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Layers className="h-5 w-5 text-indigo-500" /> Key Identifiers
                </h3>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Atomic Number</span>
                    <span className="text-xl font-bold font-mono text-slate-900 dark:text-slate-100">{element.atomicNumber}</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Atomic Mass</span>
                    <span className="text-xl font-bold font-mono text-slate-900 dark:text-slate-100">{element.atomicMass} u</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Oxidation States</span>
                    <span className="text-sm font-semibold font-mono text-slate-900 dark:text-slate-100">{element.oxidationStates.join(', ')}</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Electronegativity</span>
                    <span className="text-sm font-semibold font-mono text-slate-900 dark:text-slate-100">{element.electronegativity ?? 'N/A'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'atomic' && (
          <div className="space-y-6">
            <AtomVisualizer3D element={element} height="h-[450px]" />

            {/* Subshell & Orbital Config */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Zap className="h-5 w-5 text-amber-500" /> Electron Configuration
              </h3>
              <div className="p-4 rounded-2xl bg-slate-950 text-emerald-400 font-mono text-lg font-bold shadow-inner">
                {element.electronConfiguration}
              </div>

              <div className="space-y-2 text-xs pt-2">
                <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500">Valence Electrons</span>
                  <span className="font-bold text-slate-900 dark:text-slate-100">{element.valenceElectrons}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500">Block</span>
                  <span className="font-bold text-slate-900 dark:text-slate-100 font-mono">{element.block.toUpperCase()}-block</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500">Period</span>
                  <span className="font-bold text-slate-900 dark:text-slate-100">{element.period}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'properties' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Flame className="h-5 w-5 text-rose-500" /> Physical & Chemical Properties
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1">
                <span className="text-slate-400 text-[10px] block">Melting Point</span>
                <span className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {element.meltingPoint ? `${element.meltingPoint} K` : 'Unknown'}
                </span>
                {element.meltingPoint && (
                  <span className="text-slate-500 block text-[10px]">
                    ({(element.meltingPoint - 273.15).toFixed(1)} °C)
                  </span>
                )}
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1">
                <span className="text-slate-400 text-[10px] block">Boiling Point</span>
                <span className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {element.boilingPoint ? `${element.boilingPoint} K` : 'Unknown'}
                </span>
                {element.boilingPoint && (
                  <span className="text-slate-500 block text-[10px]">
                    ({(element.boilingPoint - 273.15).toFixed(1)} °C)
                  </span>
                )}
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1">
                <span className="text-slate-400 text-[10px] block">Density</span>
                <span className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {element.density ? `${element.density} g/cm³` : 'Unknown'}
                </span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'uses' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Practical Uses */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-emerald-500" /> Commercial & Industrial Applications
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
                {element.uses && element.uses.length > 0 ? (
                  element.uses.map((use, i) => (
                    <li key={i} className="flex items-start gap-2 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                      <ChevronRight className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
                      <span>{use}</span>
                    </li>
                  ))
                ) : (
                  <p className="text-slate-400">Scientific applications currently under study.</p>
                )}
              </ul>
            </div>

            {/* Common Compounds */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <FlaskConical className="h-5 w-5 text-purple-500" /> Common Compounds
              </h3>
              {element.compounds && element.compounds.length > 0 ? (
                <div className="space-y-3 text-xs">
                  {element.compounds.map((cmp, i) => (
                    <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex justify-between items-start">
                      <div>
                        <span className="font-mono font-bold text-sm text-blue-600 dark:text-blue-400">{cmp.formula}</span>
                        <h4 className="font-semibold text-slate-900 dark:text-slate-100">{cmp.name}</h4>
                        <p className="text-[11px] text-slate-500">{cmp.uses}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400">No common commercial compounds listed.</p>
              )}
            </div>
          </div>
        )}

        {activeTab === 'safety' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-rose-500" /> Health & Safety Hazards
              </h3>
              {element.hazards && element.hazards.length > 0 ? (
                <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                  {element.hazards.map((hz, i) => (
                    <li key={i} className="flex items-center gap-2 bg-rose-500/10 text-rose-700 dark:text-rose-300 p-3 rounded-xl border border-rose-500/20">
                      <ShieldAlert className="h-4 w-4 shrink-0" />
                      <span>{hz}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                  Generally considered inert or non-toxic under normal handling.
                </p>
              )}
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-blue-500" /> Educational Study Notes
              </h3>
              {element.educationalNotes && element.educationalNotes.length > 0 ? (
                <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                  {element.educationalNotes.map((note, i) => (
                    <li key={i} className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                      {note}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-400">Standard educational notes apply.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function TabButton({
  id,
  label,
  icon: Icon,
  activeTab,
  onClick,
}: {
  id: 'overview' | 'atomic' | 'properties' | 'uses' | 'safety';
  label: string;
  icon: any;
  activeTab: string;
  onClick: (id: any) => void;
}) {
  const isActive = activeTab === id;
  return (
    <button
      onClick={() => onClick(id)}
      className={`flex items-center gap-2 px-4 py-3 text-xs font-semibold rounded-t-2xl transition-all border-b-2 whitespace-nowrap ${
        isActive
          ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-950/30'
          : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
      }`}
    >
      <Icon className="h-4 w-4" />
      <span>{label}</span>
    </button>
  );
}
