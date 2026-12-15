import { Metadata } from 'next';
import Link from 'next/link';
import PeriodicTable from '@/components/chemistry/PeriodicTable';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Interactive Periodic Table (118 Elements) | Mosh Books Chemistry',
  description: 'Complete IUPAC 118-element periodic table with category filtering, search, electron configurations, and element details.',
};

export default function PeriodicTablePage() {
  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Link href="/education/chemistry">
              <Button variant="ghost" size="sm" className="rounded-xl">
                <ArrowLeft className="mr-1 h-4 w-4" /> Dashboard
              </Button>
            </Link>
            <span className="text-slate-400">/</span>
            <span className="text-sm font-bold text-blue-600 dark:text-blue-400">Periodic Table</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100 flex items-center gap-2.5">
            Interactive Periodic Table of Elements
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Hover over elements for quick info or click any element to open full atomic explorer.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        <PeriodicTable />
      </div>
    </div>
  );
}
