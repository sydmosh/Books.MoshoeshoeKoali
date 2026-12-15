'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Trophy,
  Target,
  BookOpen,
} from 'lucide-react';
import { CISA_DOMAINS, CISA_QUESTIONS, CISA_PASS_SCORE, CisaDomainId } from '@/data/cisa';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

type Mode = 'menu' | 'quiz' | 'result';

interface QuizState {
  domainId: CisaDomainId | 'all';
  order: typeof CISA_QUESTIONS;
  index: number;
  answers: (number | null)[];
  score: number;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function CisaPracticeQuiz() {
  const [mode, setMode] = useState<Mode>('menu');
  const [state, setState] = useState<QuizState | null>(null);

  function startQuiz(domainId: CisaDomainId | 'all') {
    const pool =
      domainId === 'all'
        ? CISA_QUESTIONS
        : CISA_QUESTIONS.filter(q => q.domainId === domainId);
    const order = shuffle(pool);
    setState({
      domainId,
      order,
      index: 0,
      answers: new Array(order.length).fill(null),
      score: 0,
    });
    setMode('quiz');
  }

  function answer(current: QuizState, choice: number) {
    if (current.answers[current.index] !== null) return;
    const q = current.order[current.index];
    const correct = choice === q.correctIndex;
    const answers = [...current.answers];
    answers[current.index] = choice;
    setState({
      ...current,
      answers,
      score: current.score + (correct ? 1 : 0),
    });
  }

  function next(current: QuizState) {
    if (current.index + 1 >= current.order.length) {
      setMode('result');
      return;
    }
    setState({ ...current, index: current.index + 1 });
  }

  function reset() {
    setState(null);
    setMode('menu');
  }

  if (mode === 'menu' || !state) {
    return <QuizMenu onStart={startQuiz} />;
  }

  if (mode === 'result') {
    return <QuizResult state={state} onReset={reset} onStart={startQuiz} />;
  }

  return <QuizRunner state={state} onAnswer={answer} onNext={next} />;
}

function QuizMenu({ onStart }: { onStart: (d: CisaDomainId | 'all') => void }) {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-emerald-500/10 p-2.5 text-emerald-600 dark:text-emerald-400">
            <Target className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Practice Mode</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Pick a full mock exam or drill a single domain. {CISA_QUESTIONS.length} questions
              across {CISA_DOMAINS.length} domains.
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3">
          <Button
            onClick={() => onStart('all')}
            size="lg"
            className="w-full justify-between bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-500 hover:to-teal-500"
          >
            <span className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" /> Full Mock Exam ({CISA_QUESTIONS.length} questions)
            </span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-400">
          Practice by Domain
        </h4>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CISA_DOMAINS.map(d => {
            const count = CISA_QUESTIONS.filter(q => q.domainId === d.id).length;
            return (
              <button
                key={d.id}
                onClick={() => onStart(d.id)}
                className="group rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-all hover:border-emerald-500/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    DOMAIN {d.number}
                  </span>
                  <Badge variant="outline" className="text-[10px]">
                    {d.weight}
                  </Badge>
                </div>
                <h5 className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                  {d.title}
                </h5>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {count} practice questions
                </p>
                <span className="mt-3 inline-flex items-center text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  Start <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function QuizRunner({
  state,
  onAnswer,
  onNext,
}: {
  state: QuizState;
  onAnswer: (s: QuizState, c: number) => void;
  onNext: (s: QuizState) => void;
}) {
  const q = state.order[state.index];
  const selected = state.answers[state.index];
  const answered = selected !== null;
  const correct = selected === q.correctIndex;
  const domain = CISA_DOMAINS.find(d => d.id === q.domainId);
  const progress = ((state.index) / state.order.length) * 100;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm font-medium text-slate-500 dark:text-slate-400">
        <span>
          Question {state.index + 1} of {state.order.length}
        </span>
        <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
          {domain?.title}
        </span>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={q.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{q.question}</h3>

          <div className="mt-5 space-y-3">
            {q.options.map((opt, i) => {
              const isSelected = selected === i;
              const isCorrect = i === q.correctIndex;
              let cls =
                'border-slate-200 dark:border-slate-800 hover:border-emerald-400 dark:hover:border-emerald-500';
              let icon = null;
              if (answered) {
                if (isCorrect) {
                  cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20';
                  icon = <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />;
                } else if (isSelected) {
                  cls = 'border-rose-500 bg-rose-50 dark:bg-rose-900/20';
                  icon = <XCircle className="h-5 w-5 text-rose-600 dark:text-rose-400" />;
                } else {
                  cls = 'border-slate-200 dark:border-slate-800 opacity-60';
                }
              }
              return (
                <button
                  key={i}
                  disabled={answered}
                  onClick={() => onAnswer(state, i)}
                  className={cn(
                    'flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm text-slate-800 transition-all disabled:cursor-default dark:text-slate-200',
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

          {answered && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50"
            >
              <p
                className={cn(
                  'text-sm font-semibold',
                  correct
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-rose-600 dark:text-rose-400'
                )}
              >
                {correct ? 'Correct!' : 'Incorrect.'} The right answer is{' '}
                {String.fromCharCode(65 + q.correctIndex)}.
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{q.explanation}</p>
              <div className="mt-4 flex justify-end">
                <Button onClick={() => onNext(state)} size="sm">
                  {state.index + 1 >= state.order.length ? 'See Results' : 'Next Question'}
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function QuizResult({
  state,
  onReset,
  onStart,
}: {
  state: QuizState;
  onReset: () => void;
  onStart: (d: CisaDomainId | 'all') => void;
}) {
  const total = state.order.length;
  const pct = Math.round((state.score / total) * 100);
  const passed = pct >= CISA_PASS_SCORE;

  const wrong = state.order
    .map((q, i) => ({ q, i }))
    .filter(({ i }) => state.answers[i] !== q_correct(state, i));

  return (
    <div className="space-y-5">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <div
          className={cn(
            'mx-auto flex h-16 w-16 items-center justify-center rounded-2xl',
            passed ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
          )}
        >
          {passed ? <Trophy className="h-8 w-8" /> : <Target className="h-8 w-8" />}
        </div>
        <h3 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
          {passed ? 'You passed!' : 'Keep practising'}
        </h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {state.domainId === 'all' ? 'Full mock exam' : 'Domain practice'} · Score {state.score} /{' '}
          {total} ({pct}%)
        </p>

        <div className="mx-auto mt-5 h-3 w-full max-w-sm overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className={cn(
              'h-full rounded-full',
              passed ? 'bg-gradient-to-r from-emerald-600 to-teal-600' : 'bg-gradient-to-r from-amber-500 to-orange-500'
            )}
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-slate-400">
          Pass mark is {CISA_PASS_SCORE}%
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button onClick={onReset} variant="outline">
            <RotateCcw className="mr-1.5 h-4 w-4" /> Retake
          </Button>
          <Button
            onClick={() => onStart(state.domainId)}
            className={cn(
              'bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-500 hover:to-teal-500'
            )}
          >
            New Set <ArrowRight className="ml-1.5 h-4 w-4" />
          </Button>
        </div>
      </motion.div>

      {wrong.length > 0 && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
            Review {wrong.length} missed question{wrong.length > 1 ? 's' : ''}
          </h4>
          <div className="mt-4 space-y-4">
            {wrong.map(({ q, i }) => (
              <div
                key={q.id}
                className="rounded-2xl border border-rose-200 bg-rose-50/50 p-4 dark:border-rose-900/50 dark:bg-rose-950/20"
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {i + 1}. {q.question}
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  Correct answer:{' '}
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    {String.fromCharCode(65 + q.correctIndex)}. {q.options[q.correctIndex]}
                  </span>
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{q.explanation}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function q_correct(state: QuizState, i: number): number {
  return state.order[i].correctIndex;
}
