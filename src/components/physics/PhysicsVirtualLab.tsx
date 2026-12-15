'use client';

import { useState, ComponentType } from 'react';
import { VirtualLabConfig } from '@/types/physics-lab';
import { calculateProjectile } from '@/lib/physics-db';
import { calculatePendulumPeriod } from '@/lib/physics-db';
import { calculateCircuit } from '@/lib/physics-db';
import { calculateOptics } from '@/lib/physics-db';
import ProjectileSimulator from './ProjectileSimulator';
import PendulumSimulator from './PendulumSimulator';
import CircuitSimulator from './CircuitSimulator';
import OpticsSimulator from './OpticsSimulator';

interface CollectedReading {
  id: number;
  values: Record<string, number>;
}

// Engines that have a full interactive canvas simulator are rendered directly
// inside the ECOL experiment's virtual lab step so learners use the real
// "Virtual Physics Simulation" rather than a simplified slider.
const SIMULATOR_ENGINES: Record<string, ComponentType> = {
  projectile: ProjectileSimulator,
  pendulum: PendulumSimulator,
  circuit: CircuitSimulator,
  optics: OpticsSimulator,
};

// A reusable virtual laboratory driven by an experiment's VirtualLabConfig.
// It exposes adjustable controls, computes derived readings, and lets the
// learner collect data points into a table for graphing.
export default function PhysicsVirtualLab({ config }: { config: VirtualLabConfig }) {
  const [controls, setControls] = useState<Record<string, number>>(
    Object.fromEntries(config.controls.map((c) => [c.label, c.min + (c.max - c.min) / 2]))
  );
  const [readings, setReadings] = useState<CollectedReading[]>([]);
  const [label, setLabel] = useState('');

  function update(label: string, value: number) {
    setControls((prev) => ({ ...prev, [label]: value }));
  }

  function derived(): Record<string, number> {
    const v = controls;
    switch (config.engine) {
      case 'ohms-law': {
        const I = v['Resistance'] ? v['Voltage'] / v['Resistance'] : 0;
        return { Current: parseFloat(I.toFixed(3)), Resistance: v['Resistance'] };
      }
      case 'density':
        return { Density: parseFloat((v['Mass'] / v['Volume']).toFixed(3)) };
      case 'moments': {
        const cw = v['Force 2'] * v['Distance 2'];
        const acw = v['Force 1'] * v['Distance 1'];
        return { 'Clockwise moment': parseFloat(cw.toFixed(2)), 'Anticlockwise moment': parseFloat(acw.toFixed(2)) };
      }
      case 'projectile': {
        const r = calculateProjectile({
          initialVelocity: v['Initial speed'],
          angleDegrees: v['Angle'],
          gravity: v['Gravity'],
          initialHeight: 0,
        });
        return { Range: r.range, 'Max height': r.maxHeight };
      }
      case 'pendulum': {
        const T = calculatePendulumPeriod({
          length: v['Length'],
          mass: v['Mass'],
          gravity: v['Gravity'],
          initialAngleDegrees: 10,
        });
        return { Period: T, 'T squared': parseFloat((T * T).toFixed(4)) };
      }
      case 'circuit': {
        const r = calculateCircuit({
          voltage: v['Voltage'],
          resistor1: v['Resistor 1'],
          resistor2: v['Resistor 2'],
          connectionType: 'series',
        });
        return { 'Total resistance': r.totalResistance, 'Total current': r.totalCurrent };
      }
      case 'optics': {
        const o = calculateOptics({
          focalLength: v['Focal length'],
          objectDistance: v['Object distance'],
          objectHeight: 4,
          lensType: 'convex',
        });
        return { 'Image distance': o.imageDistance, Magnification: o.magnification };
      }
      default:
        return {};
    }
  }

  const d = derived();

  function collect() {
    const values: Record<string, number> = { ...controls, ...d };
    setReadings((prev) => [...prev, { id: prev.length + 1, values }]);
  }

  // Engines with a full interactive canvas simulator reuse the real
  // "Virtual Physics Simulation" so learners explore the model directly.
  const Sim = SIMULATOR_ENGINES[config.engine];
  if (Sim) {
    return (
      <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <Sim />
        <p className="text-xs text-slate-500">
          Use this virtual simulation to explore the relationship before recording your readings in the
          measurements table. Graph guidance: {config.graphY} (y) vs {config.graphX} (x). {config.gradientMeaning}
        </p>
      </div>
    );
  }

  if (config.engine === 'none') {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        This experiment is performed as a <strong>Physical Laboratory</strong>. Use the equipment list and
        procedure, then enter your real measurements in the table below.
      </div>
    );
  }

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {config.controls.map((c) => (
          <div key={c.label}>
            <label className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
              <span>{c.label}</span>
              <span className="font-mono text-blue-600 dark:text-blue-400">
                {controls[c.label]} {c.unit}
              </span>
            </label>
            <input
              type="range"
              min={c.min}
              max={c.max}
              step={c.step}
              value={controls[c.label]}
              onChange={(e) => update(c.label, parseFloat(e.target.value))}
              className="mt-1 w-full accent-blue-500"
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {Object.entries(d).map(([k, val]) => (
          <div key={k} className="rounded-xl bg-slate-100 p-3 text-center dark:bg-slate-800">
            <div className="text-[10px] uppercase tracking-wide text-slate-500">{k}</div>
            <div className="text-lg font-bold font-mono text-slate-900 dark:text-slate-100">{val}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <input
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="Reading label (e.g. Trial 1)"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
        />
        <button
          onClick={collect}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
        >
          Collect Reading
        </button>
      </div>

      {readings.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="text-slate-500">
              <tr>
                <th className="p-2">#</th>
                {Object.keys(readings[0].values).map((k) => (
                  <th key={k} className="p-2">{k}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {readings.map((r) => (
                <tr key={r.id} className="border-t border-slate-200 dark:border-slate-800">
                  <td className="p-2">{r.id}</td>
                  {Object.entries(r.values).map(([k, val]) => (
                    <td key={k} className="p-2 font-mono">{val}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="text-xs text-slate-500">
        Graph: {config.graphY} (y) vs {config.graphX} (x). {config.gradientMeaning}
      </p>
    </div>
  );
}
