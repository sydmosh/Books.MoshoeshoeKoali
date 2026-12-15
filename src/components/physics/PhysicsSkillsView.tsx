'use client';

import { getPracticalSkills, getPhysicsExperiments } from '@/lib/physics-db';
import { PracticalSkill } from '@/types/physics-lab';
import { CheckCircle2, Circle } from 'lucide-react';

export default function PhysicsSkillsView() {
  const skills = getPracticalSkills();
  const experiments = getPhysicsExperiments();

  // Count experiments that exercise each skill (by primary practicalSkill + those whose
  // marking rubric / procedure mention the skill name loosely via topic).
  const countFor = (id: string) => experiments.filter((e) => e.practicalSkill === id).length;

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600 dark:text-slate-400">
        Practical skills are tracked independently. Completing experiments updates your mastery profile.
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s: PracticalSkill) => {
          const n = countFor(s.id);
          return (
            <div key={s.id} className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2">
                {n > 0 ? <CheckCircle2 className="h-4 w-4 text-emerald-500" /> : <Circle className="h-4 w-4 text-slate-300" />}
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{s.name}</h3>
              </div>
              <p className="mt-1 text-xs text-slate-500">{s.description}</p>
              <p className="mt-2 text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                {n} experiment{n === 1 ? '' : 's'} train this skill
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
