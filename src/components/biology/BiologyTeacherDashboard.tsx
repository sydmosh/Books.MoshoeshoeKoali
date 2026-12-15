import { Users, CheckCircle2, Clock, Award, BarChart3 } from 'lucide-react';
import { demoBiologyTeacherData } from '@/lib/biology-db';

export default function BiologyTeacherDashboard() {
  const data = demoBiologyTeacherData();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <Stat label="Class Size" value={`${data.classSize}`} icon={Users} color="text-emerald-500" />
        <Stat
          label="Experiments Total"
          value={`${data.experimentsTotal}`}
          icon={BarChart3}
          color="text-teal-500"
        />
        <Stat
          label="Completed Avg"
          value={`${data.completedAverage}`}
          icon={CheckCircle2}
          color="text-emerald-500"
        />
        <Stat
          label="Avg Score"
          value={`${data.averageScore}%`}
          icon={Award}
          color="text-lime-500"
        />
        <Stat
          label="Highest"
          value={`${data.highest}%`}
          icon={Award}
          color="text-emerald-600"
        />
        <Stat
          label="Lowest"
          value={`${data.lowest}%`}
          icon={Clock}
          color="text-rose-400"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-emerald-200 bg-white p-5 dark:border-emerald-900/50 dark:bg-slate-900">
          <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
            <BarChart3 className="h-4 w-4 text-emerald-500" /> Learner Performance
          </h3>
          <div className="overflow-hidden rounded-xl border border-slate-100 dark:border-slate-800">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 text-left text-slate-500 dark:bg-slate-800/60">
                  <th className="px-3 py-2 font-semibold">Learner</th>
                  <th className="px-3 py-2 font-semibold">Done</th>
                  <th className="px-3 py-2 font-semibold">Avg</th>
                </tr>
              </thead>
              <tbody>
                {data.learners.map((l) => (
                  <tr
                    key={l.name}
                    className="border-t border-slate-100 dark:border-slate-800"
                  >
                    <td className="px-3 py-2 font-medium text-slate-800 dark:text-slate-200">
                      {l.name}
                    </td>
                    <td className="px-3 py-2 font-mono text-slate-500">{l.completed}</td>
                    <td className="px-3 py-2">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                          <div
                            className={`h-full rounded-full ${
                              l.avg >= 70 ? 'bg-emerald-500' : 'bg-amber-500'
                            }`}
                            style={{ width: `${l.avg}%` }}
                          />
                        </div>
                        <span className="font-mono text-slate-500">{l.avg}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-3xl border border-emerald-200 bg-white p-5 dark:border-emerald-900/50 dark:bg-slate-900">
          <h3 className="mb-4 text-sm font-bold text-slate-900 dark:text-slate-100">
            Topic Performance
          </h3>
          <div className="space-y-3">
            {data.topicPerf.map((t) => (
              <div key={t.topic} className="flex items-center gap-3">
                <span className="w-40 truncate text-xs text-slate-600 dark:text-slate-400">
                  {t.topic}
                </span>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full ${
                      t.average >= 70 ? 'bg-emerald-500' : 'bg-amber-500'
                    }`}
                    style={{ width: `${t.average}%` }}
                  />
                </div>
                <span className="w-10 text-right font-mono text-xs text-slate-500">
                  {t.average}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-emerald-200 bg-white p-5 dark:border-emerald-900/50 dark:bg-slate-900">
        <h3 className="mb-4 text-sm font-bold text-slate-900 dark:text-slate-100">
          Practical Skills Coverage
        </h3>
        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
          {data.skillCoverage.map((s) => {
            const weak = s.mastered < 60;
            return (
              <div
                key={s.skill}
                className={`rounded-xl p-3 ${
                  weak
                    ? 'bg-rose-50 dark:bg-rose-950/30'
                    : 'bg-slate-100 dark:bg-slate-800'
                }`}
              >
                <div
                  className={`font-semibold ${
                    weak
                      ? 'text-rose-700 dark:text-rose-300'
                      : 'text-slate-800 dark:text-slate-200'
                  }`}
                >
                  {s.skill}
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-300 dark:bg-slate-700">
                    <div
                      className={`h-full rounded-full ${
                        weak ? 'bg-rose-500' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${s.mastered}%` }}
                    />
                  </div>
                  <span className="font-mono text-slate-500">{s.mastered}%</span>
                </div>
                {weak && (
                  <div className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-rose-500">
                    Needs support
                  </div>
                )}
              </div>
            );
          })}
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
}: {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}) {
  return (
    <div className="rounded-2xl border border-emerald-200 bg-white p-4 dark:border-emerald-900/50 dark:bg-slate-900">
      <Icon className={`h-5 w-5 ${color}`} />
      <div className="mt-2 text-xl font-bold text-slate-900 dark:text-slate-100">{value}</div>
      <div className="text-[10px] uppercase tracking-wide text-slate-400">{label}</div>
    </div>
  );
}
