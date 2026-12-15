import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import BiologyExperimentRunner from '@/components/biology/BiologyExperimentRunner';
import { getBiologyExperimentBySlug, getBiologyExperiments } from '@/lib/biology-db';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const experiment = getBiologyExperimentBySlug(slug);
  if (!experiment) return { title: 'Experiment Not Found | Mosh Books Biology Lab' };
  return { title: `${experiment.name} | Biology Laboratory`, description: experiment.learningOutcome };
}

export async function generateStaticParams() {
  return getBiologyExperiments().map((e) => ({ slug: e.slug }));
}

export default async function BiologyExperimentPage({ params }: PageProps) {
  const { slug } = await params;
  const experiment = getBiologyExperimentBySlug(slug);
  if (!experiment) notFound();

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-4">
        <div className="flex items-center justify-between">
          <Link href="/education/biology/experiments">
            <Button variant="ghost" size="sm" className="rounded-xl"><ArrowLeft className="mr-1 h-4 w-4" /> Catalogue</Button>
          </Link>
        </div>
        <BiologyExperimentRunner experiment={experiment} />
      </div>
    </div>
  );
}
