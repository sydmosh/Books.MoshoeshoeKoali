'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { solveQuadratic } from '@/lib/mathematics-db';
import { RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function QuadraticSolver() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(-5);
  const [c, setC] = useState(6);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const result = solveQuadratic(a, b, c);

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
    const scaleX = 20;
    const scaleY = 10;

    // Grid
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    for (let gx = -20; gx <= 20; gx++) {
      const px = cx + gx * scaleX;
      ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, height); ctx.stroke();
    }
    for (let gy = -20; gy <= 20; gy++) {
      const py = cy - gy * scaleY;
      ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(width, py); ctx.stroke();
    }

    // Axes
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(width, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, height); ctx.stroke();

    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px sans-serif';
    ctx.fillText('x', width - 14, cy - 6);
    ctx.fillText('y', cx + 6, 14);

    // Parabola
    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    let started = false;
    for (let px = 0; px < width; px++) {
      const xVal = (px - cx) / scaleX;
      const yVal = a * xVal * xVal + b * xVal + c;
      const py = cy - yVal * scaleY;
      if (py < -200 || py > height + 200) { started = false; continue; }
      if (!started) { ctx.moveTo(px, py); started = true; }
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Roots
    if (result.root1 !== null) {
      const r1px = cx + result.root1 * scaleX;
      ctx.fillStyle = '#22c55e';
      ctx.beginPath(); ctx.arc(r1px, cy, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#86efac';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText(`x₁=${result.root1}`, r1px - 14, cy + 18);
    }
    if (result.root2 !== null && result.root2 !== result.root1) {
      const r2px = cx + result.root2 * scaleX;
      ctx.fillStyle = '#22c55e';
      ctx.beginPath(); ctx.arc(r2px, cy, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#86efac';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText(`x₂=${result.root2}`, r2px - 14, cy + 18);
    }

    // Vertex
    const vPx = cx + result.vertex.x * scaleX;
    const vPy = cy - result.vertex.y * scaleY;
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath(); ctx.arc(vPx, vPy, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fde68a';
    ctx.font = 'bold 10px sans-serif';
    ctx.fillText(`V(${result.vertex.x}, ${result.vertex.y})`, vPx + 8, vPy - 8);

  }, [a, b, c, result]);

  useEffect(() => { render(); }, [render]);

  return (
    <div className="bg-slate-900 text-slate-100 p-6 rounded-3xl border border-slate-800 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-white">Quadratic Equation Solver & Graphing</h3>
          <p className="text-xs text-slate-400">
            Solve ax² + bx + c = 0 with live parabola visualisation, roots, and vertex.
          </p>
        </div>
        <Button size="sm" variant="outline" onClick={() => { setA(1); setB(-5); setC(6); }} className="border-slate-700 text-slate-300 rounded-xl">
          <RotateCcw className="h-4 w-4 mr-1" /> Reset
        </Button>
      </div>

      <div className="h-72 w-full bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4 text-xs">
          <div>
            <div className="flex justify-between font-semibold">
              <span className="text-slate-300">Coefficient a:</span>
              <span className="font-mono text-indigo-400">{a}</span>
            </div>
            <input type="range" min="-5" max="5" step="0.5" value={a} onChange={e => setA(parseFloat(e.target.value))} className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500" />
          </div>
          <div>
            <div className="flex justify-between font-semibold">
              <span className="text-slate-300">Coefficient b:</span>
              <span className="font-mono text-indigo-400">{b}</span>
            </div>
            <input type="range" min="-10" max="10" step="0.5" value={b} onChange={e => setB(parseFloat(e.target.value))} className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500" />
          </div>
          <div>
            <div className="flex justify-between font-semibold">
              <span className="text-slate-300">Coefficient c:</span>
              <span className="font-mono text-indigo-400">{c}</span>
            </div>
            <input type="range" min="-10" max="10" step="0.5" value={c} onChange={e => setC(parseFloat(e.target.value))} className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
            <span className="text-[10px] text-slate-400 block">Discriminant (Δ)</span>
            <span className="text-lg font-bold font-mono text-indigo-400">{result.discriminant}</span>
          </div>
          <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
            <span className="text-[10px] text-slate-400 block">Nature of Roots</span>
            <span className="text-sm font-bold text-emerald-400">{result.nature}</span>
          </div>
          <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
            <span className="text-[10px] text-slate-400 block">Root x₁</span>
            <span className="text-lg font-bold font-mono text-cyan-400">{result.root1 ?? '∅'}</span>
          </div>
          <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
            <span className="text-[10px] text-slate-400 block">Root x₂</span>
            <span className="text-lg font-bold font-mono text-cyan-400">{result.root2 ?? '∅'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
