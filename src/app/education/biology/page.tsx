import { Metadata } from 'next';
import BiologyDashboard from '@/components/biology/BiologyDashboard';

export const metadata: Metadata = {
  title: 'Biology Lab & Life Sciences | Mosh Books Education',
  description: 'Interactive biology learning module featuring cell organelle exploration, genetics Punnett squares, DNA transcription, and human body system anatomy.',
};

export default function BiologyPage() {
  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <BiologyDashboard />
    </div>
  );
}
