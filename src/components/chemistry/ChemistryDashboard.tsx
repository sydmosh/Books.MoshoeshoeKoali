'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Atom,
  Grid,
  Calculator,
  FlaskConical,
  GraduationCap,
  Sparkles,
  Trophy,
  Flame,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Search,
  Users,
  BarChart3,
  FileSpreadsheet,
  Award
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { getChemistryDashboardStats } from '@/lib/chemistry-db';
import { ELEMENT_CATEGORIES, PERIODIC_ELEMENTS } from '@/data/chemistry/elements';
import { Button } from '@/components/ui/button';

export default function ChemistryDashboard() {
  const { profile, isAdmin } = useAuth();
  const stats = getChemistryDashboardStats();
  const [searchQuery, setSearchQuery] = useState('');

  const isTeacherOrAdmin = isAdmin || profile?.educationRole === 'teacher';

  const categoryCounts = PERIODIC_ELEMENTS.reduce((acc, el) => {
    acc[el.category] = (acc[el.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 p-8 text-white shadow-2xl border border-blue-800/40">
        <div className="absolute right-0 top-0 -mt-12 -mr-12 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold backdrop-blur-md border border-blue-400/30">
              <Sparkles className="h-3.5 w-3.5" /> Mosh Books Education Series
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
              Chemistry Lab & Periodic Science
            </h1>
            <p className="text-sm text-blue-200/90 max-w-xl leading-relaxed">
              Explore all 118 chemical elements, 3D atomic structures, chemical equation balancing, molar mass calculators, and virtual lab simulations.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/education/chemistry/periodic-table">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-500 text-white rounded-2xl shadow-lg font-semibold">
                <Grid className="mr-2 h-5 w-5" /> Open Periodic Table
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Key Metric Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        <StatWidget icon={Grid} label="Elements" value="118" color="text-blue-500" bg="bg-blue-500/10" />
        <StatWidget icon={BookOpen} label="Lessons" value={`${stats.lessonsCompleted}`} color="text-indigo-500" bg="bg-indigo-500/10" />
        <StatWidget icon={GraduationCap} label="Quizzes" value={`${stats.quizzesCompleted}`} color="text-purple-500" bg="bg-purple-500/10" />
        <StatWidget icon={Trophy} label="Avg Score" value={`${stats.averageQuizScore}%`} color="text-emerald-500" bg="bg-emerald-500/10" />
        <StatWidget icon={Flame} label="Streak" value={`${stats.learningStreakDays}d`} color="text-amber-500" bg="bg-amber-500/10" />
        <StatWidget icon={CheckCircle2} label="Mastered" value={`${stats.topicsMastered}`} color="text-teal-500" bg="bg-teal-500/10" />
        <StatWidget icon={AlertCircle} label="Revision" value={`${stats.topicsNeedingRevision}`} color="text-rose-500" bg="bg-rose-500/10" />
      </div>

      {/* Main Feature Cards Grid */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Interactive Chemistry Tools
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          
          <FeatureCard
            href="/education/chemistry/periodic-table"
            icon={Grid}
            iconColor="text-blue-500 bg-blue-500/10"
            title="Interactive Periodic Table"
            description="Explore all 118 elements with IUPAC standard layouts, category filters, and detailed atomic specs."
            badge="118 Elements"
          />

          <FeatureCard
            href="/education/chemistry/atom-explorer"
            icon={Atom}
            iconColor="text-cyan-500 bg-cyan-500/10"
            title="3D Atom Visualizer"
            description="Inspect electron shells, protons, neutrons, and orbital subshells for any element."
            badge="Interactive 3D"
          />

          <FeatureCard
            href="/education/chemistry/calculators"
            icon={Calculator}
            iconColor="text-indigo-500 bg-indigo-500/10"
            title="Chemistry Calculators"
            description="Calculate molar mass, stoic ratios, and chemical formula breakdowns instantaneously."
            badge="Molar Mass & Stoic"
          />

          <FeatureCard
            href="/education/chemistry/balancer"
            icon={Sparkles}
            iconColor="text-purple-500 bg-purple-500/10"
            title="Equation Balancer"
            description="Deterministic matrix algorithm balances complex chemical equations step-by-step."
            badge="Matrix Algorithm"
          />

          <FeatureCard
            href="/education/chemistry/solubility"
            icon={FlaskConical}
            iconColor="text-teal-500 bg-teal-500/10"
            title="Solubility Reference"
            description="Quickly verify cation and anion precipitation rules and solubility exceptions."
            badge="Reference"
          />

          <FeatureCard
            href="/education/chemistry/virtual-lab"
            icon={Flame}
            iconColor="text-amber-500 bg-amber-500/10"
            title="Virtual Chemistry Lab"
            description="Safely simulate acid-base titrations, pH changes, and chemical reactions in browser."
            badge="Simulations"
          />

        </div>
      </div>

      {/* Topic Mastery & Element Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Topic Mastery Progress */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-blue-500" /> Curriculum Topic Mastery
            </h3>
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">LGCSE & IB Chemistry</span>
          </div>

          <div className="space-y-3 pt-2">
            <ProgressTopic title="Atomic Structure & Isotopes" percentage={92} />
            <ProgressTopic title="Periodic Table & Element Trends" percentage={81} />
            <ProgressTopic title="Chemical Bonding & Structure" percentage={74} />
            <ProgressTopic title="Chemical Equations & Balancing" percentage={68} />
            <ProgressTopic title="Acids, Bases & pH Scale" percentage={88} />
            <ProgressTopic title="Stoichiometry & Molar Calculations" percentage={62} />
          </div>
        </div>

        {/* Categories Distribution Widget */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Grid className="h-5 w-5 text-indigo-500" /> Element Categories
          </h3>

          <div className="space-y-2 text-xs max-h-[260px] overflow-y-auto pr-1">
            {Object.entries(ELEMENT_CATEGORIES).map(([key, cat]) => (
              <div key={key} className="flex items-center justify-between p-2 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <span className="font-semibold text-slate-700 dark:text-slate-300">{cat.name}</span>
                <span className={`px-2 py-0.5 rounded-md font-mono font-bold ${cat.color}`}>
                  {categoryCounts[key] || 0}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Teacher / Admin Dashboard Section if user has privileges */}
      {isTeacherOrAdmin && (
        <div className="p-6 rounded-3xl bg-slate-900 text-slate-100 space-y-4 border border-slate-800 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center text-white">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Teacher & Class Management</h3>
                <p className="text-xs text-slate-400">Assign worksheets, track student progress, and monitor quiz scores.</p>
              </div>
            </div>
            <Link href="/education/chemistry/teacher">
              <Button size="sm" className="bg-blue-600 hover:bg-blue-500 text-white rounded-xl">
                Open Teacher Portal
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

function StatWidget({
  icon: Icon,
  label,
  value,
  color,
  bg,
}: {
  icon: any;
  label: string;
  value: string;
  color: string;
  bg: string;
}) {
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

function FeatureCard({
  href,
  icon: Icon,
  iconColor,
  title,
  description,
  badge,
}: {
  href: string;
  icon: any;
  iconColor: string;
  title: string;
  description: string;
  badge: string;
}) {
  return (
    <Link href={href} className="group">
      <div className="h-full p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-blue-500/50 transition-all space-y-4 flex flex-col justify-between">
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
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {title}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        <div className="flex items-center text-xs font-semibold text-blue-600 dark:text-blue-400 pt-2">
          Explore module <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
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
          className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
