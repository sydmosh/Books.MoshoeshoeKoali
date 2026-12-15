import { Metadata } from 'next';
import Link from 'next/link';
import BiologyEquipmentLibrary from '@/components/biology/BiologyEquipmentLibrary';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Wrench } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Biology Equipment Library | Mosh Books ECOL Laboratory',
  description: 'Browse the apparatus and instruments used across the ECOL Biology practical syllabus.',
};

export default function BiologyEquipmentPage() {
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
              <span>Equipment</span>
            </div>
            <h1 className="flex items-center gap-2 text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100">
              <Wrench className="h-8 w-8 text-emerald-500" /> Biology Equipment Library
            </h1>
            <p className="text-sm text-slate-500">Apparatus and instruments for the ECOL practical syllabus.</p>
          </div>
          <Link href="/education/biology/experiments">
            <Button variant="ghost" size="sm" className="rounded-xl"><ArrowLeft className="mr-1 h-4 w-4" /> Experiments</Button>
          </Link>
        </div>
        <BiologyEquipmentLibrary />
      </div>
    </div>
  );
}
