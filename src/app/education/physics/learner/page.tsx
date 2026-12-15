import { Metadata } from 'next';
import Link from 'next/link';
import PhysicsLearnerDashboard from '@/components/physics/PhysicsLearnerDashboard';
import { Button } from '@/components/ui/button';
import { ArrowLeft, User } from 'lucide-react';

export const metadata: Metadata = {
  title: 'My Physics Laboratory | Mosh Books ECOL Laboratory',
  description: 'Track your ECOL Physics practical progress, completed experiments, earned skills and recommended next steps.',
};

export default function PhysicsLearnerPage() {
  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-blue-400">
              <Link href="/education/physics" className="hover:underline">Physics Lab</Link>
              <span>/</span>
              <Link href="/education/physics/experiments" className="hover:underline">Experiments</Link>
              <span>/</span>
              <span>My Laboratory</span>
            </div>
            <h1 className="flex items-center gap-2 text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100">
              <User className="h-8 w-8 text-blue-500" /> My Physics Laboratory
            </h1>
            <p className="text-sm text-slate-500">Your personal ECOL practical portfolio and progress.</p>
          </div>
          <Link href="/education/physics/experiments">
            <Button variant="ghost" size="sm" className="rounded-xl"><ArrowLeft className="mr-1 h-4 w-4" /> Experiments</Button>
          </Link>
        </div>

        <PhysicsLearnerDashboard />
      </div>
    </div>
  );
}
