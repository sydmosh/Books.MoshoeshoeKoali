import Link from 'next/link';
import {
  ArrowRight,
  BookOpenCheck,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Landmark,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'LGCSE Accounting Past Papers',
  description:
    'Work through ECoL LGCSE Accounting past papers online, with full answer sheets and step-by-step workings.',
};

interface PaperCard {
  href: string;
  code: string;
  title: string;
  session: string;
  duration: string;
  marks: number;
  questions: number;
  blurb: string;
  accent: string;
  topics: string[];
  available: boolean;
}

const papers: PaperCard[] = [
  {
    href: '/accounting/paper-1',
    code: '0187/01',
    title: 'Accounting Paper 1',
    session: 'October/November 2025',
    duration: '1 hour 15 minutes',
    marks: 50,
    questions: 4,
    blurb:
      'Fifteen multiple-choice parts, control accounts, incomplete records and ratio analysis — fully transcribed with answers and workings.',
    accent: 'from-amber-500 to-orange-600',
    topics: ['MCQ (15)', 'Control accounts', 'Incomplete records', 'Ratios'],
    available: true,
  },
  {
    href: '/accounting/paper-2',
    code: '0187/02',
    title: 'Accounting Paper 2',
    session: 'October/November 2025',
    duration: '2 hours',
    marks: 100,
    questions: 5,
    blurb:
      'Bank reconciliation, depreciation, company equity, bad debts and suspense, partnership final accounts, and liquidity ratios.',
    accent: 'from-orange-500 to-rose-600',
    topics: ['Bank reconciliation', 'Depreciation', 'Partnerships', 'Ratio analysis'],
    available: true,
  },
];

export default function AccountingPapersIndex() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/60 via-white to-white dark:from-amber-950/20 dark:via-slate-950 dark:to-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/25">
                <Landmark className="h-5 w-5" />
              </span>
              <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100 dark:bg-amber-900/40 dark:text-amber-200">
                ECoL LGCSE · Accounting
              </Badge>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Accounting Past Papers
            </h1>
            <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-400">
              Real Examinations Council of Lesotho papers, rebuilt as interactive pages inside the
              app — no PDF viewer needed. Reveal the full answer sheet and workings for every
              question when you are ready.
            </p>
          </div>
          <div className="flex gap-2 text-sm">
            <Badge variant="secondary" className="gap-1">
              <CheckCircle2 className="h-3.5 w-3.5" /> Answers included
            </Badge>
            <Badge variant="secondary" className="gap-1">
              <BookOpenCheck className="h-3.5 w-3.5" /> Worked solutions
            </Badge>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {papers.map((paper) => (
            <Card
              key={paper.href}
              className="group overflow-hidden border-slate-200/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800"
            >
              <div className={`h-1.5 w-full bg-gradient-to-r ${paper.accent}`} />
              <CardContent className="flex h-full flex-col p-6">
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                      {paper.code}
                    </p>
                    <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                      {paper.title}
                    </h2>
                  </div>
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    <FileText className="h-5 w-5" />
                  </span>
                </div>

                <div className="mb-4 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-slate-600 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" /> {paper.session}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" /> {paper.duration}
                  </span>
                </div>

                <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {paper.blurb}
                </p>

                <div className="mb-5 flex flex-wrap gap-1.5">
                  {paper.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {topic}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                  <div className="text-sm">
                    <span className="font-bold text-slate-900 dark:text-white">{paper.marks}</span>
                    <span className="text-slate-500 dark:text-slate-400"> marks · </span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {paper.questions}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400"> questions</span>
                  </div>
                  {paper.available ? (
                    <Button asChild size="sm" className="gap-1.5">
                      <Link href={paper.href}>
                        Start paper
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </Button>
                  ) : (
                    <span className="rounded-md bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                      In progress
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-10 rounded-xl border border-dashed border-slate-300 bg-white/60 p-4 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-400">
          <strong className="text-slate-700 dark:text-slate-200">How to use:</strong> attempt each
          question first, then press <em>Show answers &amp; workings</em> in the toolbar to check
          yourself. Ticks, notes and answers can be printed or saved as PDF for marking.
        </div>
      </div>
    </div>
  );
}
