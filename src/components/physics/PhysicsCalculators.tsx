'use client';

import { useState } from 'react';
import { PHYSICS_FORMULAS } from '@/data/physics/constants';
import { PhysicsFormula } from '@/types/physics';
import { Calculator, Check, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PhysicsCalculators() {
  const [selectedFormulaId, setSelectedFormulaId] = useState<string>('kinematics-1');
  const [inputs, setInputs] = useState<Record<string, number>>({ u: 0, a: 9.81, t: 5 });

  const formula = PHYSICS_FORMULAS.find(f => f.id === selectedFormulaId) || PHYSICS_FORMULAS[0];

  const handleFormulaChange = (id: string) => {
    setSelectedFormulaId(id);
    const newF = PHYSICS_FORMULAS.find(f => f.id === id);
    if (newF) {
      const initialVals: Record<string, number> = {};
      newF.variables.forEach(v => {
        initialVals[v.symbol] = v.defaultValue ?? 1;
      });
      setInputs(initialVals);
    }
  };

  const computeResult = (): { resultVal: number; unit: string; formulaStr: string } => {
    switch (formula.id) {
      case 'kinematics-1': {
        const u = inputs.u ?? 0;
        const a = inputs.a ?? 0;
        const t = inputs.t ?? 0;
        return { resultVal: u + a * t, unit: 'm/s', formulaStr: `v = ${u} + (${a} × ${t})` };
      }
      case 'kinematics-2': {
        const u = inputs.u ?? 0;
        const a = inputs.a ?? 0;
        const t = inputs.t ?? 0;
        return { resultVal: u * t + 0.5 * a * t * t, unit: 'm', formulaStr: `s = (${u} × ${t}) + 0.5 × ${a} × ${t}²` };
      }
      case 'newton-2': {
        const m = inputs.m ?? 0;
        const a = inputs.a ?? 0;
        return { resultVal: m * a, unit: 'N', formulaStr: `F = ${m} kg × ${a} m/s²` };
      }
      case 'gravitation': {
        const G = 6.6743e-11;
        const m1 = inputs.m1 ?? 1;
        const m2 = inputs.m2 ?? 1;
        const r = inputs.r ?? 1;
        const F = (G * m1 * m2) / (r * r);
        return { resultVal: F, unit: 'N', formulaStr: `F = G × (${m1} × ${m2}) / (${r})²` };
      }
      case 'ohms-law': {
        const I = inputs.I ?? 0;
        const R = inputs.R ?? 0;
        return { resultVal: I * R, unit: 'V', formulaStr: `V = ${I} A × ${R} Ω` };
      }
      case 'electric-power': {
        const V = inputs.V ?? 0;
        const I = inputs.I ?? 0;
        return { resultVal: V * I, unit: 'W', formulaStr: `P = ${V} V × ${I} A` };
      }
      case 'wave-speed': {
        const f = inputs.f ?? 0;
        const lambda = inputs.λ ?? 0;
        return { resultVal: f * lambda, unit: 'm/s', formulaStr: `v = ${f} Hz × ${lambda} m` };
      }
      case 'mass-energy': {
        const m = inputs.m ?? 0;
        const c = 299792458;
        return { resultVal: m * c * c, unit: 'J', formulaStr: `E = ${m} kg × (299,792,458 m/s)²` };
      }
      default:
        return { resultVal: 0, unit: '', formulaStr: '' };
    }
  };

  const calculated = computeResult();

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-2xl bg-indigo-600 flex items-center justify-center text-white">
          <Calculator className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Physics Formula Solvers</h2>
          <p className="text-xs text-slate-500">Select any fundamental equation for instant step-by-step calculations.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Formula Selection Sidebar */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider pl-2 block">
            Formula Library
          </span>
          <div className="space-y-1">
            {PHYSICS_FORMULAS.map(f => {
              const isSelected = f.id === selectedFormulaId;
              return (
                <button
                  key={f.id}
                  onClick={() => handleFormulaChange(f.id)}
                  className={`w-full text-left p-3 rounded-2xl text-xs transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-blue-600 text-white font-bold shadow-md'
                      : 'bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <div>
                    <span className="block">{f.title}</span>
                    <span className="font-mono text-[10px] opacity-80">{f.symbolicEq}</span>
                  </div>
                  {isSelected && <Check className="h-4 w-4 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Solver Card */}
        <div className="md:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4 space-y-1">
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 font-mono uppercase">{formula.domain}</span>
            <h3 className="text-xl font-black text-slate-900 dark:text-slate-100">{formula.title}</h3>
            <p className="text-xs text-slate-500 leading-relaxed">{formula.description}</p>
            <div className="p-3 rounded-2xl bg-slate-950 text-emerald-400 font-mono text-base font-bold mt-2">
              {formula.symbolicEq}
            </div>
          </div>

          {/* Dynamic Variable Inputs */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Input Parameters</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {formula.variables.map(v => (
                <div key={v.symbol} className="space-y-1 text-xs">
                  <label className="flex justify-between text-slate-600 dark:text-slate-300 font-medium">
                    <span>{v.name} ({v.symbol})</span>
                    <span className="text-slate-400 font-mono">[{v.unit}]</span>
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={inputs[v.symbol] ?? ''}
                    onChange={(e) => setInputs({ ...inputs, [v.symbol]: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Result Output Card */}
          <div className="p-5 bg-gradient-to-br from-blue-900 to-indigo-900 rounded-2xl text-white space-y-2 shadow-lg">
            <span className="text-xs font-bold text-blue-200 uppercase tracking-wider block">Calculated Result</span>
            <div className="text-2xl sm:text-3xl font-black font-mono tracking-tight text-yellow-300">
              {calculated.resultVal.toExponential(4).includes('e') && Math.abs(calculated.resultVal) > 1e6
                ? calculated.resultVal.toExponential(4)
                : calculated.resultVal.toLocaleString()}{' '}
              <span className="text-lg font-bold text-white">{calculated.unit}</span>
            </div>
            <p className="text-xs font-mono text-blue-200/80 pt-1">
              Substitution: {calculated.formulaStr}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
