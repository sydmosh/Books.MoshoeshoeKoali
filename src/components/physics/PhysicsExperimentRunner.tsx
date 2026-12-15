'use client';

import { useState } from 'react';
import { PhysicsExperiment, MarkingSubmission, ObservationColumn } from '@/types/physics-lab';
import { getEquipmentForExperiment, markExperiment } from '@/lib/physics-db';
import PhysicsVirtualLab from './PhysicsVirtualLab';
import { Button } from '@/components/ui/button';
import {
  ShieldAlert,
  FlaskConical,
  BookOpen,
  HelpCircle,
  LineChart,
  ClipboardCheck,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';

const STEPS = [
  { key: 'intro', label: 'Introduction', icon: BookOpen },
  { key: 'safety', label: 'Safety', icon: ShieldAlert },
  { key: 'equipment', label: 'Equipment', icon: FlaskConical },
  { key: 'theory', label: 'Theory', icon: BookOpen },
  { key: 'prediction', label: 'Prediction', icon: HelpCircle },
  { key: 'experiment', label: 'Virtual/Physical Lab', icon: FlaskConical },
  { key: 'measurements', label: 'Measurements', icon: ClipboardCheck },
  { key: 'calculations', label: 'Calculations', icon: ClipboardCheck },
  { key: 'graph', label: 'Graph', icon: LineChart },
  { key: 'conclusion', label: 'Conclusion', icon: CheckCircle2 },
  { key: 'analysis', label: 'Analysis', icon: HelpCircle },
  { key: 'assessment', label: 'Assessment', icon: ClipboardCheck },
];

export default function PhysicsExperimentRunner({ experiment }: { experiment: PhysicsExperiment }) {
  const [step, setStep] = useState(0);
  const equipment = getEquipmentForExperiment(experiment.slug);
  const [selectedEquip, setSelectedEquip] = useState<string | null>(null);

  const [prediction, setPrediction] = useState('');
  const [rows, setRows] = useState<Record<string, string>[]>([]);
  const [calculations, setCalculations] = useState('');
  const [conclusion, setConclusion] = useState('');
  const [graphDone, setGraphDone] = useState(false);
  const [xKey, setXKey] = useState(experiment.observationTable[0]?.key ?? '');
  const [yKey, setYKey] = useState(experiment.observationTable[1]?.key ?? '');
  const [repeats, setRepeats] = useState(0);

  const [result, setResult] = useState<ReturnType<typeof markExperiment> | null>(null);

  const editableCols = experiment.observationTable;
  const numericCols = editableCols.filter((c) => c.key !== 'trial');

  function addRow() {
    setRows((prev) => [...prev, Object.fromEntries(editableCols.map((c) => [c.key, c.key === 'trial' ? `${prev.length + 1}` : '']))]);
  }

  function setCell(key: string, idx: number, value: string) {
    setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, [key]: value } : r)));
  }

  function runAssessment() {
    const s: MarkingSubmission = {
      aim: experiment.objective,
      variables: experiment.variables.map((v) => `${v.name} (${v.type})`).join('; '),
      apparatus: equipment.map((e) => e.name).join(', '),
      method: experiment.procedure.map((p) => p.instruction).join(' '),
      safety: experiment.safetyPrecautions.map((s) => s.precaution).join(' '),
      measurementRows: rows.map((r) => r as Record<string, string | number>),
      calculations,
      graphDone,
      conclusion,
      evaluation: conclusion,
      improvements: '',
      repeats,
    };
    setResult(markExperiment(experiment, s));
  }

  const StepIcon = STEPS[step].icon;

  return (
    <div className="space-y-6">
      {/* Stepper */}
      <div className="flex flex-wrap gap-1.5">
        {STEPS.map((s, i) => {
          const Icon = s.icon;
          const active = i === step;
          const done = i < step;
          return (
            <button
              key={s.key}
              onClick={() => setStep(i)}
              className={`flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-[11px] font-semibold transition-all ${
                active
                  ? 'bg-blue-600 text-white'
                  : done
                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'
                    : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {s.label}
            </button>
          );
        })}
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex items-center gap-3">
          <div className="rounded-2xl bg-blue-600/10 p-2.5 text-blue-600 dark:text-blue-400">
            <StepIcon className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">{STEPS[step].label}</h2>
            <p className="text-xs text-slate-500">{experiment.name}</p>
          </div>
          <span
            className={`ml-auto rounded-full px-3 py-1 text-[10px] font-bold ${
              experiment.syllabus.officialStatus === 'ECOL Prescribed'
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                : 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
            }`}
          >
            {experiment.syllabus.officialStatus}
          </span>
        </div>

        {/* Step content */}
        {step === 0 && (
          <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
            <p><span className="font-semibold">Topic:</span> {experiment.topic} → {experiment.subTopic}</p>
            <p><span className="font-semibold">Objective:</span> {experiment.objective}</p>
            <p><span className="font-semibold">Learning outcome:</span> {experiment.learningOutcome}</p>
            <p><span className="font-semibold">Syllabus:</span> {experiment.syllabus.topicReference} ({experiment.syllabus.syllabusVersion})</p>
            <p><span className="font-semibold">Estimated time:</span> {experiment.estimatedDuration} min · <span className="font-semibold">Difficulty:</span> {experiment.difficulty}</p>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-3">
            <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
              <div className="flex items-center gap-2 font-bold"><ShieldAlert className="h-4 w-4" /> Read before you begin</div>
            </div>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {experiment.safetyPrecautions.map((s, i) => (
                <li key={i} className="flex gap-2">
                  <span className="rounded bg-slate-200 px-2 text-[10px] font-bold uppercase text-slate-600 dark:bg-slate-700 dark:text-slate-300">{s.risk}</span>
                  <span>{s.precaution}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {equipment.map((e) => (
                <button
                  key={e.id}
                  onClick={() => setSelectedEquip(e.id === selectedEquip ? null : e.id)}
                  className={`rounded-xl border p-3 text-left text-xs font-semibold transition-all ${
                    selectedEquip === e.id
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30'
                      : 'border-slate-200 hover:border-blue-400 dark:border-slate-700'
                  }`}
                >
                  {e.name}
                </button>
              ))}
            </div>
            {selectedEquip && (() => {
              const e = equipment.find((x) => x.id === selectedEquip)!;
              return (
                <div className="rounded-2xl bg-slate-100 p-4 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  <p className="font-bold">{e.name} <span className="font-normal text-slate-400">· {e.unit}</span></p>
                  <p className="mt-1"><span className="font-semibold">Function:</span> {e.function}</p>
                  <p><span className="font-semibold">Correct use:</span> {e.correctUsage}</p>
                  <p><span className="font-semibold">Safety:</span> {e.safetyInformation}</p>
                </div>
              );
            })()}
          </div>
        )}

        {step === 3 && (
          <div className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <p className="whitespace-pre-wrap">{experiment.theory}</p>
            <p className="mt-2 rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
              <span className="font-semibold">Calculation:</span> {experiment.calculationMethod}
            </p>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-3">
            <textarea
              value={prediction}
              onChange={(e) => setPrediction(e.target.value)}
              placeholder="Predict the expected outcome of this experiment..."
              className="min-h-[100px] w-full rounded-xl border border-slate-300 p-3 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
            <p className="text-xs text-slate-500">{experiment.hypothesis}</p>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-3">
            <PhysicsVirtualLab config={experiment.virtualLab} />
            {experiment.experimentType !== 'Virtual Lab' && (
              <p className="text-sm text-slate-600 dark:text-slate-400">{experiment.physicalLab}</p>
            )}
          </div>
        )}

        {step === 6 && (
          <div className="space-y-3">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="text-slate-500">
                  <tr>
                    {editableCols.map((c) => (
                      <th key={c.key} className="p-2">{c.label} ({c.unit})</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.length === 0 && (
                    <tr><td colSpan={editableCols.length} className="p-3 text-slate-400">No rows yet — add a trial below.</td></tr>
                  )}
                  {rows.map((r, i) => (
                    <tr key={i} className="border-t border-slate-200 dark:border-slate-800">
                      {editableCols.map((c) => (
                        <td key={c.key} className="p-1">
                          <input
                            value={r[c.key] ?? ''}
                            onChange={(e) => setCell(c.key, i, e.target.value)}
                            className="w-20 rounded border border-slate-300 px-2 py-1 font-mono text-xs dark:border-slate-700 dark:bg-slate-800"
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center gap-3">
              <Button size="sm" variant="outline" onClick={addRow}>+ Add Trial</Button>
              <label className="text-xs text-slate-500">Repeat readings taken: {repeats}</label>
              <input type="number" min={0} max={10} value={repeats} onChange={(e) => setRepeats(parseInt(e.target.value) || 0)} className="w-16 rounded border border-slate-300 px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800" />
            </div>
          </div>
        )}

        {step === 7 && (
          <div className="space-y-3">
            <textarea
              value={calculations}
              onChange={(e) => setCalculations(e.target.value)}
              placeholder="Show your working: formula, substitution with units, final answer..."
              className="min-h-[120px] w-full rounded-xl border border-slate-300 p-3 text-sm font-mono dark:border-slate-700 dark:bg-slate-800"
            />
            <p className="text-xs text-slate-500">
              Method to check: {experiment.calculationMethod}. Remember to include units in every line.
            </p>
          </div>
        )}

        {step === 8 && (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-3 text-xs">
              <label>X axis:
                <select value={xKey} onChange={(e) => setXKey(e.target.value)} className="ml-1 rounded border border-slate-300 px-2 py-1 dark:border-slate-700 dark:bg-slate-800">
                  {numericCols.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
                </select>
              </label>
              <label>Y axis:
                <select value={yKey} onChange={(e) => setYKey(e.target.value)} className="ml-1 rounded border border-slate-300 px-2 py-1 dark:border-slate-700 dark:bg-slate-800">
                  {numericCols.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
                </select>
              </label>
              <Button size="sm" variant="outline" onClick={() => setGraphDone(true)}>Mark graph plotted</Button>
            </div>
            <GraphPlot rows={rows} xKey={xKey} yKey={yKey} xLabel={labelOf(editableCols, xKey)} yLabel={labelOf(editableCols, yKey)} />
          </div>
        )}

        {step === 9 && (
          <div className="space-y-3">
            <textarea
              value={conclusion}
              onChange={(e) => setConclusion(e.target.value)}
              placeholder="Write a conclusion based on your results and the aim..."
              className="min-h-[100px] w-full rounded-xl border border-slate-300 p-3 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
            <p className="text-xs text-slate-500">{experiment.conclusionRequirements}</p>
          </div>
        )}

        {step === 10 && (
          <div className="space-y-3">
            <h3 className="text-sm font-bold">Analysis Questions</h3>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {experiment.analysisQuestions.map((q, i) => (
                <li key={i} className="rounded-xl bg-slate-100 p-3 dark:bg-slate-800">{i + 1}. {q}</li>
              ))}
            </ul>
            <h3 className="pt-2 text-sm font-bold">ECOL Exam-style Questions</h3>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {experiment.examQuestions.map((q, i) => (
                <li key={i} className="rounded-xl border border-slate-200 p-3 dark:border-slate-700">{i + 1}. {q}</li>
              ))}
            </ul>
          </div>
        )}

        {step === 11 && (
          <div className="space-y-4">
            {!result ? (
              <Button onClick={runAssessment} className="w-full">Submit for Automatic Marking</Button>
            ) : (
              <div className="space-y-4">
                <div className="rounded-2xl bg-blue-600 p-5 text-center text-white">
                  <div className="text-3xl font-black">Practical Mark: {result.percentage}%</div>
                  <div className="text-xs opacity-90">{result.totalMarks} / {result.maxMarks} marks</div>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {result.breakdown.map((b) => (
                    <div key={b.section} className="rounded-xl bg-slate-100 p-3 text-xs dark:bg-slate-800">
                      <div className="flex justify-between font-semibold"><span>{b.section}</span><span className="font-mono">{b.awarded}/{b.max}</span></div>
                      <div className="mt-1 text-slate-500">{b.feedback}</div>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-300">
                    <div className="font-bold">Strengths</div>
                    <ul className="mt-1 list-disc pl-4">{result.strengths.map((s, i) => <li key={i}>{s}</li>)}</ul>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-300">
                    <div className="font-bold">To improve</div>
                    <ul className="mt-1 list-disc pl-4">{result.weaknesses.map((s, i) => <li key={i}>{s}</li>)}</ul>
                  </div>
                </div>
                {result.recommendedSlug && (
                  <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-sm text-blue-800 dark:border-blue-900/50 dark:bg-blue-950/30 dark:text-blue-300">
                    Recommended next experiment: <a href={`/education/physics/experiments/${result.recommendedSlug}`} className="font-bold underline">{result.recommendedSlug}</a>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="sm" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
          <ArrowLeft className="mr-1 h-4 w-4" /> Back
        </Button>
        <span className="text-xs text-slate-400">Step {step + 1} / {STEPS.length}</span>
        <Button variant="ghost" size="sm" onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))} disabled={step === STEPS.length - 1}>
          Next <ArrowRight className="ml-1 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

function labelOf(cols: ObservationColumn[], key: string): string {
  return cols.find((c) => c.key === key)?.label ?? key;
}

function GraphPlot({ rows, xKey, yKey, xLabel, yLabel }: { rows: Record<string, string>[]; xKey: string; yKey: string; xLabel: string; yLabel: string }) {
  const pts = rows
    .map((r) => ({ x: parseFloat(r[xKey]), y: parseFloat(r[yKey]) }))
    .filter((p) => !isNaN(p.x) && !isNaN(p.y));
  if (pts.length < 2) {
    return <p className="text-xs text-slate-500">Add at least two numeric rows to plot the graph.</p>;
  }
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const W = 320, H = 200, pad = 30;
  const sx = (x: number) => pad + ((x - minX) / (maxX - minX || 1)) * (W - 2 * pad);
  const sy = (y: number) => H - pad - ((y - minY) / (maxY - minY || 1)) * (H - 2 * pad);

  // Best-fit line (least squares)
  const n = pts.length;
  const mx = xs.reduce((a, b) => a + b, 0) / n;
  const my = ys.reduce((a, b) => a + b, 0) / n;
  const num = pts.reduce((a, p) => a + (p.x - mx) * (p.y - my), 0);
  const den = pts.reduce((a, p) => a + (p.x - mx) ** 2, 0);
  const m = den ? num / den : 0;
  const c = my - m * mx;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-sm rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      <line x1={pad} y1={H - pad} x2={W - pad} y2={H - pad} stroke="#94a3b8" />
      <line x1={pad} y1={pad} x2={pad} y2={H - pad} stroke="#94a3b8" />
      {pts.map((p, i) => (
        <circle key={i} cx={sx(p.x)} cy={sy(p.y)} r={3} fill="#3b82f6" />
      ))}
      <line x1={sx(minX)} y1={sy(m * minX + c)} x2={sx(maxX)} y2={sy(m * maxX + c)} stroke="#ef4444" strokeWidth={1.5} />
      <text x={W / 2} y={H - 6} fontSize={9} fill="#64748b" textAnchor="middle">{xLabel}</text>
      <text x={10} y={H / 2} fontSize={9} fill="#64748b" transform={`rotate(-90 10 ${H / 2})`} textAnchor="middle">{yLabel}</text>
      <text x={W - pad} y={H - pad + 12} fontSize={8} fill="#10b981">gradient ≈ {m.toFixed(2)}</text>
    </svg>
  );
}
