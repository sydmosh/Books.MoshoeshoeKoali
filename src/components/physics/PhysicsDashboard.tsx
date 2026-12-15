'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Zap,
  Activity,
  Calculator,
  Compass,
  Sparkles,
  Trophy,
  Flame,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  BarChart3,
  Sliders,
  Eye,
  FlaskConical,
  Wrench,
  GraduationCap,
  User,
  Users
} from 'lucide-react';
import { getPhysicsDashboardStats } from '@/lib/physics-db';
import { Button } from '@/components/ui/button';

export default function PhysicsDashboard() {
  const stats = getPhysicsDashboardStats();

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950 via-purple-950 to-slate-900 p-8 text-white shadow-2xl border border-indigo-800/40">
        <div className="absolute right-0 top-0 -mt-12 -mr-12 h-96 w-96 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold backdrop-blur-md border border-indigo-400/30">
              <Sparkles className="h-3.5 w-3.5" /> Mosh Books Education Series
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
              Physics Lab & Physical Science
            </h1>
            <p className="text-sm text-indigo-200/90 max-w-xl leading-relaxed">
              Explore interactive canvas simulations for projectile motion, simple pendulums, DC electric circuits, thin lens optics, and universal physics formula solvers.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/education/physics/simulations">
              <Button size="lg" className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl shadow-lg font-semibold">
                <Activity className="mr-2 h-5 w-5" /> Virtual Simulations
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Metrics Widgets */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <StatWidget icon={Compass} label="Constants" value={`${stats.totalConstants}`} color="text-indigo-400" bg="bg-indigo-500/10" />
        <StatWidget icon={BookOpen} label="Formulas" value={`${stats.totalFormulas}`} color="text-purple-400" bg="bg-purple-500/10" />
        <StatWidget icon={Activity} label="Simulations" value={`${stats.simulationsAvailable}`} color="text-cyan-400" bg="bg-cyan-500/10" />
        <StatWidget icon={Trophy} label="Avg Score" value={`${stats.averageScore}%`} color="text-emerald-400" bg="bg-emerald-500/10" />
        <StatWidget icon={CheckCircle2} label="Lessons" value={`${stats.lessonsCompleted}`} color="text-amber-400" bg="bg-amber-500/10" />
        <StatWidget icon={Flame} label="Quizzes" value={`${stats.quizzesCompleted}`} color="text-rose-400" bg="bg-rose-500/10" />
      </div>

      {/* Interactive Feature Launcher Cards */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Interactive Physics Laboratories & Solvers
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <FeatureCard
            href="/education/physics/simulations"
            icon={Sliders}
            iconColor="text-blue-500 bg-blue-500/10"
            title="Projectile Motion Lab"
            description="Simulate parabolic trajectory, range, flight time, and max height with live canvas animation."
            badge="Mechanics"
          />

          <FeatureCard
            href="/education/physics/simulations"
            icon={Activity}
            iconColor="text-indigo-500 bg-indigo-500/10"
            title="Pendulum Harmonic Motion"
            description="Explore simple harmonic oscillation, angular frequency, and kinetic vs potential energy distribution."
            badge="Oscillations"
          />

          <FeatureCard
            href="/education/physics/simulations"
            icon={Zap}
            iconColor="text-amber-500 bg-amber-500/10"
            title="DC Circuit & Ohm's Law"
            description="Build series and parallel resistor circuits with animated electron current flow and power metrics."
            badge="Electricity"
          />

          <FeatureCard
            href="/education/physics/simulations"
            icon={Eye}
            iconColor="text-cyan-500 bg-cyan-500/10"
            title="Optics & Lens Ray-Tracing"
            description="Simulate convex and concave lens ray tracing, image distance, and magnification."
            badge="Waves & Optics"
          />

        </div>
      </div>

      {/* ECOL Physics Laboratory */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          ECOL Physics Laboratory
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard
            href="/education/physics/experiments"
            icon={FlaskConical}
            iconColor="text-emerald-500 bg-emerald-500/10"
            title="Experiment Catalogue"
            description="Eleven ECOL-aligned practicals with a guided 12-step workflow, virtual labs and auto-marking."
            badge="Practicals"
          />
          <FeatureCard
            href="/education/physics/equipment"
            icon={Wrench}
            iconColor="text-blue-500 bg-blue-500/10"
            title="Equipment Library"
            description="Browse the apparatus and instruments used across the physics practical syllabus."
            badge="Apparatus"
          />
          <FeatureCard
            href="/education/physics/skills"
            icon={GraduationCap}
            iconColor="text-purple-500 bg-purple-500/10"
            title="Practical Skills"
            description="The ECOL skills framework assessed in every physics practical."
            badge="Assessment"
          />
          <FeatureCard
            href="/education/physics/simulations"
            icon={Activity}
            iconColor="text-indigo-500 bg-indigo-500/10"
            title="Virtual Simulations"
            description="Interactive canvas simulations for projectile motion, pendulum, DC circuits and thin-lens optics."
            badge="Simulate"
          />
          <FeatureCard
            href="/education/physics/learner"
            icon={User}
            iconColor="text-amber-500 bg-amber-500/10"
            title="My Laboratory"
            description="Track your practical progress, skills mastered and recommended next experiment."
            badge="Learner"
          />
          <FeatureCard
            href="/education/physics/teacher"
            icon={Users}
            iconColor="text-rose-500 bg-rose-500/10"
            title="Teacher Dashboard"
            description="Monitor class practical performance, topic mastery and skills coverage."
            badge="Teacher"
          />
        </div>
      </div>

      {/* Tools & Constants Quick Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Link href="/education/physics/calculators" className="group">
          <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-indigo-500/50 transition-all flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-4 rounded-2xl bg-indigo-500/10 text-indigo-500 group-hover:scale-110 transition-transform">
                <Calculator className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 transition-colors">
                  Physics Formula Solvers
                </h3>
                <p className="text-xs text-slate-500">
                  Instant step-by-step calculations for Kinematics, Newton's 2nd Law, Gravitation, Ohm's Law, and E=mc².
                </p>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 text-indigo-500 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        <Link href="/education/physics/constants" className="group">
          <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-purple-500/50 transition-all flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-4 rounded-2xl bg-purple-500/10 text-purple-500 group-hover:scale-110 transition-transform">
                <Compass className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-purple-600 transition-colors">
                  Physical Constants & Reference
                </h3>
                <p className="text-xs text-slate-500">
                  Verified values for c, G, h, e, k_B, N_A, ε₀, g with uncertainties and SI units.
                </p>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 text-purple-500 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>
      </div>

      {/* Curriculum Topic Mastery */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-indigo-500" /> Physics Curriculum Topic Mastery
          </h3>
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">LGCSE & A-Level Physics</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
          <ProgressTopic title="Kinematics & Motion" percentage={94} />
          <ProgressTopic title="Newtonian Dynamics & Forces" percentage={89} />
          <ProgressTopic title="Work, Energy & Power" percentage={84} />
          <ProgressTopic title="Simple Harmonic Motion & Waves" percentage={78} />
          <ProgressTopic title="Current Electricity & Circuits" percentage={91} />
          <ProgressTopic title="Modern Physics & Relativity" percentage={70} />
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
      <div className="h-full p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-indigo-500/50 transition-all space-y-4 flex flex-col justify-between">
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
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              {title}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        <div className="flex items-center text-xs font-semibold text-indigo-600 dark:text-indigo-400 pt-2">
          Open simulation <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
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
          className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
