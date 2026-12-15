import { Metadata } from 'next';
import PhysicsDashboard from '@/components/physics/PhysicsDashboard';

export const metadata: Metadata = {
  title: 'Physics Lab & Interactive Simulations | Mosh Books Education',
  description: 'Interactive physics learning module featuring projectile motion, harmonic pendulum, DC circuits, lens optics, and universal physics formula solvers.',
};

export default function PhysicsPage() {
  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <PhysicsDashboard />
    </div>
  );
}
