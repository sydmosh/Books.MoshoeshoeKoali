import Link from 'next/link';
import { ArrowLeft, BookOpen, FileText } from 'lucide-react';
import { ENGLISH_PAPERS } from './paper-data';

export const metadata = {
  title: 'LGCSE English Language Past Papers | Books.MoshoeshoeKoali.com',
  description:
    'ECoL LGCSE English Language (0178) May/June 2026 past papers — view each paper in an exam-style page.',
};

export default function EnglishPapersPage() {
  return (
    <div className="min-h-screen bg-slate-100 pb-16 dark:bg-slate-950">
      <div className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Home
          </Link>
          <div className="mt-4 flex items-start gap-4">
            <div className="rounded-xl bg-amber-100 p-3 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
              <BookOpen className="h-7 w-7" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
                ECoL · LGCSE
              </p>
              <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                English Language Past Papers
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
                Official Examinations Council of Lesotho English Language (0178) papers. Open a paper
                to view it in the same exam-page layout used for the Accounting papers.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-5xl gap-4 px-4 pt-8 sm:px-6 md:grid-cols-2">
        {ENGLISH_PAPERS.map((paper) => (
          <Link
            key={paper.slug}
            href={`/english/${paper.slug}`}
            className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-700"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800 dark:bg-amber-900/50 dark:text-amber-300">
                  {paper.code}
                </span>
                <h2 className="mt-3 text-lg font-bold text-slate-900 group-hover:text-amber-700 dark:text-white dark:group-hover:text-amber-300">
                  Paper {paper.paper}
                </h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{paper.session}</p>
              </div>
              <div className="rounded-lg bg-slate-100 p-2 text-slate-500 dark:bg-slate-800 dark:text-slate-300">
                <FileText className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>{paper.pages} printed pages</span>
              <span className="font-semibold text-amber-700 dark:text-amber-400">Open paper →</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
