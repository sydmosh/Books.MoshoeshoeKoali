import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import PhysicsExperimentRunner from '@/components/physics/PhysicsExperimentRunner';
import { getExperimentBySlug, getPhysicsExperiments } from '@/lib/physics-db';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const experiment = getExperimentBySlug(slug);
  if (!experiment) return { title: 'Experiment Not Found | Mosh Books Physics Lab' };

  return {
    title: `${experiment.name} | Physics Laboratory`,
    description: experiment.learningOutcome,
  };
}

export async function generateStaticParams() {
  const experiments = getPhysicsExperiments();
  return experiments.map((e) => ({ slug: e.slug }));
}

export default async function PhysicsExperimentPage({ params }: PageProps) {
  const { slug } = await params;
  const experiment = getExperimentBySlug(slug);

  if (!experiment) {
    notFound();
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-4">
        <div className="flex items-center justify-between">
          <Link href="/education/physics/experiments">
            <Button variant="ghost" size="sm" className="rounded-xl">
              <ArrowLeft className="mr-1 h-4 w-4" /> Catalogue
            </Button>
          </Link>
        </div>

        <PhysicsExperimentRunner experiment={experiment} />
      </div>
    </div>
  );
}
