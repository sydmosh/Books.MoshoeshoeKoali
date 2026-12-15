import { Metadata } from 'next';
import Link from 'next/link';
import PhysicsEquipmentLibrary from '@/components/physics/PhysicsEquipmentLibrary';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Wrench } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Physics Equipment Library | Mosh Books ECOL Laboratory',
  description: 'Browse the ECOL Physics laboratory apparatus and instruments used across practical experiments.',
};

export default function PhysicsEquipmentPage() {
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
              <span>Equipment</span>
            </div>
            <h1 className="flex items-center gap-2 text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100">
              <Wrench className="h-8 w-8 text-blue-500" /> Physics Equipment Library
            </h1>
            <p className="text-sm text-slate-500">Apparatus and instruments for the ECOL practical syllabus.</p>
          </div>
          <Link href="/education/physics/experiments">
            <Button variant="ghost" size="sm" className="rounded-xl"><ArrowLeft className="mr-1 h-4 w-4" /> Experiments</Button>
          </Link>
        </div>

        <PhysicsEquipmentLibrary />
      </div>
    </div>
  );
}
