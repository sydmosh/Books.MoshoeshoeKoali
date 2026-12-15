'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { calculateOptics } from '@/lib/physics-db';
import { OpticsParams } from '@/types/physics';
import { Eye, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function OpticsSimulator() {
  const [params, setParams] = useState<OpticsParams>({
    focalLength: 15,
    objectDistance: 30,
    objectHeight: 4,
    lensType: 'convex',
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const result = calculateOptics(params);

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

    const axisY = height / 2;
    const lensX = width / 2;

    // Optical Axis
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(0, axisY);
    ctx.lineTo(width, axisY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Lens Graphic Render
    const lensH = height * 0.7;
    ctx.strokeStyle = '#38bdf8';
    ctx.fillStyle = 'rgba(56, 189, 248, 0.15)';
    ctx.lineWidth = 2;

    ctx.beginPath();
    if (params.lensType === 'convex') {
      ctx.ellipse(lensX, axisY, 14, lensH / 2, 0, 0, Math.PI * 2);
    } else {
      ctx.moveTo(lensX - 12, axisY - lensH / 2);
      ctx.lineTo(lensX + 12, axisY - lensH / 2);
      ctx.lineTo(lensX + 4, axisY);
      ctx.lineTo(lensX + 12, axisY + lensH / 2);
      ctx.lineTo(lensX - 12, axisY + lensH / 2);
      ctx.lineTo(lensX - 4, axisY);
      ctx.closePath();
    }
    ctx.fill();
    ctx.stroke();

    // Scale Factor
    const scale = 5;

    // Focal Points F1 and F2
    const fPx = Math.abs(params.focalLength) * scale;
    const f1X = lensX - fPx;
    const f2X = lensX + fPx;

    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(f1X, axisY, 4, 0, Math.PI * 2);
    ctx.arc(f2X, axisY, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = '10px font-mono';
    ctx.fillStyle = '#f59e0b';
    ctx.fillText('F₁', f1X - 6, axisY + 18);
    ctx.fillText('F₂', f2X - 6, axisY + 18);

    // Object Arrow Render (Left of Lens)
    const objXPx = lensX - params.objectDistance * scale;
    const objHPx = params.objectHeight * 10;
    const objTipY = axisY - objHPx;

    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(objXPx, axisY);
    ctx.lineTo(objXPx, objTipY);
    ctx.stroke();

    // Object Arrowhead
    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.moveTo(objXPx - 5, objTipY + 8);
    ctx.lineTo(objXPx, objTipY);
    ctx.lineTo(objXPx + 5, objTipY + 8);
    ctx.fill();

    ctx.fillText('Object', objXPx - 14, axisY + 18);

    // Image Arrow Render
    if (result.imageDistance !== 0 && isFinite(result.imageDistance)) {
      const imgXPx = lensX + result.imageDistance * scale;
      const imgHPx = objHPx * result.magnification;
      const imgTipY = axisY + imgHPx;

      ctx.strokeStyle = result.imageDistance > 0 ? '#ef4444' : '#a855f7';
      ctx.lineWidth = 3;

      if (result.imageDistance < 0) ctx.setLineDash([4, 4]);

      ctx.beginPath();
      ctx.moveTo(imgXPx, axisY);
      ctx.lineTo(imgXPx, imgTipY);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = result.imageDistance > 0 ? '#ef4444' : '#a855f7';
      ctx.beginPath();
      ctx.arc(imgXPx, imgTipY, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillText(result.imageType, imgXPx - 20, axisY + (imgHPx < 0 ? -18 : 28));

      // Ray Tracing Principal Lines
      // Ray 1: Parallel to axis, then through focal point F2
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.7)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(objXPx, objTipY);
      ctx.lineTo(lensX, objTipY);
      ctx.lineTo(imgXPx, imgTipY);
      ctx.stroke();

      // Ray 2: Through Optical Center (lensX, axisY) straight
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.7)';
      ctx.beginPath();
      ctx.moveTo(objXPx, objTipY);
      ctx.lineTo(imgXPx, imgTipY);
      ctx.stroke();
    }

  }, [params, result]);

  useEffect(() => {
    render();
  }, [render]);

  return (
    <div className="bg-slate-900 text-slate-100 p-6 rounded-3xl border border-slate-800 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Eye className="h-5 w-5 text-cyan-400" /> Thin Lens Optics & Ray-Tracing Simulator
          </h3>
          <p className="text-xs text-slate-400">
            Simulate real vs virtual image formation and magnification using Snell lens equation.
          </p>
        </div>

        <Button
          size="sm"
          onClick={() => setParams({ ...params, lensType: params.lensType === 'convex' ? 'concave' : 'convex' })}
          className="bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs"
        >
          <RefreshCw className="h-3.5 w-3.5 mr-1" /> Lens: {params.lensType.toUpperCase()}
        </Button>
      </div>

      <div className="h-72 w-full bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden relative">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4 text-xs">
          <div>
            <div className="flex justify-between font-semibold">
              <span className="text-slate-300">Focal Length (f):</span>
              <span className="font-mono text-cyan-400">{params.focalLength} cm</span>
            </div>
            <input
              type="range"
              min="5"
              max="40"
              value={params.focalLength}
              onChange={(e) => setParams({ ...params, focalLength: parseFloat(e.target.value) })}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
            />
          </div>

          <div>
            <div className="flex justify-between font-semibold">
              <span className="text-slate-300">Object Distance (u):</span>
              <span className="font-mono text-cyan-400">{params.objectDistance} cm</span>
            </div>
            <input
              type="range"
              min="5"
              max="80"
              value={params.objectDistance}
              onChange={(e) => setParams({ ...params, objectDistance: parseFloat(e.target.value) })}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 space-y-0.5">
            <span className="text-[10px] text-slate-400 block">Image Distance (v)</span>
            <span className="text-base font-bold font-mono text-cyan-400">{result.imageDistance} cm</span>
          </div>

          <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 space-y-0.5">
            <span className="text-[10px] text-slate-400 block">Magnification (m)</span>
            <span className="text-base font-bold font-mono text-amber-400">{result.magnification}x</span>
          </div>

          <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 space-y-0.5">
            <span className="text-[10px] text-slate-400 block">Image Type</span>
            <span className="text-xs font-bold text-emerald-400">{result.imageType}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
