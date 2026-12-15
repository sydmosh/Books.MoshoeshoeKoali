'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { solveTrig } from '@/lib/mathematics-db';
import { Compass } from 'lucide-react';

export default function TrigVisualizer() {
  const [angle, setAngle] = useState(45);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const result = solveTrig(angle);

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

    const cx = width / 2;
    const cy = height / 2;
    const radius = Math.min(width, height) * 0.38;

    // Unit Circle
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();

    // Axes
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(width, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, height); ctx.stroke();

    // Angle Arc
    ctx.strokeStyle = 'rgba(99, 102, 241, 0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 30, 0, -result.angleRad, true);
    ctx.stroke();

    // Angle text
    ctx.fillStyle = '#818cf8';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText(`${angle}°`, cx + 34, cy - 8);

    // Radius Line (hypotenuse)
    const endX = cx + radius * Math.cos(result.angleRad);
    const endY = cy - radius * Math.sin(result.angleRad);

    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(endX, endY); ctx.stroke();

    // Point on circle
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath(); ctx.arc(endX, endY, 6, 0, Math.PI * 2); ctx.fill();

    // Sin line (vertical from point to x-axis)
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(endX, endY); ctx.lineTo(endX, cy); ctx.stroke();

    // Cos line (horizontal from origin to point's x)
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(endX, cy); ctx.stroke();

    // Labels
    ctx.fillStyle = '#ef4444';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('sin', endX + 6, (endY + cy) / 2);

    ctx.fillStyle = '#3b82f6';
    ctx.fillText('cos', (cx + endX) / 2, cy + 16);

    // Quadrant markers
    ctx.fillStyle = '#64748b';
    ctx.font = '10px sans-serif';
    ctx.fillText('0°', cx + radius + 6, cy + 4);
    ctx.fillText('90°', cx - 10, cy - radius - 6);
    ctx.fillText('180°', cx - radius - 28, cy + 4);
    ctx.fillText('270°', cx - 14, cy + radius + 16);

  }, [angle, result]);

  useEffect(() => { render(); }, [render]);

  return (
    <div className="bg-slate-900 text-slate-100 p-6 rounded-3xl border border-slate-800 shadow-xl space-y-6">
      <div>
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Compass className="h-5 w-5 text-indigo-400" /> Unit Circle & Trigonometric Visualizer
        </h3>
        <p className="text-xs text-slate-400">Interactive unit circle displaying sin, cos, and tan for any angle.</p>
      </div>

      <div className="h-72 w-full bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div className="space-y-3 text-xs">
        <div>
          <div className="flex justify-between font-semibold">
            <span className="text-slate-300">Angle (θ):</span>
            <span className="font-mono text-indigo-400">{angle}° ({result.angleRad} rad)</span>
          </div>
          <input type="range" min="0" max="360" value={angle} onChange={e => setAngle(parseFloat(e.target.value))} className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500" />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
            <span className="text-[10px] text-slate-400 block">sin(θ)</span>
            <span className="text-lg font-bold font-mono text-red-400">{result.sinValue}</span>
          </div>
          <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
            <span className="text-[10px] text-slate-400 block">cos(θ)</span>
            <span className="text-lg font-bold font-mono text-blue-400">{result.cosValue}</span>
          </div>
          <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
            <span className="text-[10px] text-slate-400 block">tan(θ)</span>
            <span className="text-lg font-bold font-mono text-amber-400">{Math.abs(result.tanValue) > 1e10 ? '∞' : result.tanValue}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
