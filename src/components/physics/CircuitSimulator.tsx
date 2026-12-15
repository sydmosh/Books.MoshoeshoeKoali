'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { calculateCircuit } from '@/lib/physics-db';
import { CircuitParams } from '@/types/physics';
import { Zap, Play, Pause, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CircuitSimulator() {
  const [params, setParams] = useState<CircuitParams>({
    voltage: 12,
    resistor1: 10,
    resistor2: 20,
    connectionType: 'series',
  });

  const [isPlaying, setIsPlaying] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);

  const result = calculateCircuit(params);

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

    const padX = 80;
    const padY = 50;
    const rightX = width - padX;
    const bottomY = height - padY;

    // Draw Main Loop Wires
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 3;
    ctx.beginPath();

    if (params.connectionType === 'series') {
      // Rectangular loop
      ctx.rect(padX, padY, rightX - padX, bottomY - padY);
      ctx.stroke();

      // Battery on Left Wire
      const batY = (padY + bottomY) / 2;
      ctx.clearRect(padX - 10, batY - 25, 20, 50);

      // Long line (+), short thick line (-)
      ctx.strokeStyle = '#ef4444'; // red +
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(padX - 15, batY - 15);
      ctx.lineTo(padX + 15, batY - 15);
      ctx.stroke();

      ctx.strokeStyle = '#3b82f6'; // blue -
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(padX - 10, batY + 15);
      ctx.lineTo(padX + 10, batY + 15);
      ctx.stroke();

      ctx.font = 'bold 12px sans-serif';
      ctx.fillStyle = '#ef4444';
      ctx.fillText('+', padX + 22, batY - 10);
      ctx.fillStyle = '#3b82f6';
      ctx.fillText('-', padX + 22, batY + 20);

      // Resistor 1 on Top Wire
      const r1X = (padX + rightX) / 2;
      ctx.clearRect(r1X - 30, padY - 15, 60, 30);
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 2;
      ctx.fillRect(r1X - 25, padY - 12, 50, 24);
      ctx.strokeRect(r1X - 25, padY - 12, 50, 24);
      ctx.font = '10px font-mono';
      ctx.fillStyle = '#38bdf8';
      ctx.fillText(`R₁:${params.resistor1}Ω`, r1X - 18, padY + 4);

      // Resistor 2 on Right Wire
      const r2Y = (padY + bottomY) / 2;
      ctx.clearRect(rightX - 15, r2Y - 30, 30, 60);
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 2;
      ctx.fillRect(rightX - 12, r2Y - 25, 24, 50);
      ctx.strokeRect(rightX - 12, r2Y - 25, 24, 50);
      ctx.fillText(`R₂`, rightX - 6, r2Y - 2);
      ctx.fillText(`${params.resistor2}Ω`, rightX - 10, r2Y + 10);

    } else {
      // Parallel Circuit layout
      ctx.rect(padX, padY, rightX - padX, bottomY - padY);
      ctx.stroke();

      // Middle Parallel Wire
      const midY = (padY + bottomY) / 2;
      ctx.beginPath();
      ctx.moveTo(padX, midY);
      ctx.lineTo(rightX, midY);
      ctx.stroke();

      // Battery on Left Wire
      ctx.clearRect(padX - 10, padY + 20, 20, 40);
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(padX - 15, padY + 30);
      ctx.lineTo(padX + 15, padY + 30);
      ctx.stroke();

      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(padX - 10, padY + 50);
      ctx.lineTo(padX + 10, padY + 50);
      ctx.stroke();

      // Resistor 1 on Middle Wire
      ctx.clearRect(padX + 80, midY - 15, 60, 30);
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 2;
      ctx.fillRect(padX + 85, midY - 12, 50, 24);
      ctx.strokeRect(padX + 85, midY - 12, 50, 24);
      ctx.font = '10px font-mono';
      ctx.fillStyle = '#38bdf8';
      ctx.fillText(`R₁:${params.resistor1}Ω`, padX + 90, midY + 4);

      // Resistor 2 on Bottom Wire
      ctx.clearRect(padX + 80, bottomY - 15, 60, 30);
      ctx.fillRect(padX + 85, bottomY - 12, 50, 24);
      ctx.strokeRect(padX + 85, bottomY - 12, 50, 24);
      ctx.fillText(`R₂:${params.resistor2}Ω`, padX + 90, bottomY + 4);
    }

    // Animated Flowing Electrons Dots along the wires
    if (result.totalCurrent > 0) {
      const speed = result.totalCurrent * 40;
      const numDots = 24;
      const totalLen = 2 * (rightX - padX) + 2 * (bottomY - padY);

      ctx.fillStyle = '#fef08a';
      for (let i = 0; i < numDots; i++) {
        const dist = (timeRef.current * speed + (i * totalLen) / numDots) % totalLen;
        let ex = padX;
        let ey = padY;

        if (dist < rightX - padX) {
          ex = padX + dist;
          ey = padY;
        } else if (dist < (rightX - padX) + (bottomY - padY)) {
          ex = rightX;
          ey = padY + (dist - (rightX - padX));
        } else if (dist < 2 * (rightX - padX) + (bottomY - padY)) {
          ex = rightX - (dist - (rightX - padX) - (bottomY - padY));
          ey = bottomY;
        } else {
          ex = padX;
          ey = bottomY - (dist - 2 * (rightX - padX) - (bottomY - padY));
        }

        ctx.beginPath();
        ctx.arc(ex, ey, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

  }, [params, result]);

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
            <Zap className="h-5 w-5 text-amber-400" /> DC Circuit Builder & Ohm's Law Simulation
          </h3>
          <p className="text-xs text-slate-400">
            Simulate series and parallel resistor circuits with live electron current flow.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            onClick={() => setParams({ ...params, connectionType: params.connectionType === 'series' ? 'parallel' : 'series' })}
            className="bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs"
          >
            <RefreshCw className="h-3.5 w-3.5 mr-1" /> Circuit: {params.connectionType.toUpperCase()}
          </Button>

          <Button
            size="sm"
            onClick={() => setIsPlaying(!isPlaying)}
            className="bg-amber-600 hover:bg-amber-500 text-white rounded-xl text-xs"
          >
            {isPlaying ? <Pause className="h-4 w-4 mr-1" /> : <Play className="h-4 w-4 mr-1" />}
            {isPlaying ? 'Pause' : 'Flow'}
          </Button>
        </div>
      </div>

      <div className="h-72 w-full bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden relative">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4 text-xs">
          <div>
            <div className="flex justify-between font-semibold">
              <span className="text-slate-300">Voltage Source (V):</span>
              <span className="font-mono text-amber-400">{params.voltage} V</span>
            </div>
            <input
              type="range"
              min="1"
              max="48"
              value={params.voltage}
              onChange={(e) => setParams({ ...params, voltage: parseFloat(e.target.value) })}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
          </div>

          <div>
            <div className="flex justify-between font-semibold">
              <span className="text-slate-300">Resistor 1 (R₁):</span>
              <span className="font-mono text-amber-400">{params.resistor1} Ω</span>
            </div>
            <input
              type="range"
              min="1"
              max="100"
              value={params.resistor1}
              onChange={(e) => setParams({ ...params, resistor1: parseFloat(e.target.value) })}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
          </div>

          <div>
            <div className="flex justify-between font-semibold">
              <span className="text-slate-300">Resistor 2 (R₂):</span>
              <span className="font-mono text-amber-400">{params.resistor2} Ω</span>
            </div>
            <input
              type="range"
              min="1"
              max="100"
              value={params.resistor2}
              onChange={(e) => setParams({ ...params, resistor2: parseFloat(e.target.value) })}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 space-y-0.5">
            <span className="text-[10px] text-slate-400 block">Total Resistance</span>
            <span className="text-base font-bold font-mono text-cyan-400">{result.totalResistance} Ω</span>
          </div>

          <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 space-y-0.5">
            <span className="text-[10px] text-slate-400 block">Total Current (I = V/R)</span>
            <span className="text-base font-bold font-mono text-amber-400">{result.totalCurrent} A</span>
          </div>

          <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 space-y-0.5">
            <span className="text-[10px] text-slate-400 block">Power (P = V×I)</span>
            <span className="text-base font-bold font-mono text-emerald-400">{result.totalPower} W</span>
          </div>
        </div>
      </div>
    </div>
  );
}
