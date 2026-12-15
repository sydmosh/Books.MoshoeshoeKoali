'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BiologyExperiment, BiologyMarkingSubmission } from '@/types/biology-lab';
import { getBiologyEquipmentForExperiment, markBiologyExperiment } from '@/lib/biology-db';
import BiologyVirtualLab from './BiologyVirtualLab';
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
  Microscope,
  Leaf,
} from 'lucide-react';

const STEPS = [
  { key: 'intro', label: 'Introduction', icon: BookOpen },
  { key: 'safety', label: 'Safety', icon: ShieldAlert },
  { key: 'equipment', label: 'Equipment', icon: FlaskConical },
  { key: 'materials', label: 'Specimens', icon: Leaf },
  { key: 'theory', label: 'Theory', icon: BookOpen },
  { key: 'prediction', label: 'Prediction', icon: HelpCircle },
  { key: 'variables', label: 'Variables', icon: HelpCircle },
  { key: 'procedure', label: 'Procedure + Lab', icon: Microscope },
  { key: 'observation', label: 'Observation', icon: ClipboardCheck },
  { key: 'data', label: 'Data Collection', icon: ClipboardCheck },
  { key: 'calculations', label: 'Calculations', icon: ClipboardCheck },
  { key: 'graph', label: 'Graph', icon: LineChart },
  { key: 'analysis', label: 'Analysis', icon: HelpCircle },
  { key: 'conclusion', label: 'Conclusion', icon: CheckCircle2 },
  { key: 'evaluation', label: 'Evaluation', icon: HelpCircle },
  { key: 'assessment', label: 'Assessment', icon: ClipboardCheck },
];

export default function BiologyExperimentRunner({ experiment }: { experiment: BiologyExperiment }) {
  const [step, setStep] = useState(0);
  const equipment = getBiologyEquipmentForExperiment(experiment.slug);
  const [selectedEquip, setSelectedEquip] = useState<string | null>(null);

  const [prediction, setPrediction] = useState('');
  const [indVar, setIndVar] = useState('');
  const [depVar, setDepVar] = useState('');
  const [conVar, setConVar] = useState('');
  const [rows, setRows] = useState<Record<string, string>[]>([]);
  const [calculations, setCalculations] = useState('');
  const [conclusion, setConclusion] = useState('');
  const [evaluation, setEvaluation] = useState('');
  const [graphDone, setGraphDone] = useState(false);
  const [xKey, setXKey] = useState(experiment.observationTable[0]?.key ?? '');
  const [yKey, setYKey] = useState(experiment.observationTable[1]?.key ?? '');

  const [result, setResult] = useState<ReturnType<typeof markBiologyExperiment> | null>(null);

  const editableCols = experiment.observationTable;
  const numericCols = editableCols.filter((c) => c.unit !== '-');

  function addRow() {
    setRows((prev) => [...prev, Object.fromEntries(editableCols.map((c) => [c.key, c.key === 'trial' ? `${prev.length + 1}` : '']))]);
  }
  function setCell(key: string, idx: number, value: string) {
    setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, [key]: value } : r)));
  }

  function submit() {
    const submission: BiologyMarkingSubmission = {
      prediction,
      variables: { independent: indVar, dependent: depVar, controlled: conVar },
      rows,
      calculations,
      conclusion,
      evaluation,
      graphDrawn: graphDone,
    };
    setResult(markBiologyExperiment(experiment, submission));
  }

  const points = rows
    .map((r) => ({ x: parseFloat(r[xKey]), y: parseFloat(r[yKey]) }))
    .filter((p) => !isNaN(p.x) && !isNaN(p.y));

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
              className={`flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                active
                  ? 'bg-emerald-600 text-white'
                  : done
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : 'bg-slate-100 text-slate-500 dark:bg-slate-800'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{s.label}</span>
            </button>
          );
        })}
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        {/* STEP 1 — Introduction */}
        {step === 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100">{experiment.name}</h2>
            <div className="flex flex-wrap gap-2 text-xs">
              <Badge>{experiment.topic}</Badge>
              <Badge>{experiment.subTopic}</Badge>
              <Badge>{experiment.difficulty}</Badge>
              <Badge>~{experiment.estimatedDuration} min</Badge>
              <Badge>{experiment.isVirtual ? 'Virtual' : experiment.experimentType}</Badge>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">{experiment.learningOutcome}</p>
            <div className="rounded-xl bg-slate-100 p-3 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              <span className="font-semibold">Syllabus: </span>
              {experiment.syllabus.topicReference} · {experiment.syllabus.officialStatus} · verified {experiment.syllabus.lastVerified}
            </div>
          </div>
        )}

        {/* STEP 2 — Safety */}
        {step === 1 && (
          <Section icon={ShieldAlert} title="Safety Precautions" color="text-red-500">
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {experiment.safetyPrecautions.map((s, i) => (
                <li key={i} className="flex gap-2">
                  <span className="rounded bg-red-500/10 px-2 py-0.5 text-[10px] font-bold text-red-600">{s.risk}</span>
                  <span>{s.precaution}</span>
                </li>
              ))}
            </ul>
            {experiment.ethicalNotes && (
              <p className="mt-3 rounded-xl bg-amber-500/10 p-3 text-xs text-amber-700 dark:text-amber-300">
                <span className="font-semibold">Ethics: </span>{experiment.ethicalNotes}
              </p>
            )}
          </Section>
        )}

        {/* STEP 3 — Equipment */}
        {step === 2 && (
          <Section icon={FlaskConical} title="Equipment" color="text-emerald-500">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {equipment.map((e) => (
                <button
                  key={e.id}
                  onClick={() => setSelectedEquip(selectedEquip === e.id ? null : e.id)}
                  className={`rounded-xl border p-3 text-left text-sm transition-colors ${
                    selectedEquip === e.id ? 'border-emerald-500 bg-emerald-500/10' : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <p className="font-semibold text-slate-900 dark:text-slate-100">{e.name}</p>
                  {selectedEquip === e.id && <p className="mt-1 text-xs text-slate-500">{e.function} · {e.safety}</p>}
                </button>
              ))}
            </div>
          </Section>
        )}

        {/* STEP 4 — Materials / Specimens */}
        {step === 3 && (
          <Section icon={Leaf} title="Materials & Specimens" color="text-emerald-500">
            <ul className="list-inside list-disc space-y-1 text-sm text-slate-600 dark:text-slate-300">
              {experiment.materials.map((m, i) => <li key={i}>{m}</li>)}
            </ul>
          </Section>
        )}

        {/* STEP 5 — Theory */}
        {step === 4 && (
          <Section icon={BookOpen} title="Theory" color="text-emerald-500">
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{experiment.theory}</p>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300"><span className="font-semibold">Objective: </span>{experiment.objective}</p>
          </Section>
        )}

        {/* STEP 6 — Prediction */}
        {step === 5 && (
          <Section icon={HelpCircle} title="Prediction" color="text-emerald-500">
            <p className="text-sm text-slate-600 dark:text-slate-300">Hypothesis: {experiment.hypothesis}</p>
            <textarea
              value={prediction}
              onChange={(e) => setPrediction(e.target.value)}
              placeholder="Predict what you expect to observe and why…"
              className="mt-3 w-full rounded-xl border border-slate-300 p-3 text-sm dark:border-slate-700 dark:bg-slate-800"
              rows={3}
            />
          </Section>
        )}

        {/* STEP 7 — Variables */}
        {step === 6 && (
          <Section icon={HelpCircle} title="Variables" color="text-emerald-500">
            <div className="space-y-3">
              <VarInput label="Independent variable" value={indVar} onChange={setIndVar} />
              <VarInput label="Dependent variable" value={depVar} onChange={setDepVar} />
              <VarInput label="Controlled variables" value={conVar} onChange={setConVar} />
            </div>
            <div className="mt-4 rounded-xl bg-slate-100 p-3 text-xs text-slate-500 dark:bg-slate-800">
              {experiment.variables.map((v, i) => <div key={i}>• <span className="font-semibold">{v.type}:</span> {v.name} — {v.description}</div>)}
            </div>
          </Section>
        )}

        {/* STEP 8 — Procedure + Virtual Lab */}
        {step === 7 && (
          <Section icon={Microscope} title="Procedure & Virtual Laboratory" color="text-emerald-500">
            <ol className="list-inside list-decimal space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {experiment.procedure.map((p) => <li key={p.order}>{p.instruction}</li>)}
            </ol>
            <div className="mt-4">
              <BiologyVirtualLab config={experiment.virtualLab} />
            </div>
          </Section>
        )}

        {/* STEP 9 — Observation */}
        {step === 8 && (
          <Section icon={ClipboardCheck} title="Observation" color="text-emerald-500">
            <p className="text-sm text-slate-600 dark:text-slate-300">{experiment.expectedResults}</p>
            <p className="mt-2 text-xs text-slate-500">Record what you actually observe in the Data Collection step.</p>
          </Section>
        )}

        {/* STEP 10 — Data Collection */}
        {step === 9 && (
          <Section icon={ClipboardCheck} title="Data Collection" color="text-emerald-500">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="text-slate-500">
                  <tr>
                    {editableCols.map((c) => <th key={c.key} className="p-2">{c.label} ({c.unit})</th>)}
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, idx) => (
                    <tr key={idx} className="border-t border-slate-200 dark:border-slate-800">
                      {editableCols.map((c) => (
                        <td key={c.key} className="p-1">
                          <input
                            value={r[c.key]}
                            onChange={(e) => setCell(c.key, idx, e.target.value)}
                            className="w-24 rounded border border-slate-300 px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
                          />
                        </td>
                      ))}
                      <td><button onClick={() => setRows(rows.filter((_, i) => i !== idx))} className="px-2 text-red-500">×</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Button onClick={addRow} size="sm" className="mt-3 bg-emerald-600 hover:bg-emerald-500">+ Add row</Button>
          </Section>
        )}

        {/* STEP 11 — Calculations */}
        {step === 10 && (
          <Section icon={ClipboardCheck} title="Calculations" color="text-emerald-500">
            <p className="text-xs text-slate-500">{experiment.calculationMethod}</p>
            <textarea
              value={calculations}
              onChange={(e) => setCalculations(e.target.value)}
              placeholder="Show your calculations (mean, rate, percentage, magnification…)"
              className="mt-2 w-full rounded-xl border border-slate-300 p-3 text-sm dark:border-slate-700 dark:bg-slate-800"
              rows={4}
            />
          </Section>
        )}

        {/* STEP 12 — Graph */}
        {step === 11 && (
          <Section icon={LineChart} title="Graph" color="text-emerald-500">
            <p className="text-xs text-slate-500">{experiment.graphRequirements}</p>
            <div className="mt-2 flex flex-wrap gap-3 text-sm">
              <label className="flex items-center gap-2">X:
                <select value={xKey} onChange={(e) => setXKey(e.target.value)} className="rounded border border-slate-300 px-2 py-1 dark:border-slate-700 dark:bg-slate-800">
                  {numericCols.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
                </select>
              </label>
              <label className="flex items-center gap-2">Y:
                <select value={yKey} onChange={(e) => setYKey(e.target.value)} className="rounded border border-slate-300 px-2 py-1 dark:border-slate-700 dark:bg-slate-800">
                  {numericCols.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
                </select>
              </label>
            </div>
            {points.length >= 2 ? (
              <GraphPlot points={points} xLabel={xKey} yLabel={yKey} />
            ) : (
              <p className="mt-3 text-xs text-slate-500">Enter at least two numeric rows to plot the graph.</p>
            )}
            <label className="mt-3 flex items-center gap-2 text-sm">
              <input type="checkbox" checked={graphDone} onChange={(e) => setGraphDone(e.target.checked)} /> I have drawn the required graph.
            </label>
          </Section>
        )}

        {/* STEP 13 — Analysis */}
        {step === 12 && (
          <Section icon={HelpCircle} title="Analysis" color="text-emerald-500">
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {experiment.analysisQuestions.map((q, i) => <li key={i}>{i + 1}. {q}</li>)}
            </ul>
          </Section>
        )}

        {/* STEP 14 — Conclusion */}
        {step === 13 && (
          <Section icon={CheckCircle2} title="Conclusion" color="text-emerald-500">
            <p className="text-xs text-slate-500">{experiment.conclusionRequirements}</p>
            <textarea
              value={conclusion}
              onChange={(e) => setConclusion(e.target.value)}
              placeholder="Write a scientific conclusion…"
              className="mt-2 w-full rounded-xl border border-slate-300 p-3 text-sm dark:border-slate-700 dark:bg-slate-800"
              rows={3}
            />
          </Section>
        )}

        {/* STEP 15 — Evaluation */}
        {step === 14 && (
          <Section icon={HelpCircle} title="Evaluation" color="text-emerald-500">
            <ul className="mb-2 space-y-1 text-sm text-slate-600 dark:text-slate-300">
              {experiment.evaluationPrompts.map((q, i) => <li key={i}>• {q}</li>)}
            </ul>
            <textarea
              value={evaluation}
              onChange={(e) => setEvaluation(e.target.value)}
              placeholder="Identify errors, limitations, anomalies and improvements…"
              className="w-full rounded-xl border border-slate-300 p-3 text-sm dark:border-slate-700 dark:bg-slate-800"
              rows={3}
            />
          </Section>
        )}

        {/* STEP 16 — Assessment */}
        {step === 15 && (
          <Section icon={ClipboardCheck} title="Assessment" color="text-emerald-500">
            {!result ? (
              <div className="space-y-3">
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Submit your practical to receive an automatic score across planning, execution, data handling and reasoning.
                </p>
                <Button onClick={submit} className="bg-emerald-600 hover:bg-emerald-500">Submit for marking</Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-4xl font-black text-emerald-600">{result.percentage}%</div>
                  <div className="text-xs text-slate-500">{result.totalMarks} marks available</div>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <ScoreBar label="Planning" v={result.strands.planning} />
                  <ScoreBar label="Execution" v={result.strands.execution} />
                  <ScoreBar label="Data handling" v={result.strands.dataHandling} />
                  <ScoreBar label="Reasoning" v={result.strands.reasoning} />
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-emerald-500/10 p-3 text-xs"><p className="font-semibold text-emerald-700 dark:text-emerald-300">Strengths</p><ul className="list-disc list-inside">{result.strengths.map((s, i) => <li key={i}>{s}</li>)}</ul></div>
                  <div className="rounded-xl bg-amber-500/10 p-3 text-xs"><p className="font-semibold text-amber-700 dark:text-amber-300">To improve</p><ul className="list-disc list-inside">{result.weaknesses.map((s, i) => <li key={i}>{s}</li>)}</ul></div>
                </div>
                {result.recommendedSlug && (
                  <Link href={`/education/biology/experiments/${result.recommendedSlug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-600 hover:underline">
                    Recommended next: {result.recommendedSlug} <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            )}
          </Section>
        )}

        {/* Navigation */}
        <div className="mt-6 flex items-center justify-between">
          <Button variant="ghost" size="sm" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
            <ArrowLeft className="mr-1 h-4 w-4" /> Back
          </Button>
          {step < STEPS.length - 1 && (
            <Button size="sm" className="bg-emerald-600 hover:bg-emerald-500" onClick={() => setStep((s) => s + 1)}>
              Next <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">{children}</span>;
}

function Section({ icon: Icon, title, color, children }: { icon: any; title: string; color: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <h3 className={`flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-slate-100`}>
        <Icon className={`h-5 w-5 ${color}`} /> {title}
      </h3>
      {children}
    </div>
  );
}

function VarInput({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">{label}</label>
      <input value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 p-2 text-sm dark:border-slate-700 dark:bg-slate-800" />
    </div>
  );
}

function ScoreBar({ label, v }: { label: string; v: number }) {
  return (
    <div className="rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
      <div className="flex justify-between text-xs font-semibold"><span>{label}</span><span className="font-mono">{v}</span></div>
      <div className="mt-1 h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700"><div className="h-full rounded-full bg-emerald-500" style={{ width: `${Math.min(100, v)}%` }} /></div>
    </div>
  );
}

function GraphPlot({ points, xLabel, yLabel }: { points: { x: number; y: number }[]; xLabel: string; yLabel: string }) {
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const pad = 30;
  const W = 320, H = 220;
  const sx = (x: number) => pad + ((x - minX) / (maxX - minX || 1)) * (W - 2 * pad);
  const sy = (y: number) => H - pad - ((y - minY) / (maxY - minY || 1)) * (H - 2 * pad);
  // least squares best-fit
  const n = points.length;
  const mx = xs.reduce((a, b) => a + b, 0) / n;
  const my = ys.reduce((a, b) => a + b, 0) / n;
  const num = points.reduce((a, p) => a + (p.x - mx) * (p.y - my), 0);
  const den = points.reduce((a, p) => a + (p.x - mx) ** 2, 0) || 1;
  const m = num / den;
  const c = my - m * mx;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full max-w-md rounded-xl bg-slate-50 dark:bg-slate-800">
      <line x1={pad} y1={H - pad} x2={W - pad} y2={H - pad} stroke="currentColor" className="text-slate-400" />
      <line x1={pad} y1={pad} x2={pad} y2={H - pad} stroke="currentColor" className="text-slate-400" />
      <text x={W / 2} y={H - 6} fontSize={9} textAnchor="middle" className="fill-slate-500">{xLabel}</text>
      <text x={10} y={H / 2} fontSize={9} textAnchor="middle" transform={`rotate(-90 10 ${H / 2})`} className="fill-slate-500">{yLabel}</text>
      {points.map((p, i) => <circle key={i} cx={sx(p.x)} cy={sy(p.y)} r={3} className="fill-emerald-500" />)}
      <line x1={sx(minX)} y1={sy(m * minX + c)} x2={sx(maxX)} y2={sy(m * maxX + c)} stroke="#10b981" strokeWidth={1.5} strokeDasharray="4 3" />
    </svg>
  );
}
