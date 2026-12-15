import { Metadata } from 'next';
import Link from 'next/link';
import { PHYSICAL_CONSTANTS } from '@/data/physics/constants';
import { ArrowLeft, Compass, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Physical Constants & SI Reference | Mosh Books Physics',
  description: 'Verified values for fundamental physical constants: speed of light, gravity, Planck constant, elementary charge, Avogadro, and Boltzmann.',
};

export default function PhysicsConstantsPage() {
  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Link href="/education/physics">
              <Button variant="ghost" size="sm" className="rounded-xl">
                <ArrowLeft className="mr-1 h-4 w-4" /> Physics Lab
              </Button>
            </Link>
            <span className="text-slate-400">/</span>
            <span className="text-sm font-bold text-purple-600 dark:text-purple-400">Constants</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100 flex items-center gap-2.5">
            <Compass className="h-8 w-8 text-purple-500" /> Fundamental Physical Constants
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            CODATA internationally recommended values for universal, electromagnetic, and physico-chemical constants.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {PHYSICAL_CONSTANTS.map(c => (
          <div key={c.id} className="p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400">
                  {c.category}
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-2">{c.name}</h3>
              </div>
              <div className="h-10 w-10 rounded-2xl bg-slate-950 text-yellow-400 font-mono text-lg font-bold flex items-center justify-center border border-slate-800 shadow-inner">
                {c.symbol}
              </div>
            </div>

            <div className="p-3 bg-slate-950 rounded-2xl text-emerald-400 font-mono text-sm font-bold border border-slate-800 flex justify-between items-center">
              <span>{c.value.toExponential().includes('e') ? c.value.toExponential(6) : c.value.toLocaleString()}</span>
              <span className="text-xs text-slate-400 font-normal">{c.unit}</span>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              {c.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
