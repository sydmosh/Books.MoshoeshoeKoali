import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Download, Printer } from 'lucide-react';
import { ENGLISH_PAPERS, getEnglishPaper } from '../paper-data';

export function generateStaticParams() {
  return ENGLISH_PAPERS.map((p) => ({ paper: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ paper: string }> }) {
  const { paper: slug } = await params;
  const paper = getEnglishPaper(slug);
  if (!paper) return { title: 'Paper not found' };
  return {
    title: `${paper.title} (${paper.session}) | Books.MoshoeshoeKoali.com`,
    description: `${paper.subtitle}. View the full ${paper.pages}-page ECoL English Language exam paper.`,
  };
}

export default async function EnglishPaperPage({ params }: { params: Promise<{ paper: string }> }) {
  const { paper: slug } = await params;
  const paper = getEnglishPaper(slug);
  if (!paper) notFound();

  const pageNumbers = Array.from({ length: paper.pages }, (_, i) => i + 1);

  return (
    <div className="min-h-screen bg-slate-100 pb-16 dark:bg-slate-950">
      {/* Toolbar */}
      <div className="no-print sticky top-16 z-40 border-b border-slate-700 bg-slate-900 text-white shadow-lg">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 text-sm sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/english"
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-slate-300 transition hover:bg-slate-800 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Papers</span>
            </Link>
            <span className="rounded bg-amber-500 px-2 py-0.5 text-xs font-bold text-slate-950">
              ECoL {paper.code}
            </span>
            <span className="truncate font-medium text-slate-100">
              {paper.title} — {paper.session}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="hidden text-xs text-slate-300 md:inline">{paper.pages} printed pages</span>
            <a
              href={paper.pdfPath}
              download
              className="inline-flex items-center gap-1.5 rounded bg-slate-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-600"
            >
              <Download className="h-3.5 w-3.5" />
              PDF
            </a>
            <a
              href={paper.pdfPath}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 transition hover:bg-slate-200"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Open
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 pt-6 sm:px-6">
        <p className="no-print mb-4 text-center text-xs text-slate-500 dark:text-slate-400">
          Full paper displayed page-by-page in the same exam-page layout. Use <strong>PDF</strong> to
          download the original file, or <strong>Print / Open</strong> to open the original PDF.
        </p>
      </div>

      {pageNumbers.map((n) => (
        <section key={n} className="exam-page" style={{ padding: 0, overflow: 'hidden' }}>
          <img
            src={`${paper.imageDir}/page-${String(n).padStart(2, '0')}.png`}
            alt={`${paper.title} page ${n}`}
            className="block h-auto w-full"
            loading={n <= 2 ? 'eager' : 'lazy'}
          />
          <div className="px-6 pb-3 pt-1 text-right font-sans text-[10px] text-slate-400">
            Page {n} of {paper.pages}
          </div>
        </section>
      ))}

      <div className="no-print mx-auto mt-6 max-w-4xl px-4 text-center text-sm text-slate-500 dark:text-slate-400">
        <p>
          {paper.subtitle} · {paper.pages} printed pages.
        </p>
        <Link
          href="/english"
          className="mt-2 inline-block font-medium text-amber-600 hover:underline dark:text-amber-400"
        >
          ← Back to English papers
        </Link>
      </div>
    </div>
  );
}
