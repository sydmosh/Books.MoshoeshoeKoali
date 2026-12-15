import { Metadata } from 'next';
import MathDashboard from '@/components/mathematics/MathDashboard';

export const metadata: Metadata = {
  title: 'Mathematics Lab & Interactive Solvers | Mosh Books Education',
  description: 'Interactive mathematics lab with quadratic solvers, parabola graphing, trig unit circle, statistics calculators, and formula library.',
};

export default function MathPage() {
  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <MathDashboard />
    </div>
  );
}
