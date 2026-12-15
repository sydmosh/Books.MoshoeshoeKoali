'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Circle,
  ChevronRight,
  ChevronLeft,
  BookOpen,
  Clock,
  Target,
  Lightbulb,
  Library,
  FileText,
  GraduationCap,
  Trophy,
  BarChart3,
  ArrowDown,
} from 'lucide-react';
import { CISA_QUESTIONS } from '@/data/cisa';
import {
  LearningPath,
  LearningPathLesson,
  LearningPathModule,
  CISA_LEARNING_PATH_VISUALS,
  LearningPathVisual,
} from '@/data/cisa-learning-paths';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface FlatLesson {
  lesson: LearningPathLesson;
  moduleIndex: number;
  module: LearningPathModule;
  globalIndex: number;
}

interface ProgressSnapshot {
  completed: string[];
  current: string;
}

function createProgressStore(key: string) {
  let listeners: Array<() => void> = [];
  const DEFAULT = '{"completed":[],"current":""}';
  const getServerSnapshot = () => DEFAULT;
  const getSnapshot = () => {
    if (typeof window === 'undefined') return DEFAULT;
    return window.localStorage.getItem(key) ?? DEFAULT;
  };
  const subscribe = (cb: () => void) => {
    listeners.push(cb);
    return () => {
      listeners = listeners.filter(l => l !== cb);
    };
  };
  const set = (data: ProgressSnapshot) => {
    try {
      window.localStorage.setItem(key, JSON.stringify(data));
    } catch {
      /* ignore quota / privacy errors */
    }
    listeners.forEach(l => l());
  };
  return { subscribe, getSnapshot, getServerSnapshot, set };
}

export default function CisaLearningPath({ path }: { path: LearningPath }) {
  const storageKey = `cisa-lp-${path.domainId}`;
  const flat = useMemo<FlatLesson[]>(() => {
    const out: FlatLesson[] = [];
    path.modules.forEach((module, moduleIndex) => {
      module.lessons.forEach(lesson => {
        out.push({ lesson, module, moduleIndex, globalIndex: out.length });
      });
    });
    return out;
  }, [path]);

  const store = useMemo(() => createProgressStore(storageKey), [storageKey]);
  const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot);
  const saved = useMemo<ProgressSnapshot>(() => {
    try {
      const parsed = JSON.parse(snapshot) as Partial<ProgressSnapshot>;
      return {
        completed: Array.isArray(parsed.completed) ? parsed.completed : [],
        current: typeof parsed.current === 'string' ? parsed.current : '',
      };
    } catch {
      return { completed: [], current: '' };
    }
  }, [snapshot]);

  const completed = saved.completed;
  const currentId = saved.current || (flat[0]?.lesson.id ?? '');

  const update = (nextCompleted: string[], nextCurrent: string) => {
    store.set({ completed: nextCompleted, current: nextCurrent });
  };

  const current = flat.find(f => f.lesson.id === currentId) ?? flat[0];
  const total = flat.length;
  const doneCount = completed.length;
  const progress = total ? Math.round((doneCount / total) * 100) : 0;
  const allDone = doneCount >= total;

  function toggleComplete(id: string) {
    const next = completed.includes(id)
      ? completed.filter(c => c !== id)
      : [...completed, id];
    update(next, currentId);
  }

  function goTo(id: string) {
    update(completed, id);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function goNext() {
    if (current.globalIndex + 1 < flat.length) {
      goTo(flat[current.globalIndex + 1].lesson.id);
    }
  }
  function goPrev() {
    if (current.globalIndex - 1 >= 0) {
      goTo(flat[current.globalIndex - 1].lesson.id);
    }
  }

  if (!current) return null;

  return (
    <div className="space-y-6">
      {/* Progress banner */}
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/30">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
              Learning Path · Domain 1
            </p>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {path.title}
            </h2>
          </div>
          <div className="flex items-center gap-3 text-sm font-medium text-slate-600 dark:text-slate-300">
            <span className="flex items-center gap-1.5">
              <BookOpen className="h-4 w-4" /> {total} lessons
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4" /> {doneCount}/{total}
            </span>
          </div>
        </div>
        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-emerald-100 dark:bg-emerald-900/50">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-600"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
        {allDone && (
          <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
            <Trophy className="h-4 w-4" /> Path complete — you’ve covered all {total} lessons. Run a
            mock exam to confirm readiness.
          </p>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        {/* Sidebar */}
        <aside className="lg:sticky lg:top-24 lg:h-fit">
          <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            {path.modules.map((module, mi) => (
              <div key={module.id}>
                <p className="px-2 pb-2 text-[11px] font-bold uppercase tracking-wide text-slate-400">
                  {module.title}
                </p>
                <div className="space-y-1">
                  {module.lessons.map(lesson => {
                    const isActive = lesson.id === currentId;
                    const isDone = completed.includes(lesson.id);
                    return (
                      <button
                        key={lesson.id}
                        onClick={() => goTo(lesson.id)}
                        className={cn(
                          'flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-sm transition-colors',
                          isActive
                            ? 'bg-emerald-100 font-semibold text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200'
                            : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                        )}
                      >
                        {isDone ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <Circle className="h-4 w-4 shrink-0 text-slate-300 dark:text-slate-600" />
                        )}
                        <span className="flex-1 truncate">
                          {mi + 1}.{module.lessons.indexOf(lesson) + 1} {lesson.title}
                        </span>
                        <span className="shrink-0 text-[10px] text-slate-400">
                          {lesson.durationMin}m
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Lesson content */}
        <AnimatePresence mode="wait">
          <motion.article
            key={current.lesson.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
              <Badge variant="outline" className="text-[10px]">
                {current.module.title.split('·')[1]?.trim() ?? current.module.title}
              </Badge>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" /> {current.lesson.durationMin} min
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
              {current.lesson.title}
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
              {current.lesson.summary}
            </p>

            {/* Key points */}
            <Section icon={Target} title="Key Points" accent="emerald">
              <ul className="space-y-2.5">
                {current.lesson.keyPoints.map((kp, i) => (
                  <li key={i} className="flex gap-3 text-sm text-slate-700 dark:text-slate-300">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                    <span className="leading-relaxed">{kp}</span>
                  </li>
                ))}
              </ul>
            </Section>

            {/* Visuals: tables, diagrams, charts */}
            {(CISA_LEARNING_PATH_VISUALS[current.lesson.id] ?? []).length > 0 && (
              <Section icon={BarChart3} title="Tables, Diagrams & Charts" accent="emerald">
                <div className="space-y-6">
                  {(CISA_LEARNING_PATH_VISUALS[current.lesson.id] ?? []).map((visual, vi) => (
                    <VisualBlock key={vi} visual={visual} />
                  ))}
                </div>
              </Section>
            )}

            {/* Terminology */}
            {current.lesson.terminology && current.lesson.terminology.length > 0 && (
              <Section icon={Library} title="ISACA Terminology" accent="teal">
                <div className="grid gap-3 sm:grid-cols-2">
                  {current.lesson.terminology.map(t => (
                    <div
                      key={t.term}
                      className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
                    >
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{t.term}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                        {t.definition}
                      </p>
                    </div>
                  ))}
                </div>
              </Section>
            )}

            {/* Exam tips */}
            {current.lesson.examTips && current.lesson.examTips.length > 0 && (
              <Section icon={Lightbulb} title="Exam Tips" accent="amber">
                <ul className="space-y-2.5">
                  {current.lesson.examTips.map((tip, i) => (
                    <li key={i} className="flex gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                      <span className="leading-relaxed">{tip}</span>
                    </li>
                  ))}
                </ul>
              </Section>
            )}

            {/* References */}
            {current.lesson.references && current.lesson.references.length > 0 && (
              <Section icon={FileText} title="References" accent="slate">
                <ul className="space-y-1.5">
                  {current.lesson.references.map(ref => (
                    <li
                      key={ref}
                      className="text-xs text-slate-500 dark:text-slate-400"
                    >
                      · {ref}
                    </li>
                  ))}
                </ul>
              </Section>
            )}

            {/* Checkpoint */}
            {current.lesson.checkpointQuestionId && (
              <Checkpoint questionId={current.lesson.checkpointQuestionId} />
            )}

            {/* Controls */}
            <div className="mt-8 flex flex-col gap-3 border-t border-slate-200 pt-6 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
              <Button
                variant="outline"
                onClick={goPrev}
                disabled={current.globalIndex === 0}
              >
                <ChevronLeft className="mr-1.5 h-4 w-4" /> Previous
              </Button>

              <Button
                onClick={() => toggleComplete(current.lesson.id)}
                variant={completed.includes(current.lesson.id) ? 'secondary' : 'default'}
                className={cn(
                  !completed.includes(current.lesson.id) &&
                    'bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-500 hover:to-teal-500'
                )}
              >
                {completed.includes(current.lesson.id) ? (
                  <>
                    <CheckCircle2 className="mr-1.5 h-4 w-4" /> Completed
                  </>
                ) : (
                  <>
                    <GraduationCap className="mr-1.5 h-4 w-4" /> Mark complete
                  </>
                )}
              </Button>

              <Button
                onClick={goNext}
                disabled={current.globalIndex + 1 >= flat.length}
                className="bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-700"
              >
                Next <ChevronRight className="ml-1.5 h-4 w-4" />
              </Button>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Section({
  icon: Icon,
  title,
  accent,
  children,
}: {
  icon: typeof Target;
  title: string;
  accent: 'emerald' | 'teal' | 'amber' | 'slate';
  children: React.ReactNode;
}) {
  const colors: Record<string, string> = {
    emerald: 'text-emerald-600 dark:text-emerald-400',
    teal: 'text-teal-600 dark:text-teal-400',
    amber: 'text-amber-600 dark:text-amber-400',
    slate: 'text-slate-500 dark:text-slate-400',
  };
  return (
    <div className="mt-7">
      <h3
        className={cn(
          'mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wide',
          colors[accent]
        )}
      >
        <Icon className="h-4 w-4" /> {title}
      </h3>
      {children}
    </div>
  );
}

function Checkpoint({ questionId }: { questionId: string }) {
  const q = CISA_QUESTIONS.find(x => x.id === questionId);
  const [revealed, setRevealed] = useState(false);
  const [choice, setChoice] = useState<number | null>(null);

  if (!q) return null;
  const correct = choice === q.correctIndex;

  return (
    <div className="mt-7 rounded-3xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/20">
      <p className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
        <Target className="h-4 w-4" /> Module Checkpoint
      </p>
      <p className="text-[15px] font-medium text-slate-800 dark:text-slate-100">{q.question}</p>

      <div className="mt-4 space-y-2.5">
        {q.options.map((opt, i) => {
          let cls = 'border-slate-200 dark:border-slate-800 hover:border-emerald-400';
          let icon = null;
          if (revealed) {
            if (i === q.correctIndex) {
              cls = 'border-emerald-500 bg-emerald-100 dark:bg-emerald-900/30';
              icon = <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />;
            } else if (choice === i) {
              cls = 'border-rose-500 bg-rose-100 dark:bg-rose-900/30';
              icon = <Circle className="h-4 w-4 text-rose-600 dark:text-rose-400" />;
            } else {
              cls = 'border-slate-200 dark:border-slate-800 opacity-60';
            }
          }
          return (
            <button
              key={i}
              disabled={revealed}
              onClick={() => setChoice(i)}
              className={cn(
                'flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 text-left text-sm text-slate-800 transition-all disabled:cursor-default dark:text-slate-200',
                cls
              )}
            >
              <span className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  {String.fromCharCode(65 + i)}
                </span>
                {opt}
              </span>
              {icon}
            </button>
          );
        })}
      </div>

      {!revealed ? (
        <Button
          className="mt-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-500 hover:to-teal-500"
          onClick={() => setRevealed(true)}
          disabled={choice === null}
        >
          Check answer
        </Button>
      ) : (
        <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <p
            className={cn(
              'text-sm font-semibold',
              correct
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-rose-600 dark:text-rose-400'
            )}
          >
            {correct ? 'Correct!' : 'Not quite.'} The answer is{' '}
            {String.fromCharCode(65 + q.correctIndex)}.
          </p>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{q.explanation}</p>
        </div>
      )}
    </div>
  );
}

function VisualBlock({ visual }: { visual: LearningPathVisual }) {
  switch (visual.kind) {
    case 'table':
      return <VisualTable visual={visual} />;
    case 'flow':
      return <VisualFlow visual={visual} />;
    case 'bars':
      return <VisualBars visual={visual} />;
    case 'rank':
      return <VisualRank visual={visual} />;
    default:
      return null;
  }
}

function VisualTitle({ title, caption }: { title?: string; caption?: string }) {
  if (!title && !caption) return null;
  return (
    <div className="mb-3">
      {title && (
        <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{title}</p>
      )}
      {caption && (
        <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {caption}
        </p>
      )}
    </div>
  );
}

function VisualTable({
  visual,
}: {
  visual: Extract<LearningPathVisual, { kind: 'table' }>;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
      <VisualTitle title={visual.title} caption={visual.caption} />
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              {visual.columns.map(col => (
                <th key={col} className="whitespace-nowrap px-3 py-2 font-semibold">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visual.rows.map((row, ri) => (
              <tr
                key={ri}
                className={cn(
                  'border-t border-slate-200 align-top dark:border-slate-800',
                  ri % 2 === 1 && 'bg-slate-50 dark:bg-slate-900/40'
                )}
              >
                {row.map((cell, ci) => (
                  <td
                    key={ci}
                    className={cn(
                      'px-3 py-2 text-slate-600 dark:text-slate-300',
                      ci === 0 && 'font-semibold text-slate-800 dark:text-slate-100'
                    )}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function VisualFlow({
  visual,
}: {
  visual: Extract<LearningPathVisual, { kind: 'flow' }>;
}) {
  const vertical = visual.orientation === 'vertical';
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
      <VisualTitle title={visual.title} caption={visual.caption} />
      <div
        className={cn(
          'flex gap-2',
          vertical ? 'flex-col items-stretch' : 'flex-row flex-wrap items-stretch'
        )}
      >
        {visual.steps.map((step, i) => (
          <div key={i} className={cn('flex', vertical ? 'flex-col' : 'flex-1 min-w-[150px]')}>
            <div className="flex-1 rounded-2xl border border-emerald-200 bg-white p-3 text-center shadow-sm dark:border-emerald-900/50 dark:bg-slate-900">
              <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                {step.label}
              </p>
              {step.sub && (
                <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                  {step.sub}
                </p>
              )}
            </div>
            {i < visual.steps.length - 1 && (
              <div className="flex items-center justify-center py-1 text-emerald-500">
                {vertical ? (
                  <ArrowDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function VisualBars({
  visual,
}: {
  visual: Extract<LearningPathVisual, { kind: 'bars' }>;
}) {
  const max = visual.max ?? Math.max(...visual.items.map(i => i.value), 1);
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
      <VisualTitle title={visual.title} caption={visual.caption} />
      <div className="space-y-3">
        {visual.items.map((item, i) => (
          <div key={i}>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="font-medium text-slate-700 dark:text-slate-200">{item.label}</span>
              <span className="text-slate-400">
                {item.value}
                {visual.unit}
                {item.note && <span className="ml-1 text-[10px]">· {item.note}</span>}
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-600"
                initial={{ width: 0 }}
                animate={{ width: `${(item.value / max) * 100}%` }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function VisualRank({
  visual,
}: {
  visual: Extract<LearningPathVisual, { kind: 'rank' }>;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
      <VisualTitle title={visual.title} caption={visual.caption} />
      <div className="space-y-2">
        {visual.ranked.map((item, i) => {
          const max = visual.ranked.length;
          const width = 100 - (i * (70 / Math.max(max - 1, 1)));
          return (
            <div key={i} className="flex items-center gap-3">
              <div className="flex w-7 shrink-0 items-center justify-center text-xs font-bold text-slate-400">
                {i + 1}
              </div>
              <div className="flex-1">
                <div
                  className="flex items-center justify-between rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-600 to-teal-600 px-3 py-2 text-white shadow-sm dark:border-emerald-900/50"
                  style={{ width: `${width}%` }}
                >
                  <span className="truncate text-sm font-bold">{item.label}</span>
                </div>
                <p className="mt-0.5 pl-0.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
