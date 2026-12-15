import { Metadata } from 'next';
import ChemistryDashboard from '@/components/chemistry/ChemistryDashboard';

export const metadata: Metadata = {
  title: 'Chemistry Lab & Interactive Periodic Table | Mosh Books Education',
  description: 'Interactive chemistry learning module for Mosh Books featuring all 118 elements, 3D atom models, equation balancer, and virtual laboratory.',
};

export default function ChemistryPage() {
  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <ChemistryDashboard />
    </div>
  );
}
