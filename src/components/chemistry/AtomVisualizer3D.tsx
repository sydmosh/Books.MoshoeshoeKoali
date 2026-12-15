'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { ElementData } from '@/types/chemistry';
import { Play, Pause, RotateCcw, ZoomIn, ZoomOut, Layers, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AtomVisualizer3DProps {
  element: ElementData;
  height?: string;
  showControls?: boolean;
}

export default function AtomVisualizer3D({
  element,
  height = 'h-96',
  showControls = true,
}: AtomVisualizer3DProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [rotX, setRotX] = useState(0.4);
  const [rotY, setRotY] = useState(0.6);
  const [isDragging, setIsDragging] = useState(false);
  const [lastMouse, setLastMouse] = useState({ x: 0, y: 0 });
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');

  const animationFrameRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);

  const protons = element.atomicNumber;
  const neutrons = Math.max(0, Math.round(element.atomicMass) - element.atomicNumber);
  const shellDist = element.shellDistribution && element.shellDistribution.length > 0
    ? element.shellDistribution
    : [element.atomicNumber];

  // Shell tilt angles for 3D orbital variety
  const shellTilts = useRef<Array<{ tiltX: number; tiltZ: number }>>([]);

  useEffect(() => {
    // Generate distinct 3D orbital planes for each shell
    shellTilts.current = shellDist.map((_, i) => ({
      tiltX: (i * 0.4 + 0.2) * (i % 2 === 0 ? 1 : -1),
      tiltZ: (i * 0.6 + 0.3) * (i % 3 === 0 ? 1 : -1),
    }));
  }, [shellDist]);

  // Main 3D Canvas Renderer
  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.clientWidth;
    const heightPx = canvas.clientHeight;

    // Handle high DPI crisp rendering
    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    if (canvas.width !== width * dpr || canvas.height !== heightPx * dpr) {
      canvas.width = width * dpr;
      canvas.height = heightPx * dpr;
    }
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, width, heightPx);

    const centerX = width / 2;
    const centerY = heightPx / 2;
    const baseRadius = Math.min(width, heightPx) * 0.16 * zoom;

    const t = timeRef.current;

    // Projection helper from 3D (x,y,z) to 2D screen coordinates
    const project = (x3d: number, y3d: number, z3d: number) => {
      if (viewMode === '2d') {
        return { x: centerX + x3d, y: centerY + y3d, scale: 1, z: z3d };
      }
      // Apply rotY (around Y axis)
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = x3d * cosY + z3d * sinY;
      const z1 = -x3d * sinY + z3d * cosY;

      // Apply rotX (around X axis)
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = y3d * cosX - z1 * sinX;
      const z2 = y3d * sinX + z1 * cosX;

      const perspective = 500;
      const factor = perspective / (perspective + z2);
      return {
        x: centerX + x1 * factor,
        y: centerY + y2 * factor,
        scale: factor,
        z: z2,
      };
    };

    // Store all 3D objects to render with Z-sorting for realistic depth layering
    interface Renderable {
      type: 'nucleus' | 'shell' | 'electron';
      z: number;
      draw: () => void;
    }
    const renderables: Renderable[] = [];

    // --- 1. Nucleus Render (Protons & Neutrons Cluster) ---
    const totalParticleCount = Math.min(protons + neutrons, 40); // Cap visual particles for clarity
    const nucleusRadius = Math.max(12, Math.min(28, Math.pow(totalParticleCount, 0.4) * 5)) * zoom;

    // Draw Nucleus Glow
    renderables.push({
      type: 'nucleus',
      z: 0,
      draw: () => {
        const glow = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, nucleusRadius * 2);
        glow.addColorStop(0, 'rgba(59, 130, 246, 0.35)');
        glow.addColorStop(0.5, 'rgba(99, 102, 241, 0.15)');
        glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(centerX, centerY, nucleusRadius * 2, 0, Math.PI * 2);
        ctx.fill();
      },
    });

    // Generate individual 3D nucleon spheres
    const nucleonSeed = element.atomicNumber * 137;
    for (let i = 0; i < totalParticleCount; i++) {
      const isProton = i < protons;
      const phi = Math.acos(-1 + (2 * i) / totalParticleCount);
      const theta = Math.sqrt(totalParticleCount * Math.PI) * phi + nucleonSeed;

      // Slight thermal vibration animation
      const vib = Math.sin(t * 3 + i) * 1.5;
      const r = (nucleusRadius * 0.55 + vib);
      const nx = r * Math.sin(phi) * Math.cos(theta);
      const ny = r * Math.sin(phi) * Math.sin(theta);
      const nz = r * Math.cos(phi);

      const proj = project(nx, ny, nz);
      const sphereRadius = Math.max(3, 6 * proj.scale);

      renderables.push({
        type: 'nucleus',
        z: proj.z,
        draw: () => {
          ctx.beginPath();
          ctx.arc(proj.x, proj.y, sphereRadius, 0, Math.PI * 2);
          const grad = ctx.createRadialGradient(
            proj.x - sphereRadius * 0.3,
            proj.y - sphereRadius * 0.3,
            sphereRadius * 0.1,
            proj.x,
            proj.y,
            sphereRadius
          );
          if (isProton) {
            grad.addColorStop(0, '#fecdd3');
            grad.addColorStop(0.5, '#f43f5e');
            grad.addColorStop(1, '#9f1239');
          } else {
            grad.addColorStop(0, '#c7d2fe');
            grad.addColorStop(0.5, '#6366f1');
            grad.addColorStop(1, '#312e81');
          }
          ctx.fillStyle = grad;
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.4)';
          ctx.lineWidth = 0.5;
          ctx.stroke();
        },
      });
    }

    // --- 2. Electron Shells & Orbiting Electrons ---
    shellDist.forEach((eCount, shellIdx) => {
      const shellRadius = baseRadius + (shellIdx + 1) * 38 * zoom;
      const tilt = shellTilts.current[shellIdx] || { tiltX: 0, tiltZ: 0 };

      // Sample 3D orbit ring points
      const ringPoints: Array<{ x: number; y: number; z: number }> = [];
      const numSegments = 64;
      for (let s = 0; s <= numSegments; s++) {
        const angle = (s / numSegments) * Math.PI * 2;
        let rx = Math.cos(angle) * shellRadius;
        let ry = 0;
        let rz = Math.sin(angle) * shellRadius;

        if (viewMode === '3d') {
          // Apply 3D orbital tilt
          const y1 = ry * Math.cos(tilt.tiltX) - rz * Math.sin(tilt.tiltX);
          const z1 = ry * Math.sin(tilt.tiltX) + rz * Math.cos(tilt.tiltX);
          const x2 = rx * Math.cos(tilt.tiltZ) - y1 * Math.sin(tilt.tiltZ);
          const y2 = rx * Math.sin(tilt.tiltZ) + y1 * Math.cos(tilt.tiltZ);
          rx = x2;
          ry = y2;
          rz = z1;
        }

        const proj = project(rx, ry, rz);
        ringPoints.push({ x: proj.x, y: proj.y, z: proj.z });
      }

      // Average ring Z for depth sorting
      const avgZ = ringPoints.reduce((acc, p) => acc + p.z, 0) / ringPoints.length;

      // Draw Orbit Ring
      renderables.push({
        type: 'shell',
        z: avgZ - 0.1, // slightly behind electrons
        draw: () => {
          ctx.beginPath();
          ctx.moveTo(ringPoints[0].x, ringPoints[0].y);
          for (let i = 1; i < ringPoints.length; i++) {
            ctx.lineTo(ringPoints[i].x, ringPoints[i].y);
          }
          ctx.closePath();
          ctx.strokeStyle = `rgba(59, 130, 246, ${Math.max(0.15, 0.45 - shellIdx * 0.05)})`;
          ctx.lineWidth = Math.max(1, 1.5 * (100 / (100 + avgZ)));
          ctx.setLineDash([4, 4]);
          ctx.stroke();
          ctx.setLineDash([]);
        },
      });

      // --- Electrons on this shell ---
      const orbitSpeed = (0.8 / (shellIdx + 1)) * speed;
      for (let eIdx = 0; eIdx < eCount; eIdx++) {
        const eAngle = t * orbitSpeed + (eIdx / eCount) * Math.PI * 2;
        let ex = Math.cos(eAngle) * shellRadius;
        let ey = 0;
        let ez = Math.sin(eAngle) * shellRadius;

        if (viewMode === '3d') {
          const y1 = ey * Math.cos(tilt.tiltX) - ez * Math.sin(tilt.tiltX);
          const z1 = ey * Math.sin(tilt.tiltX) + ez * Math.cos(tilt.tiltX);
          const x2 = ex * Math.cos(tilt.tiltZ) - y1 * Math.sin(tilt.tiltZ);
          const y2 = ex * Math.sin(tilt.tiltZ) + y1 * Math.cos(tilt.tiltZ);
          ex = x2;
          ey = y2;
          ez = z1;
        }

        const proj = project(ex, ey, ez);
        const eRadius = Math.max(3, 5 * proj.scale);

        renderables.push({
          type: 'electron',
          z: proj.z,
          draw: () => {
            // Electron Trail / Glow
            const eGlow = ctx.createRadialGradient(proj.x, proj.y, 0, proj.x, proj.y, eRadius * 2.5);
            eGlow.addColorStop(0, 'rgba(251, 191, 36, 0.9)');
            eGlow.addColorStop(0.5, 'rgba(245, 158, 11, 0.4)');
            eGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = eGlow;
            ctx.beginPath();
            ctx.arc(proj.x, proj.y, eRadius * 2.5, 0, Math.PI * 2);
            ctx.fill();

            // Electron Solid Core
            ctx.beginPath();
            ctx.arc(proj.x, proj.y, eRadius, 0, Math.PI * 2);
            const eGrad = ctx.createRadialGradient(
              proj.x - eRadius * 0.3,
              proj.y - eRadius * 0.3,
              eRadius * 0.1,
              proj.x,
              proj.y,
              eRadius
            );
            eGrad.addColorStop(0, '#fef08a');
            eGrad.addColorStop(0.7, '#f59e0b');
            eGrad.addColorStop(1, '#b45309');
            ctx.fillStyle = eGrad;
            ctx.fill();
          },
        });
      }
    });

    // --- Z-Sort and Render All Objects ---
    renderables.sort((a, b) => b.z - a.z);
    renderables.forEach(r => r.draw());

    // Center Nucleus Symbol Label Overlay
    ctx.font = `bold ${Math.max(12, 14 * zoom)}px ui-sans-serif, system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(element.symbol, centerX, centerY);

  }, [element, zoom, rotX, rotY, viewMode, speed, protons, neutrons, shellDist]);

  // Animation Loop
  useEffect(() => {
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (isPlaying) {
        timeRef.current += dt;
        // Auto-rotation around Y axis when not dragging
        if (!isDragging && viewMode === '3d') {
          setRotY(prev => prev + dt * 0.15 * speed);
        }
      }

      render();
      animationFrameRef.current = requestAnimationFrame(loop);
    };

    animationFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying, isDragging, viewMode, speed, render]);

  // Mouse / Touch Interactivity for 3D Drag Rotation
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setLastMouse({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || viewMode !== '3d') return;
    const dx = e.clientX - lastMouse.x;
    const dy = e.clientY - lastMouse.y;
    setRotY(prev => prev + dx * 0.008);
    setRotX(prev => Math.max(-1.2, Math.min(1.2, prev + dy * 0.008)));
    setLastMouse({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.1 : -0.1;
    setZoom(prev => Math.max(0.6, Math.min(2.0, prev + delta)));
  };

  return (
    <div className="relative w-full rounded-3xl bg-slate-950 border border-slate-800 shadow-2xl overflow-hidden flex flex-col justify-between">
      
      {/* Top Controls & Legend Header */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-slate-800 pointer-events-auto">
          <span className="text-xs font-bold text-white font-mono">{element.name} ({element.symbol})</span>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-semibold border border-blue-400/30">
            3D Atom Model
          </span>
        </div>

        {/* Legend */}
        <div className="hidden sm:flex items-center gap-3 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-slate-800 text-[10px] font-semibold text-slate-300 pointer-events-auto">
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500 inline-block" /> {protons} Protons (p⁺)
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-indigo-500 inline-block" /> {neutrons} Neutrons (n⁰)
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400 inline-block" /> {protons} Electrons (e⁻)
          </span>
        </div>
      </div>

      {/* Interactive 3D Canvas */}
      <div
        className={`w-full ${height} cursor-grab active:cursor-grabbing relative flex items-center justify-center`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
      >
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Bottom Control Toolbar */}
      {showControls && (
        <div className="p-3 bg-slate-900/90 backdrop-blur-md border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs z-20">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsPlaying(!isPlaying)}
              className="text-slate-300 hover:text-white rounded-xl"
            >
              {isPlaying ? <Pause className="h-4 w-4 mr-1" /> : <Play className="h-4 w-4 mr-1" />}
              {isPlaying ? 'Pause' : 'Rotate'}
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => setViewMode(prev => (prev === '3d' ? '2d' : '3d'))}
              className="text-slate-300 hover:text-white rounded-xl"
            >
              <Eye className="h-4 w-4 mr-1 text-cyan-400" />
              Mode: <span className="font-bold uppercase text-white ml-1">{viewMode}</span>
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => { setZoom(1); setRotX(0.4); setRotY(0.6); }}
              className="text-slate-300 hover:text-white rounded-xl"
              title="Reset View"
            >
              <RotateCcw className="h-4 w-4 mr-1" /> Reset
            </Button>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setZoom(prev => Math.max(0.6, prev - 0.15))}
                className="h-8 w-8 text-slate-400 hover:text-white rounded-lg"
              >
                <ZoomOut className="h-4 w-4" />
              </Button>
              <span className="text-[10px] font-mono text-slate-400">{Math.round(zoom * 100)}%</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setZoom(prev => Math.min(2.0, prev + 0.15))}
                className="h-8 w-8 text-slate-400 hover:text-white rounded-lg"
              >
                <ZoomIn className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center gap-1.5 pl-2 border-l border-slate-800">
              <span className="text-[10px] text-slate-400">Speed:</span>
              {[0.5, 1, 2].map(s => (
                <button
                  key={s}
                  onClick={() => setSpeed(s)}
                  className={`px-2 py-0.5 text-[10px] font-mono rounded-md border transition-all ${
                    speed === s
                      ? 'bg-blue-600 border-blue-500 text-white font-bold'
                      : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
