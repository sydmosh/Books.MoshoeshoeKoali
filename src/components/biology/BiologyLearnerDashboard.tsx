import Link from 'next/link';
import {
  User,
  Trophy,
  Star,
  CheckCircle2,
  ArrowRight,
  FlaskConical,
} from 'lucide-react';
import { demoBiologyLearnerProfile } from '@/lib/biology-db';
import type { BiologyPracticalSkillId, BiologyTopicArea } from '@/types/biology-lab';

export default function BiologyLearnerDashboard() {
  const profile = demoBiologyLearnerProfile();
  const progressPercent = Math.round(
    (profile.completedExperiments / profile.totalExperiments) * 100
  );
  const skills = Object.entries(profile.skills) as [BiologyPracticalSkillId, number][];

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-r from-emerald-700 via-emerald-800 to-teal-900 p-6 text-white">
        <div className="flex items-center gap-2">
          <FlaskConical className="h-6 w-6 text-emerald-200" />
          <h2 className="text-2xl font-black">My Biology Laboratory</h2>
        </div>
        <p className="text-sm text-emerald-100/80">ECOL Biology Practical Progress</p>
        <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-white/20">
          <div
            className="h-full rounded-full bg-emerald-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="mt-1 text-xs font-semibold">
          {progressPercent}% complete · {profile.completedExperiments}/
          {profile.totalExperiments} experiments
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat
          label="Practical Average"
          value={`${profile.practicalAverage}%`}
          icon={Trophy}
          color="text-emerald-500"
        />
        <Stat
          label="Completed"
          value={`${profile.completedExperiments}`}
          icon={CheckCircle2}
          color="text-teal-500"
        />
        <Stat
          label="Current Topic"
          value={profile.currentTopic}
          icon={User}
          color="text-emerald-500"
          small
        />
        <Stat
          label="Badges"
          value={`${profile.badges.length}`}
          icon={Star}
          color="text-lime-500"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-emerald-200 bg-white p-5 dark:border-emerald-900/50 dark:bg-slate-900">
          <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-slate-100">
            Topic Performance
          </h3>
          <div className="space-y-2">
            <TopicRow label="Strong" topics={profile.strongTopics} tone="emerald" />
            <TopicRow label="Weak" topics={profile.weakTopics} tone="rose" />
          </div>

          <h3 className="mb-2 mt-5 text-sm font-bold text-slate-900 dark:text-slate-100">
            Practical Skills
          </h3>
          <div className="space-y-2">
            {skills.map(([k, v]) => (
              <div key={k} className="flex items-center gap-3 text-xs">
                <span className="w-36 truncate capitalize text-slate-600 dark:text-slate-400">
                  {k.replace(/-/g, ' ')}
                </span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-emerald-500"
                    style={{ width: `${v}%` }}
                  />
                </div>
                <span className="w-8 text-right font-mono text-slate-500">{v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {profile.recommendedSlug && (
            <Link
              href={`/education/biology/experiments/${profile.recommendedSlug}`}
              className="block rounded-3xl border border-emerald-300 bg-emerald-50 p-5 transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-emerald-900/50 dark:bg-emerald-950/30"
            >
              <div className="text-xs font-bold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
                Recommended experiment
              </div>
              <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-slate-100">
                Continue your practicals
              </h3>
              <p className="text-xs text-slate-500">
                Targets your weak topic: {profile.weakTopics[0] ?? profile.currentTopic}
              </p>
              <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                Start now <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          )}

          <div className="rounded-3xl border border-emerald-200 bg-white p-5 dark:border-emerald-900/50 dark:bg-slate-900">
            <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-slate-100">
              Recent Experiments
            </h3>
            <div className="space-y-2">
              {profile.recentResults.map((r, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-xl bg-slate-100 px-3 py-2 text-xs dark:bg-slate-800"
                >
                  <span className="truncate text-slate-700 dark:text-slate-300">{r.name}</span>
                  <span className="ml-2 font-mono font-bold text-slate-500">{r.date}</span>
                  <span
                    className={`ml-2 font-mono font-bold ${
                      r.score >= 70 ? 'text-emerald-500' : 'text-amber-500'
                    }`}
                  >
                    {r.score}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-emerald-200 bg-white p-5 dark:border-emerald-900/50 dark:bg-slate-900">
            <h3 className="mb-2 text-sm font-bold text-slate-900 dark:text-slate-100">Badges</h3>
            <div className="flex flex-wrap gap-2">
              {profile.badges.map((b) => (
                <span
                  key={b}
                  className="rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  icon: Icon,
  color,
  small,
}: {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  small?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-emerald-200 bg-white p-4 dark:border-emerald-900/50 dark:bg-slate-900">
      <Icon className={`h-5 w-5 ${color}`} />
      <div
        className={`mt-2 font-bold text-slate-900 dark:text-slate-100 ${
          small ? 'text-sm' : 'text-xl'
        }`}
      >
        {value}
      </div>
      <div className="text-[10px] uppercase tracking-wide text-slate-400">{label}</div>
    </div>
  );
}

function TopicRow({
  label,
  topics,
  tone,
}: {
  label: string;
  topics: BiologyTopicArea[];
  tone: 'emerald' | 'rose';
}) {
  const cls =
    tone === 'emerald'
      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
      : 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300';
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="w-12 text-xs font-semibold text-slate-500">{label}</span>
      <div className="flex flex-wrap gap-1.5">
        {topics.map((t) => (
          <span key={t} className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${cls}`}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
