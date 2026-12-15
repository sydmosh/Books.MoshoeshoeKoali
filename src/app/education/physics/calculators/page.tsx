import { Metadata } from 'next';
import Link from 'next/link';
import PhysicsCalculators from '@/components/physics/PhysicsCalculators';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Physics Formula Solvers & Calculators | Mosh Books Physics',
  description: 'Interactive physics formula calculators for Kinematics, Newton laws, Gravitation, Ohm law, and Mass-Energy equivalence.',
};

export default function PhysicsCalculatorsPage() {
  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-6">
      <div className="max-w-5xl mx-auto flex items-center gap-2">
        <Link href="/education/physics">
          <Button variant="ghost" size="sm" className="rounded-xl">
            <ArrowLeft className="mr-1 h-4 w-4" /> Physics Lab
          </Button>
        </Link>
        <span className="text-slate-400">/</span>
        <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">Calculators</span>
      </div>

      <PhysicsCalculators />
    </div>
  );
}
