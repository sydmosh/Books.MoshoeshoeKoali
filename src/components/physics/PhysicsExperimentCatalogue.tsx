'use client';

import Link from 'next/link';
import { PhysicsExperiment, PhysicsTopicArea } from '@/types/physics-lab';
import { getPhysicsExperiments, getPhysicsTopics } from '@/lib/physics-db';
import { FlaskConical, Clock, Signal, GraduationCap, ArrowRight } from 'lucide-react';

const TOPIC_ICON: Record<PhysicsTopicArea, string> = {
  Measurement: '📏',
  Mechanics: '⚙️',
  'Thermal Physics': '🔥',
  Waves: '🌊',
  Light: '🔦',
  Electricity: '⚡',
  'Magnetism & Electromagnetism': '🧲',
  'Modern Physics': '⚛️',
};

export default function PhysicsExperimentCatalogue() {
  const topics = getPhysicsTopics();
  const experiments = getPhysicsExperiments();

  return (
    <div className="space-y-8">
      {topics.map((topic) => {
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

function ExperimentCard({ exp }: { exp: PhysicsExperiment }) {
  const prescribed = exp.syllabus.officialStatus === 'ECOL Prescribed';
  return (
    <Link href={`/education/physics/experiments/${exp.slug}`} className="group">
      <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-blue-500 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${prescribed ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'}`}>
              {exp.syllabus.officialStatus}
            </span>
            <span className="text-lg">{TOPIC_ICON[exp.topic]}</span>
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400">
            {exp.name}
          </h3>
          <p className="mt-1 text-xs text-slate-500">{exp.subTopic} · {exp.grade}</p>
        </div>
        <div className="mt-4 flex items-center gap-3 text-[11px] text-slate-500">
          <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {exp.estimatedDuration}m</span>
          <span className="flex items-center gap-1"><Signal className="h-3.5 w-3.5" /> {exp.difficulty}</span>
          <span className="flex items-center gap-1"><GraduationCap className="h-3.5 w-3.5" /> {exp.totalMarks}pts</span>
          <ArrowRight className="ml-auto h-4 w-4 text-blue-500 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
