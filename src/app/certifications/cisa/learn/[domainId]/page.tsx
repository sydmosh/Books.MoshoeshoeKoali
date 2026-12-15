import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import {
  CISA_DOMAINS,
  CisaDomainId,
} from '@/data/cisa';
import {
  getLearningPath,
  getLearningPathDuration,
  getLearningPathLessonCount,
} from '@/data/cisa-learning-paths';
import CisaLearningPath from '@/components/certifications/CisaLearningPath';
import { Button } from '@/components/ui/button';

interface PageProps {
  params: Promise<{ domainId: string }>;
}

const VALID_DOMAINS = CISA_DOMAINS.map(d => d.id);

export async function generateStaticParams() {
  return VALID_DOMAINS.map(domainId => ({ domainId }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { domainId } = await params;
  const domain = CISA_DOMAINS.find(d => d.id === domainId);
  const path = getLearningPath(domainId as CisaDomainId);
  if (!domain || !path) return { title: 'Learning Path Not Found | Mosh Books' };
  return {
    title: `${domain.title} — Learning Path | CISA Prep`,
    description: path.intro,
  };
}

export default async function CisaLearningPathPage({ params }: PageProps) {
  const { domainId } = await params;
  const domain = CISA_DOMAINS.find(d => d.id === domainId);
  const path = getLearningPath(domainId as CisaDomainId);

  if (!domain || !path) {
    notFound();
  }

  const lessons = getLearningPathLessonCount(path);
  const minutes = getLearningPathDuration(path);

  return (
    <div className="min-h-screen bg-gray-50 py-8 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="/certifications/cisa">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-1.5 h-4 w-4" /> CISA Exam Prep
            </Button>
          </Link>
          <span className="text-xs font-medium text-slate-400">
            {lessons} lessons · {minutes} min · Domain {domain.number} ({domain.weight})
          </span>
        </div>

        <CisaLearningPath path={path} />
      </div>
    </div>
  );
}
