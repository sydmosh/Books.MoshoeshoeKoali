import { Metadata } from 'next';
import Link from 'next/link';
import BiologyVirtualLab from '@/components/biology/BiologyVirtualLab';
import { getBiologySpecimens } from '@/lib/biology-db';
import { BiologyVirtualLabConfig } from '@/types/biology-lab';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Microscope } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Virtual Microscope | Mosh Books ECOL Biology Laboratory',
  description: 'Interactive virtual microscope for observing Biology specimens at adjustable magnification.',
};

export default function BiologyMicroscopyPage() {
  const specimens = getBiologySpecimens().slice(0, 8).map((s) => ({ id: s.id, label: s.name }));
  const config: BiologyVirtualLabConfig = {
    engine: 'microscopy',
    controls: [{ label: 'Magnification', min: 40, max: 400, step: 40, unit: 'x' }],
    graphX: 'n/a',
    graphY: 'n/a',
    gradientMeaning: 'n/a',
    specimens,
  };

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
              <span>Microscopy</span>
            </div>
            <h1 className="flex items-center gap-2 text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100">
              <Microscope className="h-8 w-8 text-emerald-500" /> Virtual Microscope
            </h1>
            <p className="text-sm text-slate-500">Select a specimen, change magnification and observe structures.</p>
          </div>
          <Link href="/education/biology/experiments">
            <Button variant="ghost" size="sm" className="rounded-xl"><ArrowLeft className="mr-1 h-4 w-4" /> Experiments</Button>
          </Link>
        </div>
        <BiologyVirtualLab config={config} />
      </div>
    </div>
  );
}
