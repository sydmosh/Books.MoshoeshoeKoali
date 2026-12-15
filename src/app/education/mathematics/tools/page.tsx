'use client';

import { useState } from 'react';
import Link from 'next/link';
import QuadraticSolver from '@/components/mathematics/QuadraticSolver';
import TrigVisualizer from '@/components/mathematics/TrigVisualizer';
import StatisticsCalculator from '@/components/mathematics/StatisticsCalculator';
import { ArrowLeft, Calculator, Compass, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function MathToolsPage() {
  const [activeTab, setActiveTab] = useState<'quadratic' | 'trig' | 'statistics'>('quadratic');

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-6 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Link href="/education/mathematics">
              <Button variant="ghost" size="sm" className="rounded-xl">
                <ArrowLeft className="mr-1 h-4 w-4" /> Math Lab
              </Button>
            </Link>
            <span className="text-slate-400">/</span>
            <span className="text-sm font-bold text-blue-600 dark:text-blue-400">Tools</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100 flex items-center gap-2.5">
            <Calculator className="h-8 w-8 text-blue-500" /> Interactive Mathematics Solvers
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Interactive visual calculators for quadratic equations, trigonometric unit circles, and descriptive statistics.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          onClick={() => setActiveTab('quadratic')}
          className={`p-3.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2.5 border ${
            activeTab === 'quadratic'
              ? 'bg-blue-600 text-white border-blue-500 shadow-md'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800'
          }`}
        >
          <Calculator className="h-4 w-4 text-blue-400" /> Quadratic Solver
        </button>

        <button
          onClick={() => setActiveTab('trig')}
          className={`p-3.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2.5 border ${
            activeTab === 'trig'
              ? 'bg-indigo-600 text-white border-indigo-500 shadow-md'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800'
          }`}
        >
          <Compass className="h-4 w-4 text-indigo-400" /> Trig Unit Circle
        </button>

        <button
          onClick={() => setActiveTab('statistics')}
          className={`p-3.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2.5 border ${
            activeTab === 'statistics'
              ? 'bg-emerald-600 text-white border-emerald-500 shadow-md'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800'
          }`}
        >
          <BarChart3 className="h-4 w-4 text-emerald-400" /> Statistics Engine
        </button>
      </div>

      <div className="pt-2">
        {activeTab === 'quadratic' && <QuadraticSolver />}
        {activeTab === 'trig' && <TrigVisualizer />}
        {activeTab === 'statistics' && <StatisticsCalculator />}
      </div>
    </div>
  );
}
