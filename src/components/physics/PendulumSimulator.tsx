'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { calculatePendulumPeriod } from '@/lib/physics-db';
import { PendulumParams } from '@/types/physics';
import { Play, Pause, RotateCcw, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PendulumSimulator() {
  const [params, setParams] = useState<PendulumParams>({
    length: 1.5,
    mass: 2,
    gravity: 9.81,
    initialAngleDegrees: 30,
  });

  const [isPlaying, setIsPlaying] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);

  const period = calculatePendulumPeriod(params);
  const omega = period > 0 ? (2 * Math.PI) / period : 0;

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    const dpr = window.devicePixelRatio || 1;
    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    }
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, width, height);

    const pivotX = width / 2;
    const pivotY = 40;

    // Angle at time t: theta(t) = theta_0 * cos(omega * t)
    const theta0Rad = (params.initialAngleDegrees * Math.PI) / 180;
    const theta = theta0Rad * Math.cos(omega * timeRef.current);

    // Scale string length
    const pixelLength = params.length * 120;
    const bobX = pivotX + pixelLength * Math.sin(theta);
    const bobY = pivotY + pixelLength * Math.cos(theta);

    // Ceiling Support Bar
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(pivotX - 60, pivotY);
    ctx.lineTo(pivotX + 60, pivotY);
    ctx.stroke();

    // Pivot Pin
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.arc(pivotX, pivotY, 6, 0, Math.PI * 2);
    ctx.fill();

    // Pendulum String
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.8)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pivotX, pivotY);
    ctx.lineTo(bobX, bobY);
    ctx.stroke();

    // Pendulum Bob Sphere
    const bobRadius = 14 + params.mass * 2;
    const grad = ctx.createRadialGradient(
      bobX - bobRadius * 0.3,
      bobY - bobRadius * 0.3,
      bobRadius * 0.1,
      bobX,
      bobY,
      bobRadius
    );
    grad.addColorStop(0, '#93c5fd');
    grad.addColorStop(0.6, '#3b82f6');
    grad.addColorStop(1, '#1e3a8a');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(bobX, bobY, bobRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Live Energy Calculations
    // PE = m * g * h = m * g * L * (1 - cos(theta))
    // KE = E_total - PE
    const maxPE = params.mass * params.gravity * params.length * (1 - Math.cos(theta0Rad));
    const pe = params.mass * params.gravity * params.length * (1 - Math.cos(theta));
    const ke = Math.max(0, maxPE - pe);

    // Render Live Energy Bar in corner
    const barWidth = 140;
    const barX = width - 160;
    const barY = 20;

    ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
    ctx.fillRect(barX - 10, barY - 10, barWidth + 20, 90);
    ctx.strokeStyle = '#334155';
    ctx.strokeRect(barX - 10, barY - 10, barWidth + 20, 90);

    ctx.font = '10px sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('Energy Distribution', barX, barY + 5);

    // PE Bar
    const peRatio = maxPE > 0 ? pe / maxPE : 0;
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(barX, barY + 18, barWidth * peRatio, 10);

    // KE Bar
    const keRatio = maxPE > 0 ? ke / maxPE : 0;
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(barX, barY + 38, barWidth * keRatio, 10);

    ctx.fillStyle = '#94a3b8';
    ctx.fillText(`PE: ${pe.toFixed(2)} J`, barX, barY + 32);
    ctx.fillText(`KE: ${ke.toFixed(2)} J`, barX, barY + 52);

  }, [params, period, omega]);

  useEffect(() => {
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;

      if (isPlaying) {
        timeRef.current += dt;
      }
      render();
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, render]);

  return (
    <div className="bg-slate-900 text-slate-100 p-6 rounded-3xl border border-slate-800 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Activity className="h-5 w-5 text-indigo-400" /> Simple Pendulum Harmonic Oscillator
          </h3>
          <p className="text-xs text-slate-400">
            Oscillatory harmonic motion with real-time Potential and Kinetic energy tracking.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            onClick={() => setIsPlaying(!isPlaying)}
            className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl"
          >
            {isPlaying ? <Pause className="h-4 w-4 mr-1" /> : <Play className="h-4 w-4 mr-1" />}
            {isPlaying ? 'Pause' : 'Oscillate'}
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              timeRef.current = 0;
            }}
            className="border-slate-700 text-slate-300 rounded-xl"
          >
            <RotateCcw className="h-4 w-4 mr-1" /> Reset Phase
          </Button>
        </div>
      </div>

      <div className="h-80 w-full bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden relative">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4 text-xs">
          <div>
            <div className="flex justify-between font-semibold">
              <span className="text-slate-300">String Length (L):</span>
              <span className="font-mono text-indigo-400">{params.length} m</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.1"
              value={params.length}
              onChange={(e) => setParams({ ...params, length: parseFloat(e.target.value) })}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

          <div>
            <div className="flex justify-between font-semibold">
              <span className="text-slate-300">Bob Mass (m):</span>
              <span className="font-mono text-indigo-400">{params.mass} kg</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="5"
              step="0.1"
              value={params.mass}
              onChange={(e) => setParams({ ...params, mass: parseFloat(e.target.value) })}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

          <div>
            <div className="flex justify-between font-semibold">
              <span className="text-slate-300">Initial Angle (θ₀):</span>
              <span className="font-mono text-indigo-400">{params.initialAngleDegrees}°</span>
            </div>
            <input
              type="range"
              min="5"
              max="60"
              value={params.initialAngleDegrees}
              onChange={(e) => setParams({ ...params, initialAngleDegrees: parseFloat(e.target.value) })}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 space-y-0.5">
            <span className="text-[10px] text-slate-400 block">Period (T = 2π√(L/g))</span>
            <span className="text-lg font-bold font-mono text-indigo-400">{period} s</span>
          </div>

          <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 space-y-0.5">
            <span className="text-[10px] text-slate-400 block">Frequency (f = 1/T)</span>
            <span className="text-lg font-bold font-mono text-cyan-400">
              {period > 0 ? (1 / period).toFixed(3) : 0} Hz
            </span>
          </div>

          <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 space-y-0.5">
            <span className="text-[10px] text-slate-400 block">Angular Freq (ω)</span>
            <span className="text-lg font-bold font-mono text-amber-400">{omega.toFixed(2)} rad/s</span>
          </div>

          <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 space-y-0.5">
            <span className="text-[10px] text-slate-400 block">Gravity (g)</span>
            <span className="text-lg font-bold font-mono text-emerald-400">{params.gravity} m/s²</span>
          </div>
        </div>
      </div>
    </div>
  );
}
