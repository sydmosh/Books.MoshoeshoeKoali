'use client';

import Link from 'next/link';
import {
  Dna,
  Heart,
  Sparkles,
  Trophy,
  Flame,
  BookOpen,
  CheckCircle2,
  ArrowRight,
  BarChart3,
  Microscope,
  Leaf,
  Activity,
  FlaskConical,
  Wrench,
  GraduationCap,
  Bug,
  Pencil,
  MapPin,
  User,
  Users,
} from 'lucide-react';
import { getBiologyDashboardStats } from '@/lib/biology-db';
import { Button } from '@/components/ui/button';

export default function BiologyDashboard() {
  const stats = getBiologyDashboardStats();

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-900 p-8 text-white shadow-2xl border border-emerald-800/40">
        <div className="absolute right-0 top-0 -mt-12 -mr-12 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold backdrop-blur-md border border-emerald-400/30">
              <Sparkles className="h-3.5 w-3.5" /> Mosh Books Education Series
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
              Biology Lab & Life Sciences
            </h1>
            <p className="text-sm text-emerald-200/90 max-w-xl leading-relaxed">
              Explore interactive cell organelles, DNA transcription, monohybrid Punnett square crosses, and human body system anatomy.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/education/biology/cell-explorer">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl shadow-lg font-semibold">
                <Microscope className="mr-2 h-5 w-5" /> Cell Explorer
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Metrics Widgets */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <StatWidget icon={Microscope} label="Organelles" value={`${stats.totalOrganelles}`} color="text-emerald-400" bg="bg-emerald-500/10" />
        <StatWidget icon={Dna} label="Concepts" value={`${stats.totalConcepts}`} color="text-teal-400" bg="bg-teal-500/10" />
        <StatWidget icon={Heart} label="Body Systems" value={`${stats.bodySystemsCount}`} color="text-rose-400" bg="bg-rose-500/10" />
        <StatWidget icon={Trophy} label="Avg Score" value={`${stats.averageScore}%`} color="text-amber-400" bg="bg-amber-500/10" />
        <StatWidget icon={CheckCircle2} label="Lessons" value={`${stats.lessonsCompleted}`} color="text-cyan-400" bg="bg-cyan-500/10" />
        <StatWidget icon={Flame} label="Ecology Sims" value={`${stats.ecosystemTools}`} color="text-lime-400" bg="bg-lime-500/10" />
      </div>

      {/* Interactive Feature Launcher Cards */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Interactive Biology Laboratories
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          
          <FeatureCard
            href="/education/biology/cell-explorer"
            icon={Microscope}
            iconColor="text-emerald-500 bg-emerald-500/10"
            title="Interactive Cell Explorer"
            description="Visualise plant and animal cell structure, canvas organelle positions, and organelle functions."
            badge="Cell Biology"
          />

          <FeatureCard
            href="/education/biology/genetics"
            icon={Dna}
            iconColor="text-teal-500 bg-teal-500/10"
            title="Genetics & DNA Transcription"
            description="Punnett square monohybrid cross simulator and DNA strand to mRNA transcription converter."
            badge="Genetics"
          />

          <FeatureCard
            href="/education/biology/anatomy"
            icon={Heart}
            iconColor="text-rose-500 bg-rose-500/10"
            title="Human Body Systems"
            description="Explore human organ systems, major organs, and physiological homeostasis functions."
            badge="Anatomy"
          />

        </div>
      </div>

      {/* ECOL Biology Laboratory */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          ECOL Biology Laboratory
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard href="/education/biology/experiments" icon={FlaskConical} iconColor="text-emerald-500 bg-emerald-500/10" title="Experiment Catalogue" description="ECOL-aligned practicals with a guided 16-step workflow, virtual labs and auto-marking." badge="Practicals" />
          <FeatureCard href="/education/biology/equipment" icon={Wrench} iconColor="text-teal-500 bg-teal-500/10" title="Equipment Library" description="Apparatus and instruments used across the biology practical syllabus." badge="Apparatus" />
          <FeatureCard href="/education/biology/skills" icon={GraduationCap} iconColor="text-lime-500 bg-lime-500/10" title="Practical Skills" description="The ECOL skills framework assessed in every biology practical." badge="Assessment" />
          <FeatureCard href="/education/biology/specimens" icon={Bug} iconColor="text-amber-500 bg-amber-500/10" title="Specimen Library" description="Interactive specimens mapped to the ECOL syllabus." badge="Specimens" />
          <FeatureCard href="/education/biology/microscopy" icon={Microscope} iconColor="text-cyan-500 bg-cyan-500/10" title="Virtual Microscope" description="Observe specimens at adjustable magnification and label structures." badge="Microscopy" />
          <FeatureCard href="/education/biology/drawing" icon={Pencil} iconColor="text-rose-500 bg-rose-500/10" title="Biological Drawing" description="Draw specimens and self-check against the scientific drawing criteria." badge="Drawing" />
          <FeatureCard href="/education/biology/fieldwork" icon={MapPin} iconColor="text-indigo-500 bg-indigo-500/10" title="Fieldwork Module" description="Plan activities and record quadrat sampling with biodiversity calculations." badge="Fieldwork" />
          <FeatureCard href="/education/biology/learner" icon={User} iconColor="text-purple-500 bg-purple-500/10" title="My Laboratory" description="Track your practical progress, skills and recommended next experiment." badge="Learner" />
          <FeatureCard href="/education/biology/teacher" icon={Users} iconColor="text-orange-500 bg-orange-500/10" title="Teacher Dashboard" description="Monitor class practical performance, topic mastery and skills coverage." badge="Teacher" />
        </div>
      </div>

      {/* Curriculum Topic Mastery */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-emerald-500" /> Biology Curriculum Topic Mastery
          </h3>
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">LGCSE & A-Level Biology</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
          <ProgressTopic title="Cell Structure & Organelles" percentage={95} />
          <ProgressTopic title="Genetics, DNA & Inheritance" percentage={88} />
          <ProgressTopic title="Human Anatomy & Homeostasis" percentage={91} />
          <ProgressTopic title="Plant Biology & Photosynthesis" percentage={83} />
          <ProgressTopic title="Ecology & Ecosystem Energy" percentage={86} />
          <ProgressTopic title="Natural Selection & Evolution" percentage={78} />
        </div>
      </div>
    </div>
  );
}

function StatWidget({ icon: Icon, label, value, color, bg }: { icon: any; label: string; value: string; color: string; bg: string }) {
  return (
    <div className="p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center justify-center text-center space-y-1">
      <div className={`p-2 rounded-xl ${bg} ${color}`}>
        <Icon className="h-4 w-4" />
      </div>
      <span className="text-[10px] text-slate-400 font-medium">{label}</span>
      <span className="text-base font-extrabold text-slate-900 dark:text-slate-100 font-mono leading-none">{value}</span>
    </div>
  );
}

function FeatureCard({ href, icon: Icon, iconColor, title, description, badge }: { href: string; icon: any; iconColor: string; title: string; description: string; badge: string }) {
  return (
    <Link href={href} className="group">
      <div className="h-full p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-emerald-500/50 transition-all space-y-4 flex flex-col justify-between">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className={`p-3 rounded-2xl ${iconColor} transition-transform group-hover:scale-110`}>
              <Icon className="h-6 w-6" />
            </div>
            <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              {badge}
            </span>
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
              {title}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        <div className="flex items-center text-xs font-semibold text-emerald-600 dark:text-emerald-400 pt-2">
          Open laboratory <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}

function ProgressTopic({ title, percentage }: { title: string; percentage: number }) {
  return (
    <div className="space-y-1.5 text-xs">
      <div className="flex justify-between font-semibold">
        <span className="text-slate-700 dark:text-slate-300">{title}</span>
        <span className="font-mono text-slate-900 dark:text-slate-100">{percentage}%</span>
      </div>
      <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
