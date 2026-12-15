import { Metadata } from 'next';
import Link from 'next/link';
import PhysicsExperimentCatalogue from '@/components/physics/PhysicsExperimentCatalogue';
import { Button } from '@/components/ui/button';
import { ArrowLeft, FlaskConical } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Physics Experiments | Mosh Books ECOL Laboratory',
  description: 'ECOL-aligned Physics practical experiments across Measurement, Mechanics, Thermal, Waves, Light, Electricity and Magnetism.',
};

export default function PhysicsExperimentsPage() {
  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-blue-400">
              <Link href="/education/physics" className="hover:underline">Physics Lab</Link>
              <span>/</span>
              <span>Experiments</span>
            </div>
            <h1 className="flex items-center gap-2 text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100">
              <FlaskConical className="h-8 w-8 text-blue-500" /> Physics Experiment Catalogue
            </h1>
            <p className="text-sm text-slate-500">Select a practical to begin the interactive ECOL laboratory workflow.</p>
          </div>
          <Link href="/education/physics">
            <Button variant="ghost" size="sm" className="rounded-xl"><ArrowLeft className="mr-1 h-4 w-4" /> Physics Lab</Button>
          </Link>
        </div>

        <PhysicsExperimentCatalogue />
      </div>
    </div>
  );
}
