import { Metadata } from 'next';
import Link from 'next/link';
import BiologyDrawingTool from '@/components/biology/BiologyDrawingTool';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Pencil } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Biological Drawing Tool | Mosh Books ECOL Biology Laboratory',
  description: 'Create and self-assess scientific biological drawings against the ECOL drawing criteria.',
};

export default function BiologyDrawingPage() {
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
              <span>Drawing</span>
            </div>
            <h1 className="flex items-center gap-2 text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100">
              <Pencil className="h-8 w-8 text-emerald-500" /> Biological Drawing Tool
            </h1>
            <p className="text-sm text-slate-500">Draw a specimen and check it against the scientific drawing criteria.</p>
          </div>
          <Link href="/education/biology/experiments">
            <Button variant="ghost" size="sm" className="rounded-xl"><ArrowLeft className="mr-1 h-4 w-4" /> Experiments</Button>
          </Link>
        </div>
        <BiologyDrawingTool />
      </div>
    </div>
  );
}
