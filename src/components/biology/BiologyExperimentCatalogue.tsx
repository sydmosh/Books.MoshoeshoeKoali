import Link from 'next/link';
import {
  FlaskConical,
  Microscope,
  Clock,
  Signal,
  GraduationCap,
  ArrowRight,
} from 'lucide-react';
import { BiologyExperiment, BiologyTopicArea } from '@/types/biology-lab';
import { getBiologyExperiments, getBiologyTopics } from '@/lib/biology-db';

const TOPIC_ICON: Record<BiologyTopicArea, string> = {
  'Cell Biology': '🔬',
  'Biological Molecules': '🧪',
  Enzymes: '⚗️',
  'Plant Biology': '🌿',
  'Human Biology': '❤️',
  Respiration: '🌬️',
  Ecology: '🌍',
};

export default function BiologyExperimentCatalogue() {
  const topics = getBiologyTopics();
  const experiments = getBiologyExperiments();

  return (
    <div className="space-y-8">
      <div className="flex items-start gap-4 rounded-3xl border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-900/50 dark:bg-emerald-950/30">
        <div className="rounded-2xl bg-emerald-600/10 p-3 text-emerald-600 dark:text-emerald-400">
          <FlaskConical className="h-7 w-7" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Biology Experiment Catalogue
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            ECOL-aligned LGCSE Biology practicals, grouped by topic. Each card links to a
            full procedure, observation table, marking rubric and (where available) a
            virtual lab.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] font-semibold">
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
              ECOL Prescribed — core syllabus practical
            </span>
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
              Supplementary / Enrichment — optional extension
            </span>
          </div>
        </div>
      </div>

      {topics.map(({ topic }) => {
        const items = experiments.filter((e) => e.topic === topic);
        if (!items.length) return null;
        return (
          <div key={topic}>
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-slate-100">
              <span className="text-2xl">{TOPIC_ICON[topic]}</span> {topic}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((exp) => (
                <ExperimentCard key={exp.id} exp={exp} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ExperimentCard({ exp }: { exp: BiologyExperiment }) {
  const prescribed = exp.syllabus.officialStatus === 'ECOL Prescribed';
  return (
    <Link href={`/education/biology/experiments/${exp.slug}`} className="group">
      <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-emerald-500 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                prescribed
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                  : 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
              }`}
            >
              {exp.syllabus.officialStatus}
            </span>
            <span className="text-lg">{TOPIC_ICON[exp.topic]}</span>
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
            {exp.name}
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            {exp.subTopic} · {exp.grade}
          </p>
        </div>
        <div className="mt-4 flex items-center gap-3 text-[11px] text-slate-500">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {exp.estimatedDuration}m
          </span>
          <span className="flex items-center gap-1">
            <Signal className="h-3.5 w-3.5" /> {exp.difficulty}
          </span>
          <span className="flex items-center gap-1">
            <Microscope className="h-3.5 w-3.5" /> {exp.totalMarks}pts
          </span>
          <ArrowRight className="ml-auto h-4 w-4 text-emerald-500 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
