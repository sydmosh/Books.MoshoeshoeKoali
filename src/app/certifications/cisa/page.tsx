import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen, Target, ShieldCheck, CheckCircle2, ListChecks, GraduationCap, Clock } from 'lucide-react';
import { CISA_DOMAINS, CISA_QUESTIONS, CISA_PASS_SCORE } from '@/data/cisa';
import { CISA_LEARNING_PATHS, getLearningPathDuration, getLearningPathLessonCount } from '@/data/cisa-learning-paths';
import CisaPracticeQuiz from '@/components/certifications/CisaPracticeQuiz';

export const metadata: Metadata = {
  title: 'CISA Exam Prep | Mosh Books',
  description:
    'Interactive CISA exam preparation: practice the five ISACA domains with mock questions, instant feedback and domain drills.',
};

export default function CisaPage() {
  const totalQuestions = CISA_QUESTIONS.length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-700 via-teal-800 to-slate-900 px-4 pb-20 pt-20 sm:pb-24 sm:pt-28">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl" />
          <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-teal-500/20 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm text-white/90 backdrop-blur-sm">
            <ShieldCheck className="h-4 w-4" /> ISACA · Certifications
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            CISA Exam Prep
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-emerald-100">
            Certified Information Systems Auditor. Drill the five exam domains with hands-on
            practice questions and a full mock exam.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <span className="rounded-full bg-white/10 px-3 py-1.5 text-white/90 backdrop-blur-sm">
              {CISA_DOMAINS.length} Domains
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1.5 text-white/90 backdrop-blur-sm">
              {totalQuestions} Practice Questions
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1.5 text-white/90 backdrop-blur-sm">
              Pass mark {CISA_PASS_SCORE}%
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        {/* Domain overview */}
        <div>
          <div className="mb-5 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              The Five CISA Domains
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CISA_DOMAINS.map(d => {
              const count = CISA_QUESTIONS.filter(q => q.domainId === d.id).length;
              return (
                <div
                  key={d.id}
                  className="group flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-emerald-500/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-emerald-500/10 text-sm font-bold text-emerald-600 dark:text-emerald-400">
                      {d.number}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                      {d.weight}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                    {d.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-slate-500 dark:text-slate-400">
                    {d.summary}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {d.keyTopics.map(t => (
                      <li
                        key={t}
                        className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        {t}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="#practice"
                    className="mt-5 inline-flex items-center text-xs font-semibold text-emerald-600 dark:text-emerald-400"
                  >
                    Practice {count} questions <ArrowRight className="ml-1 h-3.5 w-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        {/* Learning paths */}
        <div>
          <div className="mb-5 flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Guided Learning Paths
            </h2>
            <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
              NEW
            </span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {CISA_DOMAINS.map(d => {
              const path = CISA_LEARNING_PATHS[d.id];
              if (!path) {
                return (
                  <div
                    key={d.id}
                    className="flex items-center justify-between rounded-3xl border border-slate-200 bg-white p-5 opacity-70 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                        Domain {d.number}
                      </p>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {d.title}
                      </h3>
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                      COMING SOON
                    </span>
                  </div>
                );
              }
              const lessons = getLearningPathLessonCount(path);
              const minutes = getLearningPathDuration(path);
              return (
                <Link
                  key={d.id}
                  href={`/certifications/cisa/learn/${d.id}`}
                  className="group flex items-center justify-between rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-emerald-500/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
                      Domain {d.number}
                    </p>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                      {d.title}
                    </h3>
                    <p className="mt-1 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1">
                        <BookOpen className="h-3.5 w-3.5" /> {lessons} lessons
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" /> {minutes} min
                      </span>
                    </p>
                  </div>
                  <span className="flex items-center text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                    Start <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Practice */}
        <div id="practice" className="scroll-mt-24">
          <div className="mb-5 flex items-center gap-2">
            <Target className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Practice Lab
            </h2>
            <ListChecks className="ml-1 h-4 w-4 text-slate-400" />
          </div>
          <CisaPracticeQuiz />
        </div>
      </section>
    </div>
  );
}
