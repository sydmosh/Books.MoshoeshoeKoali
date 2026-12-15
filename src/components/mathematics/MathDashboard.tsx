'use client';

import Link from 'next/link';
import {
  Calculator,
  Compass,
  BarChart3,
  Triangle,
  Sparkles,
  Trophy,
  Flame,
  BookOpen,
  CheckCircle2,
  ArrowRight,
  Pi,
  Sigma,
  Divide
} from 'lucide-react';
import { getMathDashboardStats } from '@/lib/mathematics-db';
import { Button } from '@/components/ui/button';

export default function MathDashboard() {
  const stats = getMathDashboardStats();

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-950 via-indigo-950 to-violet-900 p-8 text-white shadow-2xl border border-blue-800/40">
        <div className="absolute right-0 top-0 -mt-12 -mr-12 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold backdrop-blur-md border border-blue-400/30">
              <Sparkles className="h-3.5 w-3.5" /> Mosh Books Education Series
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
              Mathematics Lab & Interactive Tools
            </h1>
            <p className="text-sm text-blue-200/90 max-w-xl leading-relaxed">
              Explore interactive graphing, quadratic solvers, unit circle trigonometry, statistics calculators, geometry references, and formula libraries.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/education/mathematics/tools">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-500 text-white rounded-2xl shadow-lg font-semibold">
                <Calculator className="mr-2 h-5 w-5" /> Interactive Tools
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <StatW icon={Pi} label="Formulas" value={`${stats.totalFormulas}`} color="text-indigo-400" bg="bg-indigo-500/10" />
        <StatW icon={Calculator} label="Tools" value={`${stats.totalTools}`} color="text-blue-400" bg="bg-blue-500/10" />
        <StatW icon={BookOpen} label="Topics" value={`${stats.totalTools}`} color="text-cyan-400" bg="bg-cyan-500/10" />
        <StatW icon={Trophy} label="Avg Score" value={`${stats.averageScore}%`} color="text-emerald-400" bg="bg-emerald-500/10" />
        <StatW icon={CheckCircle2} label="Lessons" value={`${stats.lessonsCompleted}`} color="text-amber-400" bg="bg-amber-500/10" />
        <StatW icon={Flame} label="Problems" value={`${stats.practiceProblems}`} color="text-rose-400" bg="bg-rose-500/10" />
      </div>

      {/* Feature Cards */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Interactive Mathematics Tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard href="/education/mathematics/tools" icon={Sigma} iconColor="text-indigo-500 bg-indigo-500/10" title="Quadratic Solver & Graphing" description="Solve ax² + bx + c = 0 with live parabola canvas, discriminant, roots, and vertex display." badge="Algebra" />
          <FeatureCard href="/education/mathematics/tools" icon={Compass} iconColor="text-cyan-500 bg-cyan-500/10" title="Unit Circle & Trigonometry" description="Interactive unit circle with sin, cos, and tan projections for any angle 0° to 360°." badge="Trigonometry" />
          <FeatureCard href="/education/mathematics/tools" icon={BarChart3} iconColor="text-emerald-500 bg-emerald-500/10" title="Statistics Calculator" description="Enter a dataset and compute mean, median, mode, standard deviation, variance, and range." badge="Statistics" />
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Link href="/education/mathematics/formulas" className="group">
          <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-blue-500/50 transition-all flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-4 rounded-2xl bg-blue-500/10 text-blue-500 group-hover:scale-110 transition-transform"><Pi className="h-7 w-7" /></div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 transition-colors">Formula Library</h3>
                <p className="text-xs text-slate-500">Algebra, Geometry, Trig, Calculus, Number Theory, and Statistics formulas.</p>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 text-blue-500 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>
        <Link href="/maths" className="group">
          <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-purple-500/50 transition-all flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-4 rounded-2xl bg-purple-500/10 text-purple-500 group-hover:scale-110 transition-transform"><BookOpen className="h-7 w-7" /></div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-purple-600 transition-colors">Past Papers & Mark Schemes</h3>
                <p className="text-xs text-slate-500">IGCSE Mathematics 0580 & ECoL LGCSE past examination papers.</p>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 text-purple-500 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>
      </div>

      {/* Progress */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2"><BarChart3 className="h-5 w-5 text-blue-500" /> Mathematics Topic Mastery</h3>
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">LGCSE & IGCSE Curriculum</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
          <ProgressBar title="Algebra & Equations" pct={92} />
          <ProgressBar title="Geometry & Mensuration" pct={87} />
          <ProgressBar title="Trigonometry" pct={79} />
          <ProgressBar title="Statistics & Probability" pct={85} />
          <ProgressBar title="Number Theory & Sequences" pct={90} />
          <ProgressBar title="Calculus (Differentiation)" pct={72} />
        </div>
      </div>
    </div>
  );
}

function StatW({ icon: Icon, label, value, color, bg }: { icon: any; label: string; value: string; color: string; bg: string }) {
  return (
    <div className="p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center justify-center text-center space-y-1">
      <div className={`p-2 rounded-xl ${bg} ${color}`}><Icon className="h-4 w-4" /></div>
      <span className="text-[10px] text-slate-400 font-medium">{label}</span>
      <span className="text-base font-extrabold text-slate-900 dark:text-slate-100 font-mono leading-none">{value}</span>
    </div>
  );
}

function FeatureCard({ href, icon: Icon, iconColor, title, description, badge }: { href: string; icon: any; iconColor: string; title: string; description: string; badge: string }) {
  return (
    <Link href={href} className="group">
      <div className="h-full p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-blue-500/50 transition-all space-y-4 flex flex-col justify-between">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className={`p-3 rounded-2xl ${iconColor} transition-transform group-hover:scale-110`}><Icon className="h-6 w-6" /></div>
            <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">{badge}</span>
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{title}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{description}</p>
          </div>
        </div>
        <div className="flex items-center text-xs font-semibold text-blue-600 dark:text-blue-400 pt-2">
          Open tool <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}

function ProgressBar({ title, pct }: { title: string; pct: number }) {
  return (
    <div className="space-y-1.5 text-xs">
      <div className="flex justify-between font-semibold">
        <span className="text-slate-700 dark:text-slate-300">{title}</span>
        <span className="font-mono text-slate-900 dark:text-slate-100">{pct}%</span>
      </div>
      <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
