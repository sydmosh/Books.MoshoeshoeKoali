'use client';

import { useState } from 'react';
import Link from 'next/link';
import ProjectileSimulator from '@/components/physics/ProjectileSimulator';
import PendulumSimulator from '@/components/physics/PendulumSimulator';
import CircuitSimulator from '@/components/physics/CircuitSimulator';
import OpticsSimulator from '@/components/physics/OpticsSimulator';
import { ArrowLeft, Activity, Sliders, Zap, Eye, FlaskConical } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Maps each virtual simulation to the ECOL practical that uses it.
const ECOL_LINKS: Record<string, { slug: string; label: string }> = {
  projectile: { slug: 'projectile-motion-range', label: 'Projectile Motion Range' },
  pendulum: { slug: 'simple-pendulum-period', label: 'Simple Pendulum Period' },
  circuit: { slug: 'series-and-parallel-circuits', label: 'Series & Parallel Circuits' },
  optics: { slug: 'image-formation-by-convex-lens', label: 'Image Formation by a Convex Lens' },
};

export default function PhysicsSimulationsPage() {
  const [activeSim, setActiveSim] = useState<'projectile' | 'pendulum' | 'circuit' | 'optics'>('projectile');

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-6 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Link href="/education/physics">
              <Button variant="ghost" size="sm" className="rounded-xl">
                <ArrowLeft className="mr-1 h-4 w-4" /> Physics Lab
              </Button>
            </Link>
            <span className="text-slate-400">/</span>
            <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">Simulations</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100 flex items-center gap-2.5">
            <Activity className="h-8 w-8 text-indigo-500" /> Virtual Physics Simulations
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Interactive canvas-based physics laboratories with real-time parameter controls and exact mathematical modeling.
          </p>
        </div>
      </div>

      {/* Simulator Tab Navigation Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <SimTabButton
          id="projectile"
          label="Projectile Motion"
          icon={Sliders}
          activeSim={activeSim}
          onClick={setActiveSim}
        />
        <SimTabButton
          id="pendulum"
          label="Simple Pendulum"
          icon={Activity}
          activeSim={activeSim}
          onClick={setActiveSim}
        />
        <SimTabButton
          id="circuit"
          label="DC Circuits & Ohm's Law"
          icon={Zap}
          activeSim={activeSim}
          onClick={setActiveSim}
        />
        <SimTabButton
          id="optics"
          label="Optics & Thin Lens"
          icon={Eye}
          activeSim={activeSim}
          onClick={setActiveSim}
        />
      </div>

      {/* Selected Simulator Render */}
      <div className="pt-2 space-y-3">
        {activeSim === 'projectile' && <ProjectileSimulator />}
        {activeSim === 'pendulum' && <PendulumSimulator />}
        {activeSim === 'circuit' && <CircuitSimulator />}
        {activeSim === 'optics' && <OpticsSimulator />}

        {ECOL_LINKS[activeSim] && (
          <Link
            href={`/education/physics/experiments/${ECOL_LINKS[activeSim].slug}`}
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300"
          >
            <FlaskConical className="h-4 w-4" />
            Use in ECOL Laboratory: {ECOL_LINKS[activeSim].label}
          </Link>
        )}
      </div>
    </div>
  );
}

function SimTabButton({
  id,
  label,
  icon: Icon,
  activeSim,
  onClick,
}: {
  id: 'projectile' | 'pendulum' | 'circuit' | 'optics';
  label: string;
  icon: any;
  activeSim: string;
  onClick: (id: any) => void;
}) {
  const isActive = activeSim === id;
  return (
    <button
      onClick={() => onClick(id)}
      className={`p-3.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2.5 border ${
        isActive
          ? 'bg-indigo-600 text-white border-indigo-500 shadow-md scale-[1.02]'
          : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-indigo-500/50'
      }`}
    >
      <Icon className={`h-4 w-4 ${isActive ? 'text-white' : 'text-indigo-500'}`} />
      <span className="truncate">{label}</span>
    </button>
  );
}
