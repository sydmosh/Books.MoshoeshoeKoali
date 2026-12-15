'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { calculateProjectile } from '@/lib/physics-db';
import { ProjectileParams } from '@/types/physics';
import { Play, Pause, RotateCcw, Sliders } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ProjectileSimulator() {
  const [params, setParams] = useState<ProjectileParams>({
    initialVelocity: 40,
    angleDegrees: 45,
    gravity: 9.81,
    initialHeight: 0,
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);

  const result = calculateProjectile(params);

  const renderCanvas = useCallback(() => {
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

    // Background Grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Ground Line
    const groundY = height - 40;
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(width, groundY);
    ctx.stroke();

    // Scale calculation
    const maxDist = Math.max(100, result.range * 1.2);
    const maxH = Math.max(50, result.maxHeight * 1.3);
    const scaleX = (width - 80) / maxDist;
    const scaleY = (groundY - 40) / maxH;

    const originX = 40;

    // Draw Parabolic Trajectory Trace
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.6)';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();

    const rad = (params.angleDegrees * Math.PI) / 180;
    const v0x = params.initialVelocity * Math.cos(rad);
    const v0y = params.initialVelocity * Math.sin(rad);

    for (let t = 0; t <= result.flightTime; t += result.flightTime / 100) {
      const px = originX + v0x * t * scaleX;
      const py = groundY - (params.initialHeight + v0y * t - 0.5 * params.gravity * t * t) * scaleY;
      if (t === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw Animated Projectile Cannonball
    const currTime = Math.min(timeRef.current, result.flightTime);
    const projX = originX + v0x * currTime * scaleX;
    const projY = groundY - (params.initialHeight + v0y * currTime - 0.5 * params.gravity * currTime * currTime) * scaleY;

    // Velocity Vectors
    const currVy = v0y - params.gravity * currTime;
    ctx.strokeStyle = '#ef4444'; // Vy red
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(projX, projY);
    ctx.lineTo(projX, projY - currVy * scaleY * 0.3);
    ctx.stroke();

    ctx.strokeStyle = '#10b981'; // Vx green
    ctx.beginPath();
    ctx.moveTo(projX, projY);
    ctx.lineTo(projX + v0x * scaleX * 0.3, projY);
    ctx.stroke();

    // Projectile Sphere Glow
    const glow = ctx.createRadialGradient(projX, projY, 0, projX, projY, 14);
    glow.addColorStop(0, 'rgba(245, 158, 11, 1)');
    glow.addColorStop(0.6, 'rgba(239, 68, 68, 0.6)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(projX, projY, 14, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(projX, projY, 6, 0, Math.PI * 2);
    ctx.fill();

  }, [params, result]);

  useEffect(() => {
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;

      if (isPlaying) {
        timeRef.current += dt;
        if (timeRef.current >= result.flightTime) {
          timeRef.current = result.flightTime;
          setIsPlaying(false);
        }
      }
      renderCanvas();
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, result, renderCanvas]);

  return (
    <div className="bg-slate-900 text-slate-100 p-6 rounded-3xl border border-slate-800 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Sliders className="h-5 w-5 text-blue-400" /> Projectile Motion Trajectory Simulation
          </h3>
          <p className="text-xs text-slate-400">
            Simulate parabolic motion under constant gravitational acceleration.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            onClick={() => {
              if (!isPlaying && timeRef.current >= result.flightTime) {
                timeRef.current = 0;
              }
              setIsPlaying(!isPlaying);
            }}
            className="bg-blue-600 hover:bg-blue-500 text-white rounded-xl"
          >
            {isPlaying ? <Pause className="h-4 w-4 mr-1" /> : <Play className="h-4 w-4 mr-1" />}
            {isPlaying ? 'Pause' : 'Launch'}
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setIsPlaying(false);
              timeRef.current = 0;
            }}
            className="border-slate-700 text-slate-300 rounded-xl"
          >
            <RotateCcw className="h-4 w-4 mr-1" /> Reset
          </Button>
        </div>
      </div>

      {/* Canvas Screen */}
      <div className="h-80 w-full bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden relative">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Controls & Physical Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Sliders */}
        <div className="space-y-4 text-xs">
          <div>
            <div className="flex justify-between font-semibold">
              <span className="text-slate-300">Initial Velocity (v₀):</span>
              <span className="font-mono text-blue-400">{params.initialVelocity} m/s</span>
            </div>
            <input
              type="range"
              min="5"
              max="100"
              value={params.initialVelocity}
              onChange={(e) => setParams({ ...params, initialVelocity: parseFloat(e.target.value) })}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>

          <div>
            <div className="flex justify-between font-semibold">
              <span className="text-slate-300">Launch Angle (θ):</span>
              <span className="font-mono text-blue-400">{params.angleDegrees}°</span>
            </div>
            <input
              type="range"
              min="5"
              max="85"
              value={params.angleDegrees}
              onChange={(e) => setParams({ ...params, angleDegrees: parseFloat(e.target.value) })}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>

          <div>
            <div className="flex justify-between font-semibold">
              <span className="text-slate-300">Gravity (g):</span>
              <span className="font-mono text-blue-400">{params.gravity} m/s²</span>
            </div>
            <input
              type="range"
              min="1.6"
              max="24.8"
              step="0.1"
              value={params.gravity}
              onChange={(e) => setParams({ ...params, gravity: parseFloat(e.target.value) })}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>
        </div>

        {/* Live Calculation Output Cards */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 space-y-0.5">
            <span className="text-[10px] text-slate-400 block">Max Height (H_max)</span>
            <span className="text-lg font-bold font-mono text-emerald-400">{result.maxHeight} m</span>
          </div>

          <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 space-y-0.5">
            <span className="text-[10px] text-slate-400 block">Total Range (R)</span>
            <span className="text-lg font-bold font-mono text-indigo-400">{result.range} m</span>
          </div>

          <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 space-y-0.5">
            <span className="text-[10px] text-slate-400 block">Flight Time (t_total)</span>
            <span className="text-lg font-bold font-mono text-amber-400">{result.flightTime} s</span>
          </div>

          <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 space-y-0.5">
            <span className="text-[10px] text-slate-400 block">Horizontal Speed (v_x)</span>
            <span className="text-lg font-bold font-mono text-cyan-400">{result.vx} m/s</span>
          </div>
        </div>

      </div>
    </div>
  );
}
