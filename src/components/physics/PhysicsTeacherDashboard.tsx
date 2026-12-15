'use client';

import { getPhysicsExperiments, getPhysicsTopics } from '@/lib/physics-db';
import { PhysicsTopicArea } from '@/types/physics-lab';
import { Users, CheckCircle2, Clock, Award, BarChart3 } from 'lucide-react';

// Demo teacher view. Real values would aggregate learner attempt records.
const TOPICS: PhysicsTopicArea[] = ['Mechanics', 'Thermal Physics', 'Waves', 'Light', 'Electricity', 'Magnetism & Electromagnetism'];

export default function PhysicsTeacherDashboard() {
  const experiments = getPhysicsExperiments();
  const learners = 32;
  const completed = 21;
  const avg = 71;
  const topicScores: Record<string, number> = {
    Mechanics: 78,
    'Thermal Physics': 65,
    Waves: 70,
    Light: 74,
    Electricity: 62,
    'Magnetism & Electromagnetism': 68,
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Learners" value={`${learners}`} icon={Users} color="text-blue-400" />
        <Stat label="Experiments Done" value={`${completed}/${learners}`} icon={CheckCircle2} color="text-emerald-400" />
        <Stat label="Avg Practical" value={`${avg}%`} icon={Award} color="text-amber-400" />
        <Stat label="Outstanding" value={`${learners - completed}`} icon={Clock} color="text-rose-400" />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100"><BarChart3 className="h-4 w-4 text-blue-500" /> Topic Performance</h3>
          <div className="space-y-3">
            {TOPICS.map((t) => (
              <div key={t} className="flex items-center gap-3">
                <span className="w-44 truncate text-xs text-slate-600 dark:text-slate-400">{t}</span>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div className={`h-full rounded-full ${topicScores[t] >= 70 ? 'bg-emerald-500' : 'bg-amber-500'}`} style={{ width: `${topicScores[t]}%` }} />
                </div>
                <span className="w-10 text-right font-mono text-xs text-slate-500">{topicScores[t]}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="mb-4 text-sm font-bold text-slate-900 dark:text-slate-100">Practical Skills Coverage</h3>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {['Measurement', 'Graphing', 'Calculations', 'Experimental design', 'Data analysis', 'Evaluation'].map((s, i) => {
              const v = 60 + ((i * 7) % 35);
              return (
                <div key={s} className="rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
                  <div className="font-semibold text-slate-800 dark:text-slate-200">{s}</div>
                  <div className="mt-1 flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-300 dark:bg-slate-700">
                      <div className="h-full rounded-full bg-blue-500" style={{ width: `${v}%` }} />
                    </div>
                    <span className="font-mono text-slate-500">{v}%</span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 rounded-xl bg-slate-100 p-3 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            <span className="font-semibold">{experiments.length}</span> ECOL-aligned experiments available. Weakest area: <span className="font-semibold text-rose-500">Electricity</span> — recommend extra circuit practicals.
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, icon: Icon, color }: { label: string; value: string; icon: any; color: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <Icon className={`h-5 w-5 ${color}`} />
      <div className="mt-2 text-xl font-bold text-slate-900 dark:text-slate-100">{value}</div>
      <div className="text-[10px] uppercase tracking-wide text-slate-400">{label}</div>
    </div>
  );
}
