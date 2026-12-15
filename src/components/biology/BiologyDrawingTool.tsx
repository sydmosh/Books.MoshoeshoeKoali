'use client';

import { useState, useRef } from 'react';
import { Pencil, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Criterion {
  id: string;
  label: string;
}

const CRITERIA: Criterion[] = [
  { id: 'lines', label: 'Clear single lines' },
  { id: 'proportions', label: 'Correct proportions' },
  { id: 'labels', label: 'Correct labels' },
  { id: 'label-lines', label: 'Label lines (not crossed)' },
  { id: 'shading', label: 'No unnecessary shading' },
  { id: 'title', label: 'Appropriate title' },
  { id: 'scale', label: 'Magnification/scale stated' },
];

const STROKE_COLORS = ['#10b981', '#0f766e', '#1e3a8a', '#7c2d12', '#000000'];

export default function BiologyDrawingTool() {
  const [paths, setPaths] = useState<string[]>([]);
  const [current, setCurrent] = useState<string | null>(null);
  const [color, setColor] = useState(STROKE_COLORS[0]);
  const [stroke, setStroke] = useState(2);
  const [drawing, setDrawing] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const [met, setMet] = useState<Record<string, boolean>>(
    Object.fromEntries(CRITERIA.map((c) => [c.id, false]))
  );

  function pointFromEvent(e: React.PointerEvent<SVGSVGElement>): string {
    const svg = svgRef.current!;
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 400;
    const y = ((e.clientY - rect.top) / rect.height) * 300;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }

  function startDraw(e: React.PointerEvent<SVGSVGElement>) {
    setDrawing(true);
    setCurrent(pointFromEvent(e));
    (e.target as Element).setPointerCapture?.(e.pointerId);
  }

  function moveDraw(e: React.PointerEvent<SVGSVGElement>) {
    if (!drawing || current === null) return;
    setCurrent((prev) => (prev ? `${prev} ${pointFromEvent(e)}` : prev));
  }

  function endDraw() {
    if (drawing && current) {
      setPaths((prev) => [...prev, current]);
    }
    setDrawing(false);
    setCurrent(null);
  }

  function clear() {
    setPaths([]);
    setCurrent(null);
  }

  function toggleCriterion(id: string) {
    setMet((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const metList = CRITERIA.filter((c) => met[c.id]);
  const needList = CRITERIA.filter((c) => !met[c.id]);
  const metCount = metList.length;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
          <Pencil className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Scientific Drawing Tool</h2>
          <p className="text-xs text-slate-500">
            Draw your biological specimen and check it against the required drawing criteria (spec §10).
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_280px]">
        {/* Drawing surface */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              {STROKE_COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  aria-label={`Colour ${c}`}
                  className={`h-7 w-7 rounded-full border-2 ${
                    color === c ? 'border-emerald-500' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
              Stroke
              <input
                type="range"
                min={1}
                max={6}
                step={1}
                value={stroke}
                onChange={(e) => setStroke(parseInt(e.target.value))}
                className="w-24 accent-emerald-500"
              />
              <span className="font-mono text-emerald-600">{stroke}px</span>
            </label>
            <Button
              variant="outline"
              size="sm"
              className="border-rose-500 text-rose-600 hover:bg-rose-500/10 dark:text-rose-300"
              onClick={clear}
            >
              Clear
            </Button>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-300 bg-white dark:border-slate-700">
            <svg
              ref={svgRef}
              viewBox="0 0 400 300"
              className="h-[300px] w-full touch-none select-none bg-white dark:bg-slate-50"
              onPointerDown={startDraw}
              onPointerMove={moveDraw}
              onPointerUp={endDraw}
              onPointerLeave={endDraw}
            >
              {paths.map((pts, i) => (
                <polyline
                  key={i}
                  points={pts}
                  fill="none"
                  stroke={color}
                  strokeWidth={stroke}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
              {current && (
                <polyline
                  points={current}
                  fill="none"
                  stroke={color}
                  strokeWidth={stroke}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </svg>
          </div>
          <p className="text-xs text-slate-500">
            Draw freehand with your mouse, trackpad or finger. Use single, unbroken lines for clarity.
          </p>
        </div>

        {/* Checklist + submit */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <h3 className="mb-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
              Required drawing criteria
            </h3>
            <div className="space-y-2">
              {CRITERIA.map((c) => (
                <label
                  key={c.id}
                  className="flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-200"
                >
                  <input
                    type="checkbox"
                    checked={met[c.id]}
                    onChange={() => toggleCriterion(c.id)}
                    className="h-4 w-4 accent-emerald-500"
                  />
                  {c.label}
                </label>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              Submit for teacher marking ({metCount}/{CRITERIA.length})
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Your drawing is <strong>teacher-reviewed</strong> — it is <strong>not</strong> auto-graded by AI.
              The checklist below is a self-assessment only.
            </p>
            {metList.length > 0 && (
              <div className="mt-2">
                <div className="text-[11px] font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                  Criteria met
                </div>
                <ul className="mt-1 space-y-1">
                  {metList.map((c) => (
                    <li key={c.id} className="text-xs text-slate-700 dark:text-slate-200">
                      ✓ {c.label}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {needList.length > 0 && (
              <div className="mt-2">
                <div className="text-[11px] font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-300">
                  Needs work
                </div>
                <ul className="mt-1 space-y-1">
                  {needList.map((c) => (
                    <li key={c.id} className="text-xs text-slate-700 dark:text-slate-200">
                      • {c.label}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <Button
              variant="default"
              size="sm"
              className="mt-3 bg-emerald-600 hover:bg-emerald-500"
              disabled={paths.length === 0}
            >
              Hand in to teacher
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
