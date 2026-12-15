import { getBiologyPracticalSkills, getBiologyExperiments } from '@/lib/biology-db';
import { BiologyPracticalSkill } from '@/types/biology-lab';
import { GraduationCap, CheckCircle2, Circle } from 'lucide-react';

const CATEGORY_BADGE: Record<BiologyPracticalSkill['category'], string> = {
  Manipulative: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  Cognitive: 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300',
  Communication: 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300',
  Safety: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
};

export default function BiologySkillsView() {
  const skills = getBiologyPracticalSkills();
  const experiments = getBiologyExperiments();

  const countFor = (id: string) =>
    experiments.filter((e) => e.practicalSkill === id).length;

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3 rounded-3xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/30">
        <GraduationCap className="h-6 w-6 shrink-0 text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm text-slate-600 dark:text-slate-400">
          The ECOL Biology practical-skills framework (§16) is tracked independently.
          Completing experiments builds mastery across manipulative, cognitive,
          communication and safety strands.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s: BiologyPracticalSkill) => {
          const n = countFor(s.id);
          return (
            <div
              key={s.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center gap-2">
                {n > 0 ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                ) : (
                  <Circle className="h-4 w-4 text-slate-300" />
                )}
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {s.name}
                </h3>
              </div>
              <p className="mt-1 text-xs text-slate-500">{s.description}</p>
              <div className="mt-3 flex items-center justify-between">
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${CATEGORY_BADGE[s.category]}`}
                >
                  {s.category}
                </span>
                <p className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  {n} experiment{n === 1 ? '' : 's'} train this skill
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
