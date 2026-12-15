import { Metadata } from 'next';
import Link from 'next/link';
import BiologyExperimentCatalogue from '@/components/biology/BiologyExperimentCatalogue';
import { Button } from '@/components/ui/button';
import { ArrowLeft, FlaskConical } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Biology Experiments | Mosh Books ECOL Laboratory',
  description: 'ECOL-aligned Biology practical experiments across Cell Biology, Molecules, Enzymes, Plants, Humans, Respiration and Ecology.',
};

export default function BiologyExperimentsPage() {
  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <Link href="/education/biology" className="hover:underline">Biology Lab</Link>
              <span>/</span>
              <span>Experiments</span>
            </div>
            <h1 className="flex items-center gap-2 text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100">
              <FlaskConical className="h-8 w-8 text-emerald-500" /> Biology Experiment Catalogue
            </h1>
            <p className="text-sm text-slate-500">Select a practical to begin the interactive ECOL laboratory workflow.</p>
          </div>
          <Link href="/education/biology">
            <Button variant="ghost" size="sm" className="rounded-xl"><ArrowLeft className="mr-1 h-4 w-4" /> Biology Lab</Button>
          </Link>
        </div>

        <BiologyExperimentCatalogue />
      </div>
    </div>
  );
}
