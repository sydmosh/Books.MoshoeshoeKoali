'use client';

import Link from 'next/link';
import { LearnerPracticalProfile, PhysicsTopicArea } from '@/types/physics-lab';
import { getPhysicsExperiments, getExperimentBySlug } from '@/lib/physics-db';
import { Trophy, TrendingUp, TrendingDown, Target, Star, ArrowRight } from 'lucide-react';

// Builds a demo profile from the published experiments so the dashboard renders
// without a backend. Real data would come from the learner's attempt history.
function demoProfile(): LearnerPracticalProfile {
  const all = getPhysicsExperiments();
  const completed = all.slice(0, 6);
  const skills: Record<string, number> = {};
  all.forEach((e) => {
    skills[e.practicalSkill] = Math.min(100, (skills[e.practicalSkill] ?? 40) + 18);
  });
  const weak: PhysicsTopicArea[] = ['Electricity', 'Thermal Physics'];
  const strong: PhysicsTopicArea[] = ['Mechanics', 'Light'];
  const rec = all.find((e) => e.topic === weak[0] && !completed.includes(e));
  return {
    learnerId: 'demo',
    totalExperiments: all.length,
    completedExperiments: completed.length,
    practicalAverage: 72,
    currentTopic: 'Electricity',
    strongTopics: strong,
    weakTopics: weak,
    skills: skills as LearnerPracticalProfile['skills'],
    badges: ['First Practical', 'Graph Master', 'Safe Scientist'],
    recentResults: completed.slice(0, 4).map((e, i) => ({
      experimentId: e.id,
      score: 60 + i * 6,
      date: `2026-0${i + 1}-10`,
    })),
    recommendedExperimentSlug: rec?.slug,
    progressPercent: Math.round((completed.length / all.length) * 100),
  };
}

export default function PhysicsLearnerDashboard() {
  const p = demoProfile();
  const recExp = p.recommendedExperimentSlug ? getExperimentBySlug(p.recommendedExperimentSlug) : undefined;
  const all = getPhysicsExperiments();

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-r from-blue-950 via-indigo-950 to-slate-900 p-6 text-white">
        <h2 className="text-2xl font-black">My Physics Laboratory</h2>
        <p className="text-sm text-blue-200/80">ECOL Physics Practical Progress</p>
        <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-white/20">
          <div className="h-full rounded-full bg-emerald-400" style={{ width: `${p.progressPercent}%` }} />
        </div>
        <p className="mt-1 text-xs font-semibold">{p.progressPercent}% complete · {p.completedExperiments}/{p.totalExperiments} experiments</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Practical Average" value={`${p.practicalAverage}%`} icon={Trophy} color="text-amber-400" />
        <Stat label="Completed" value={`${p.completedExperiments}`} icon={Target} color="text-blue-400" />
        <Stat label="Current Topic" value={p.currentTopic} icon={TrendingUp} color="text-emerald-400" small />
        <Stat label="Badges" value={`${p.badges.length}`} icon={Star} color="text-purple-400" />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-slate-100">Topic Performance</h3>
          <div className="space-y-2">
            <TopicRow label="Strong" topics={p.strongTopics} tone="emerald" />
            <TopicRow label="Weak" topics={p.weakTopics} tone="rose" />
          </div>
          <h3 className="mb-2 mt-5 text-sm font-bold text-slate-900 dark:text-slate-100">Practical Skills</h3>
          <div className="space-y-2">
            {Object.entries(p.skills).slice(0, 8).map(([k, v]) => (
              <div key={k} className="flex items-center gap-3 text-xs">
                <span className="w-32 truncate capitalize text-slate-600 dark:text-slate-400">{k.replace(/-/g, ' ')}</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div className="h-full rounded-full bg-blue-500" style={{ width: `${v}%` }} />
                </div>
                <span className="w-8 text-right font-mono text-slate-500">{v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {recExp && (
            <Link href={`/education/physics/experiments/${recExp.slug}`} className="block rounded-3xl border border-blue-300 bg-blue-50 p-5 transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-blue-900/50 dark:bg-blue-950/30">
              <div className="text-xs font-bold uppercase tracking-wide text-blue-600 dark:text-blue-400">Recommended experiment</div>
              <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-slate-100">{recExp.name}</h3>
              <p className="text-xs text-slate-500">Targets your weak topic: {p.weakTopics[0]}</p>
              <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 dark:text-blue-400">Start now <ArrowRight className="h-4 w-4" /></span>
            </Link>
          )}
          <div className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-slate-100">Recent Results</h3>
            <div className="space-y-2">
              {p.recentResults.map((r, i) => {
                const e = all.find((x) => x.id === r.experimentId);
                return (
                  <div key={i} className="flex items-center justify-between rounded-xl bg-slate-100 px-3 py-2 text-xs dark:bg-slate-800">
                    <span className="truncate text-slate-700 dark:text-slate-300">{e?.name}</span>
                    <span className={`font-mono font-bold ${r.score >= 70 ? 'text-emerald-500' : 'text-amber-500'}`}>{r.score}%</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-2 text-sm font-bold text-slate-900 dark:text-slate-100">Badges</h3>
            <div className="flex flex-wrap gap-2">
              {p.badges.map((b) => (
                <span key={b} className="rounded-full bg-purple-100 px-3 py-1 text-[11px] font-semibold text-purple-700 dark:bg-purple-900/40 dark:text-purple-300">{b}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, icon: Icon, color, small }: { label: string; value: string; icon: any; color: string; small?: boolean }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <Icon className={`h-5 w-5 ${color}`} />
      <div className={`mt-2 font-bold text-slate-900 dark:text-slate-100 ${small ? 'text-sm' : 'text-xl'}`}>{value}</div>
      <div className="text-[10px] uppercase tracking-wide text-slate-400">{label}</div>
    </div>
  );
}

function TopicRow({ label, topics, tone }: { label: string; topics: PhysicsTopicArea[]; tone: 'emerald' | 'rose' }) {
  const cls = tone === 'emerald' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' : 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300';
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="w-12 text-xs font-semibold text-slate-500">{label}</span>
      <div className="flex flex-wrap gap-1.5">
        {topics.map((t) => <span key={t} className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${cls}`}>{t}</span>)}
      </div>
    </div>
  );
}
