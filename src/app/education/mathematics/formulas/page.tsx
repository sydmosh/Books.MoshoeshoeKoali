import { Metadata } from 'next';
import Link from 'next/link';
import { MATH_FORMULAS, GEOMETRY_SHAPES } from '@/data/mathematics/formulas';
import { ArrowLeft, Pi, Triangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Mathematics Formula & Geometry Reference | Mosh Books',
  description: 'Comprehensive formula reference library for Algebra, Geometry, Trigonometry, Calculus, and Statistics.',
};

export default function MathFormulasPage() {
  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 max-w-5xl mx-auto">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Link href="/education/mathematics">
            <Button variant="ghost" size="sm" className="rounded-xl">
              <ArrowLeft className="mr-1 h-4 w-4" /> Math Lab
            </Button>
          </Link>
          <span className="text-slate-400">/</span>
          <span className="text-sm font-bold text-blue-600 dark:text-blue-400">Formulas</span>
        </div>
        <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100 flex items-center gap-2.5">
          <Pi className="h-8 w-8 text-blue-500" /> Formulas & Geometry Reference
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Core equations and shape properties across LGCSE and A-Level Mathematics domains.
        </p>
      </div>

      {/* Geometry Shapes Grid */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Triangle className="h-5 w-5 text-indigo-500" /> Geometry & Mensuration Reference
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GEOMETRY_SHAPES.map(s => (
            <div key={s.id} className="p-4 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{s.icon}</span>
                <h3 className="font-bold text-slate-900 dark:text-slate-100">{s.name}</h3>
              </div>
              <div className="p-2.5 bg-slate-950 rounded-2xl text-emerald-400 font-mono text-xs font-bold space-y-1">
                <div>Area: {s.areaFormula}</div>
                <div>Perimeter/Vol: {s.perimeterFormula}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Formula Library */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Formula Library</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {MATH_FORMULAS.map(f => (
            <div key={f.id} className="p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400">
                  {f.domain}
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-2">{f.title}</h3>
              </div>
              <div className="p-3 bg-slate-950 rounded-2xl text-yellow-300 font-mono text-sm font-bold border border-slate-800">
                {f.symbolicEq}
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
