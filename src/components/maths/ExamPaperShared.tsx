'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowLeft, Eye, EyeOff, Printer } from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  ECoL Crest & Footer                                               */
/* ------------------------------------------------------------------ */

export function ECOLCrestSVG({ size = 74 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size * 0.92}
      viewBox="0 0 120 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Examinations Council of Lesotho crest"
    >
      <circle cx="60" cy="48" r="36" stroke="#111" strokeWidth="2.5" />
      <circle cx="60" cy="48" r="31" stroke="#111" strokeWidth="1.2" strokeDasharray="3 2" />
      <path d="M36 58 L60 22 L84 58 Z" fill="#fff" stroke="#111" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="60" cy="19" r="3.5" fill="none" stroke="#111" strokeWidth="2" />
      <path d="M43 48 H77" stroke="#111" strokeWidth="1.8" />
      <path
        d="M34 62 Q47 58 60 63 Q73 58 86 62 L84 74 Q72 70 60 75 Q48 70 36 74 Z"
        fill="#fff"
        stroke="#111"
        strokeWidth="2"
      />
      <line x1="60" y1="63" x2="60" y2="75" stroke="#111" strokeWidth="1.8" />
      <path d="M22 86 Q60 96 98 86 L94 96 Q60 105 26 96 Z" fill="#fff" stroke="#111" strokeWidth="1.8" />
      <text x="60" y="94" textAnchor="middle" fontSize="8.5" fontWeight="bold" fontFamily="serif" fill="#111">
        ECOL
      </text>
    </svg>
  );
}

export function ExamFooter({
  code,
  turnOver = false,
  year = '2026',
}: {
  code: string;
  turnOver?: boolean;
  year?: string;
}) {
  return (
    <div className="mt-auto flex items-end justify-between pt-4 font-sans text-[11px] text-black">
      <span>© ECoL {year}</span>
      <span className="font-mono tracking-wide">{code}</span>
      <span className="flex min-w-[96px] items-center justify-end gap-2 font-bold">
        {turnOver && <span className="font-sans font-bold">[Turn over</span>}
      </span>
    </div>
  );
}

export function PageShell({
  children,
  footer,
  code = '0178/01/M/J/26',
  turnOver = false,
}: {
  children: ReactNode;
  footer?: ReactNode;
  code?: string;
  turnOver?: boolean;
}) {
  return (
    <section className="exam-page">
      <div className="flex flex-1 flex-col">{children}</div>
      {footer ?? <ExamFooter code={code} turnOver={turnOver} />}
    </section>
  );
}

export function PageNumber({ n }: { n: number }) {
  return <div className="mb-4 text-center font-sans text-[13px] font-bold">{n}</div>;
}

/* ------------------------------------------------------------------ */
/*  Toolbar & Cover Page                                              */
/* ------------------------------------------------------------------ */

export function MathsExamToolbar({
  code,
  title,
  subtitle,
  showAnswers,
  onToggleAnswers,
}: {
  code: string;
  title: string;
  subtitle: string;
  showAnswers: boolean;
  onToggleAnswers: () => void;
}) {
  return (
    <div className="no-print sticky top-16 z-40 border-b border-slate-700 bg-slate-900 text-white shadow-lg">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 text-sm sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/maths"
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Papers</span>
          </Link>
          <span className="rounded bg-amber-500 px-2 py-0.5 text-xs font-bold text-slate-950">
            ECoL {code}
          </span>
          <span className="truncate font-medium text-slate-100">{title}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="hidden text-xs text-slate-300 md:inline">{subtitle}</span>
          <button
            type="button"
            onClick={onToggleAnswers}
            aria-pressed={showAnswers}
            className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-semibold transition ${
              showAnswers
                ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                : 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/40 hover:bg-emerald-500/25'
            }`}
          >
            {showAnswers ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {showAnswers ? 'Hide answers' : 'Show answers & workings'}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 transition hover:bg-slate-200"
          >
            <Printer className="h-3.5 w-3.5" />
            Print
          </button>
        </div>
      </div>
    </div>
  );
}

export function MathsCoverPage({
  paperLabel,
  code,
  session = 'May/June 2026',
  duration,
  marks,
  calculatorAllowed,
  additionalMaterials,
  printedPagesText,
  answerOnPaperFirst = false,
}: {
  paperLabel: string;
  code: string;
  session?: string;
  duration: string;
  marks: number;
  calculatorAllowed: boolean;
  additionalMaterials: string[];
  printedPagesText: string;
  answerOnPaperFirst?: boolean;
}) {
  const [candidate, setCandidate] = useState({ name: '', centre: '', number: '' });

  return (
    <PageShell
      footer={
        <div className="mt-auto flex items-center justify-between pt-6 font-sans text-[11px] text-black">
          <span>© ECoL 2026</span>
          <div className="flex items-center gap-2">
            <ECOLCrestSVG size={34} />
            <span className="text-[11.5px]">Examinations Council of Lesotho</span>
          </div>
          <span className="w-16" />
        </div>
      }
    >
      <div className="flex items-start gap-5">
        <ECOLCrestSVG size={86} />
        <div className="pt-1">
          <h1 className="font-sans text-[16.5px] font-extrabold uppercase leading-tight tracking-wide">
            Examinations Council of Lesotho
          </h1>
          <p className="mt-1 font-sans text-[14px]">Lesotho General Certificate of Secondary Education</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-[115px_1fr] items-center gap-y-3 text-[12px]">
        <div className="flex flex-col justify-center font-semibold uppercase leading-tight tracking-wide">
          <span>Candidate</span>
          <span>name</span>
        </div>
        <input
          type="text"
          value={candidate.name}
          onChange={(e) => setCandidate({ ...candidate, name: e.target.value })}
          aria-label="Candidate name"
          className="h-9 border border-black px-2 font-mono text-[13px] text-blue-950 outline-none focus:bg-sky-50"
        />

        <div className="flex flex-col justify-center font-semibold uppercase leading-tight tracking-wide">
          <span>Centre</span>
          <span>number</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <div className="flex" aria-label="Centre number">
            {Array.from({ length: 5 }).map((_, i) => (
              <input
                key={i}
                maxLength={1}
                aria-label={`Centre number digit ${i + 1}`}
                value={candidate.centre[i] ?? ''}
                onChange={(e) => {
                  const arr = candidate.centre.padEnd(5, ' ').slice(0, 5).split('');
                  arr[i] = e.target.value.slice(-1).toUpperCase();
                  setCandidate({ ...candidate, centre: arr.join('').replace(/\s+$/, '') });
                }}
                className="-ml-[1px] first:ml-0 h-9 w-8 border border-black text-center font-mono text-[13px] text-blue-950 outline-none focus:z-10 focus:bg-sky-50"
              />
            ))}
          </div>
          <div className="flex flex-col justify-center font-semibold uppercase leading-tight tracking-wide">
            <span>Candidate</span>
            <span>number</span>
          </div>
          <div className="flex" aria-label="Candidate number">
            {Array.from({ length: 9 }).map((_, i) => (
              <input
                key={i}
                maxLength={1}
                aria-label={`Candidate number digit ${i + 1}`}
                value={candidate.number[i] ?? ''}
                onChange={(e) => {
                  const arr = candidate.number.padEnd(9, ' ').slice(0, 9).split('');
                  arr[i] = e.target.value.slice(-1).toUpperCase();
                  setCandidate({ ...candidate, number: arr.join('').replace(/\s+$/, '') });
                }}
                className="-ml-[1px] first:ml-0 h-9 w-7 border border-black text-center font-mono text-[13px] text-blue-950 outline-none focus:z-10 focus:bg-sky-50"
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-start justify-between border-t border-black pt-3 font-sans">
        <div>
          <p className="text-[16px] font-bold tracking-wide">MATHEMATICS</p>
          <p className="mt-0.5 text-[14px]">{paperLabel}</p>
        </div>
        <div className="text-right text-[13px]">
          <p className="text-[15px] font-bold">{code}</p>
          <p className="mt-0.5 font-semibold">{session}</p>
          <p className="mt-0.5 font-bold">{duration}</p>
          <p className="mt-0.5 font-bold">Marks: {marks}</p>
        </div>
      </div>

      <div className="mt-4 space-y-1.5 text-[13px]">
        {answerOnPaperFirst && <p>Candidates answer on the Question Paper.</p>}
        <div className="flex items-start gap-2">
          <span className="shrink-0">Additional Materials:</span>
          <div>
            {additionalMaterials.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </div>
        {!answerOnPaperFirst && <p>Candidates answer on the Question Paper.</p>}
      </div>

      <div className="mt-5 border-t border-black pt-4">
        <h2 className="font-sans text-[13.5px] font-bold uppercase">Read these instructions first</h2>
        <div className="mt-3 space-y-1 text-[13px] leading-relaxed">
          <p>
            Write your name, centre number and candidate number in the relevant spaces provided at the
            top of this page.
          </p>
          <p>Write in dark blue or black pen.</p>
          <p>You may use an HB pencil for any diagrams or graphs.</p>
          <p>Do not use staples, paper clips, glue or correction fluid.</p>
          <div className="pt-2 space-y-1">
            <p>
              Answer <span className="font-bold">all</span> questions.
            </p>
            {calculatorAllowed ? (
              <>
                <p>Electronic calculators should be used.</p>
                <p>If working is needed for any question, it must be shown below that question.</p>
                <p>
                  If the degree of accuracy is not specified in the question, and if the answer is
                  not exact, give the answer to three significant figures. Give answers in degrees to
                  one decimal place.
                </p>
                <p>For π, use either your calculator value or 3.142.</p>
              </>
            ) : (
              <>
                <p>
                  ELECTRONIC CALCULATORS <span className="font-bold">MUST NOT</span> BE USED IN THIS
                  PAPER.
                </p>
                <p>If working is needed for any question, it must be shown below that question.</p>
              </>
            )}
            <p className="pt-2">
              The number of marks is given in brackets [ ] at the end of each question or part
              question.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-auto border-t border-black pt-4">
        <p className="text-center text-[12.5px]">{printedPagesText}</p>
      </div>
    </PageShell>
  );
}

export function PaperEndNote({
  code,
  paperName,
}: {
  code: string;
  paperName: string;
}) {
  return (
    <div className="no-print mx-auto mt-6 max-w-4xl px-4 text-center text-sm text-slate-500 dark:text-slate-400">
      <p>
        Every question above is transcribed from the official ECoL {code} {paperName} May/June 2026
        paper. Toggle <strong>Show answers &amp; workings</strong> in the toolbar to reveal full
        solutions and step-by-step workings.
      </p>
      <Link
        href="/maths"
        className="mt-2 inline-block font-medium text-amber-600 hover:underline dark:text-amber-400"
      >
        ← Back to Mathematics papers
      </Link>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Interactive Answer Inputs & Working Blocks                        */
/* ------------------------------------------------------------------ */

export function AnswerLines({
  count = 1,
  marks,
}: {
  count?: number;
  marks?: number | string;
}) {
  return (
    <div className="my-2 space-y-2.5">
      {Array.from({ length: count }).map((_, idx) => {
        const isLast = idx === count - 1;
        return (
          <div key={idx} className="flex items-baseline gap-2">
            <input
              type="text"
              className="dotted-input"
              aria-label={`Answer line ${idx + 1}`}
            />
            {isLast && marks !== undefined && (
              <span className="shrink-0 text-[13px] font-normal">[{marks}]</span>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function InlineAnswer({
  prefix,
  suffix,
  marks,
  width = 'w-52',
  alignRight = true,
}: {
  prefix?: ReactNode;
  suffix?: ReactNode;
  marks?: number | string;
  width?: string;
  alignRight?: boolean;
}) {
  return (
    <div className={`my-2 flex items-baseline gap-2 ${alignRight ? 'justify-end' : ''}`}>
      {prefix && <span className="shrink-0 text-[13px]">{prefix}</span>}
      <input
        type="text"
        className={`${width} border-0 border-b border-dotted border-black bg-transparent px-1.5 py-0.5 text-[13px] text-blue-950 outline-none focus:bg-sky-50`}
        aria-label="Answer"
      />
      {suffix && <span className="shrink-0 text-[13px]">{suffix}</span>}
      {marks !== undefined && <span className="shrink-0 text-[13px]">[{marks}]</span>}
    </div>
  );
}

export function DualInlineAnswer({
  leftLabel,
  rightLabel,
  connector = 'or',
  marks,
}: {
  leftLabel: ReactNode;
  rightLabel: ReactNode;
  connector?: string;
  marks?: number | string;
}) {
  return (
    <div className="my-2 flex flex-wrap items-baseline justify-end gap-2 text-[13px]">
      <span>{leftLabel}</span>
      <input
        type="text"
        className="w-28 border-0 border-b border-dotted border-black bg-transparent px-1.5 py-0.5 text-[13px] text-blue-950 outline-none focus:bg-sky-50"
        aria-label="First answer"
      />
      <span>{connector}</span>
      <span>{rightLabel}</span>
      <input
        type="text"
        className="w-28 border-0 border-b border-dotted border-black bg-transparent px-1.5 py-0.5 text-[13px] text-blue-950 outline-none focus:bg-sky-50"
        aria-label="Second answer"
      />
      {marks !== undefined && <span className="shrink-0">[{marks}]</span>}
    </div>
  );
}

export function WorkingSpace({ height = 'h-16' }: { height?: string }) {
  return (
    <textarea
      placeholder="Working space..."
      aria-label="Working space"
      className={`${height} my-2 w-full resize-y rounded border border-dashed border-slate-200 bg-transparent p-2 font-mono text-[12px] text-blue-950 placeholder:text-slate-300 focus:border-sky-300 focus:bg-sky-50/40 focus:outline-none print:border-transparent print:placeholder:text-transparent`}
    />
  );
}

export function AnswerBox({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="answer-box">
      <div className="mb-1.5 flex items-center justify-between gap-3">
        <span className="ans-label">Answer &amp; workings</span>
        {title && <span className="text-[11px] font-bold text-emerald-700">{title}</span>}
      </div>
      <div className="space-y-1.5 text-[12.5px] leading-relaxed">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Math Typography Components                                        */
/* ------------------------------------------------------------------ */

export function Frac({
  num,
  den,
  className = '',
}: {
  num: ReactNode;
  den: ReactNode;
  className?: string;
}) {
  return (
    <span className={`mx-0.5 inline-flex flex-col items-center align-middle leading-none ${className}`}>
      <span className="border-b border-current px-1 pb-[2px] text-[0.88em]">{num}</span>
      <span className="px-1 pt-[2px] text-[0.88em]">{den}</span>
    </span>
  );
}

export function Mixed({
  whole,
  num,
  den,
}: {
  whole: ReactNode;
  num: ReactNode;
  den: ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-0.5 align-middle">
      <span>{whole}</span>
      <Frac num={num} den={den} />
    </span>
  );
}

export function Sqrt({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-baseline">
      <span className="mr-[1px] font-serif">√</span>
      <span className="border-t border-current px-0.5 leading-tight">{children}</span>
    </span>
  );
}

export function Vec({ top, bottom }: { top: ReactNode; bottom: ReactNode }) {
  return (
    <span className="mx-1 inline-flex items-center align-middle">
      <span className="text-[1.7em] font-light leading-none">(</span>
      <span className="inline-flex flex-col items-center px-1 text-[0.88em] leading-tight">
        <span>{top}</span>
        <span>{bottom}</span>
      </span>
      <span className="text-[1.7em] font-light leading-none">)</span>
    </span>
  );
}

export function RowVec({ a, b }: { a: ReactNode; b: ReactNode }) {
  return (
    <span className="mx-1 inline-flex items-center gap-3 rounded-sm px-1 align-middle">
      <span className="text-[1.3em] font-light leading-none">(</span>
      <span>{a}</span>
      <span>{b}</span>
      <span className="text-[1.3em] font-light leading-none">)</span>
    </span>
  );
}

export function Mat2({
  a,
  b,
  c,
  d,
}: {
  a: ReactNode;
  b: ReactNode;
  c: ReactNode;
  d: ReactNode;
}) {
  return (
    <span className="mx-1 inline-flex items-center align-middle">
      <span className="text-[2.1em] font-light leading-none">(</span>
      <span className="grid grid-cols-2 gap-x-2.5 gap-y-0.5 px-1 text-center text-[0.88em] leading-tight">
        <span>{a}</span>
        <span>{b}</span>
        <span>{c}</span>
        <span>{d}</span>
      </span>
      <span className="text-[2.1em] font-light leading-none">)</span>
    </span>
  );
}

export function AngleHat({ letters }: { letters: string }) {
  if (letters.length !== 3) return <span>∠{letters}</span>;
  return (
    <span className="inline-flex items-baseline">
      <span>{letters[0]}</span>
      <span className="relative inline-block">
        <span className="absolute -top-[0.45em] left-1/2 -translate-x-1/2 text-[0.75em] leading-none">
          ^
        </span>
        {letters[1]}
      </span>
      <span>{letters[2]}</span>
    </span>
  );
}
