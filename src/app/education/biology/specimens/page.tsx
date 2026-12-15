import { Metadata } from 'next';
import Link from 'next/link';
import BiologySpecimenLibrary from '@/components/biology/BiologySpecimenLibrary';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Bug } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Specimen Library | Mosh Books ECOL Biology Laboratory',
  description: 'Explore the digital Biology specimen library — plants, animals, microorganisms and prepared slides.',
};

export default function BiologySpecimensPage() {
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
              <span>Specimens</span>
            </div>
            <h1 className="flex items-center gap-2 text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100">
              <Bug className="h-8 w-8 text-emerald-500" /> Biology Specimen Library
            </h1>
            <p className="text-sm text-slate-500">Interactive specimens mapped to the ECOL syllabus.</p>
          </div>
          <Link href="/education/biology/experiments">
            <Button variant="ghost" size="sm" className="rounded-xl"><ArrowLeft className="mr-1 h-4 w-4" /> Experiments</Button>
          </Link>
        </div>
        <BiologySpecimenLibrary />
      </div>
    </div>
  );
}
