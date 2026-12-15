import { Metadata } from 'next';
import Link from 'next/link';
import BiologyTeacherDashboard from '@/components/biology/BiologyTeacherDashboard';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Teacher Laboratory Dashboard | Mosh Books ECOL Biology Laboratory',
  description: 'Monitor class-level ECOL Biology practical performance, topic mastery and skills coverage.',
};

export default function BiologyTeacherPage() {
  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <Link href="/education/biology" className="hover:underline">Biology Lab</Link>
              <span>/</span>
              <Link href="/education/biology/experiments" className="hover:underline">Experiments</Link>
              <span>/</span>
              <span>Teacher View</span>
            </div>
            <h1 className="flex items-center gap-2 text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100">
              <Users className="h-8 w-8 text-emerald-500" /> Teacher Laboratory Dashboard
            </h1>
            <p className="text-sm text-slate-500">Class overview for ECOL Biology practicals.</p>
          </div>
          <Link href="/education/biology/experiments">
            <Button variant="ghost" size="sm" className="rounded-xl"><ArrowLeft className="mr-1 h-4 w-4" /> Experiments</Button>
          </Link>
        </div>
        <BiologyTeacherDashboard />
      </div>
    </div>
  );
}
