'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { getAllOrganelles } from '@/lib/biology-db';

export default function CellExplorer() {
  const [filter, setFilter] = useState<'Both' | 'Plant' | 'Animal'>('Both');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const organelles = getAllOrganelles();
  const filtered = organelles.filter(o =>
    filter === 'Both' ? true : o.foundIn.includes(filter) || o.foundIn.includes('Both')
  );
  const selected = organelles.find(o => o.id === selectedId);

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
    const cellRadiusX = width * 0.4;
    const cellRadiusY = height * 0.4;

    // Cell Membrane
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(cx, cy, cellRadiusX, cellRadiusY, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Cell Wall (if Plant)
    if (filter === 'Plant' || filter === 'Both') {
      ctx.strokeStyle = '#84cc16';
      ctx.lineWidth = 5;
      ctx.setLineDash([8, 4]);
      ctx.beginPath();
      ctx.ellipse(cx, cy, cellRadiusX + 8, cellRadiusY + 8, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Cytoplasm fill
    ctx.fillStyle = 'rgba(6, 182, 212, 0.05)';
    ctx.beginPath();
    ctx.ellipse(cx, cy, cellRadiusX, cellRadiusY, 0, 0, Math.PI * 2);
    ctx.fill();

    // Draw organelles as positioned circles
    const positions: { x: number; y: number; r: number; id: string; color: string; label: string }[] = [
      { x: cx, y: cy, r: 35, id: 'nucleus', color: '#6366f1', label: 'Nucleus' },
      { x: cx - 90, y: cy - 50, r: 14, id: 'mitochondria', color: '#ef4444', label: 'Mitochondria' },
      { x: cx + 80, y: cy - 40, r: 8, id: 'ribosome', color: '#f59e0b', label: 'Ribosome' },
      { x: cx + 100, y: cy + 30, r: 8, id: 'ribosome', color: '#f59e0b', label: '' },
      { x: cx - 50, y: cy + 55, r: 18, id: 'endoplasmic-reticulum', color: '#10b981', label: 'ER' },
      { x: cx + 60, y: cy + 60, r: 16, id: 'golgi-apparatus', color: '#8b5cf6', label: 'Golgi' },
      { x: cx - 110, y: cy + 20, r: 12, id: 'lysosome', color: '#f97316', label: 'Lysosome' },
    ];

    if (filter === 'Plant' || filter === 'Both') {
      positions.push({ x: cx + 110, y: cy - 60, r: 18, id: 'chloroplast', color: '#22c55e', label: 'Chloroplast' });
      positions.push({ x: cx - 30, y: cy + 80, r: 25, id: 'vacuole', color: '#3b82f6', label: 'Vacuole' });
    }

    if (filter === 'Animal' || filter === 'Both') {
      positions.push({ x: cx + 30, y: cy - 70, r: 8, id: 'centriole', color: '#ec4899', label: 'Centriole' });
    }

    for (const pos of positions) {
      const isHighlighted = selectedId === pos.id;
      const grad = ctx.createRadialGradient(pos.x - pos.r * 0.3, pos.y - pos.r * 0.3, pos.r * 0.1, pos.x, pos.y, pos.r);
      grad.addColorStop(0, pos.color + 'cc');
      grad.addColorStop(1, pos.color + '44');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, pos.r, 0, Math.PI * 2);
      ctx.fill();

      if (isHighlighted) {
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }

      if (pos.label) {
        ctx.fillStyle = '#e2e8f0';
        ctx.font = `${isHighlighted ? 'bold ' : ''}9px sans-serif`;
        ctx.fillText(pos.label, pos.x - pos.r, pos.y + pos.r + 12);
      }
    }

  }, [filter, selectedId]);

  useEffect(() => { render(); }, [render]);

  return (
    <div className="bg-slate-900 text-slate-100 p-6 rounded-3xl border border-slate-800 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-white">Interactive Cell Explorer</h3>
          <p className="text-xs text-slate-400">Visualise plant and animal cell organelles with detailed function descriptions.</p>
        </div>
        <div className="flex gap-2">
          {(['Both', 'Plant', 'Animal'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${filter === f ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
            >
              {f === 'Both' ? '🔬 All' : f === 'Plant' ? '🌱 Plant' : '🐾 Animal'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 h-72 bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
          <canvas ref={canvasRef} className="w-full h-full block" />
        </div>

        <div className="lg:col-span-2 max-h-72 overflow-y-auto space-y-1.5 pr-1">
          {filtered.map(o => (
            <button
              key={o.id}
              onClick={() => setSelectedId(selectedId === o.id ? null : o.id)}
              className={`w-full text-left p-3 rounded-2xl text-xs transition-all border ${selectedId === o.id ? 'bg-emerald-600/20 border-emerald-500/50 text-white' : 'bg-slate-800/50 border-slate-800 text-slate-300 hover:bg-slate-800'}`}
            >
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full" style={{ background: o.color }} />
                <span className="font-bold">{o.name}</span>
                <span className="ml-auto text-[10px] text-slate-500">{o.foundIn.join(', ')}</span>
              </div>
              {selectedId === o.id && (
                <p className="mt-2 text-[11px] text-slate-300 leading-relaxed">{o.function}</p>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
