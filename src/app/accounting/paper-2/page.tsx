'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Eye, EyeOff, Printer } from 'lucide-react';
import { ECOLCrestSVG, PageShell } from './shared';
import { QuestionOne } from './q1';
import { QuestionTwo } from './q2';
import { QuestionThree } from './q3';
import { QuestionFour } from './q4';
import { QuestionFive } from './q5';

export default function AccountingPaper2Page() {
  const [showAnswers, setShowAnswers] = useState(false);
  const [candidate, setCandidate] = useState({ name: '', centre: '', number: '' });

  return (
    <div className="min-h-screen bg-slate-100 pb-16 dark:bg-slate-950">
      {/* Toolbar */}
      <div className="no-print sticky top-16 z-40 border-b border-slate-700 bg-slate-900 text-white shadow-lg">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 text-sm sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/accounting"
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-slate-300 transition hover:bg-slate-800 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Papers</span>
            </Link>
            <span className="rounded bg-amber-500 px-2 py-0.5 text-xs font-bold text-slate-950">
              ECoL 0187/02
            </span>
            <span className="truncate font-medium text-slate-100">
              LGCSE Accounting Paper 2 — October/November 2025
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="hidden text-xs text-slate-300 md:inline">5 structured questions · 100 marks</span>
            <button
              type="button"
              onClick={() => setShowAnswers((v) => !v)}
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

      {/* ============================ PAGE 1 ============================ */}
      <PageShell
        footer={
          <div className="mt-auto flex items-center justify-between pt-6 font-sans text-[11px] text-black">
            <span>© ECoL 2025</span>
          </div>
        }
      >
        <div className="flex items-start gap-5">
          <ECOLCrestSVG size={86} />
          <div className="pt-1">
            <h1 className="font-sans text-[17px] font-extrabold uppercase leading-tight tracking-wide">
              Examinations Council of Lesotho
            </h1>
            <p className="mt-1 font-sans text-[14px]">Lesotho General Certificate of Secondary Education</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-[130px_1fr] items-center gap-y-3 text-[12px]">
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
            <div className="flex gap-1" aria-label="Centre number">
              {Array.from({ length: 6 }).map((_, i) => (
                <input
                  key={i}
                  maxLength={1}
                  aria-label={`Centre number digit ${i + 1}`}
                  value={candidate.centre[i] ?? ''}
                  onChange={(e) => {
                    const arr = candidate.centre.padEnd(6, ' ').slice(0, 6).split('');
                    arr[i] = e.target.value.slice(-1).toUpperCase();
                    setCandidate({ ...candidate, centre: arr.join('').replace(/\s+$/, '') });
                  }}
                  className="h-9 w-8 border border-black text-center font-mono text-[13px] text-blue-950 outline-none focus:bg-sky-50"
                />
              ))}
            </div>
            <div className="flex flex-col justify-center font-semibold uppercase leading-tight tracking-wide">
              <span>Candidate</span>
              <span>number</span>
            </div>
            <div className="flex gap-1" aria-label="Candidate number">
              {Array.from({ length: 8 }).map((_, i) => (
                <input
                  key={i}
                  maxLength={1}
                  aria-label={`Candidate number digit ${i + 1}`}
                  value={candidate.number[i] ?? ''}
                  onChange={(e) => {
                    const arr = candidate.number.padEnd(8, ' ').slice(0, 8).split('');
                    arr[i] = e.target.value.slice(-1).toUpperCase();
                    setCandidate({ ...candidate, number: arr.join('').replace(/\s+$/, '') });
                  }}
                  className="h-9 w-8 border border-black text-center font-mono text-[13px] text-blue-950 outline-none focus:bg-sky-50"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-start justify-between border-t border-black pt-3 font-sans">
          <div>
            <p className="text-[16px] font-bold tracking-wide">ACCOUNTING</p>
            <p className="mt-0.5 text-[14px]">Paper 2</p>
          </div>
          <div className="text-right text-[13px]">
            <p className="font-bold text-[15px]">0187/02</p>
            <p className="mt-0.5 font-semibold">October/November 2025</p>
            <p className="mt-2 font-bold">2 hours</p>
            <p className="mt-1 font-bold">Marks: 100</p>
          </div>
        </div>

        <p className="mt-4 text-[13px]">No additional Materials are required.</p>
        <p className="text-[13px]">Candidates answer on the Question Paper.</p>

        <div className="mt-5 border-t border-black pt-4">
          <h2 className="font-sans text-[13.5px] font-bold uppercase">Read these instructions first</h2>
          <div className="mt-3 space-y-0.5 text-[13px] leading-relaxed">
            <p>
              Write your name, centre number and candidate number in the relevant spaces provided at
              the top of this paper.
            </p>
            <p>Write in dark blue or black pen.</p>
            <p>You may use a soft HB pencil for any diagrams or graphs.</p>
            <p>Do not use staples, paper clips, glue or correction fluid.</p>
            <p>
              Answer <span className="font-bold">all</span> questions.
            </p>
            <p>You may use a calculator.</p>
            <p>Where layouts are to be completed, you may not need all the lines for your answer.</p>
            <p>The businesses mentioned in this Question Paper are fictitious.</p>
            <p>
              The number of marks is given in brackets [ ] at the end of each question or part
              question.
            </p>
            <p>
              DO <span className="font-bold">NOT</span> WRITE IN ANY BARCODES.
            </p>
          </div>
        </div>

        <div className="mt-8 flex justify-end">
          <table className="w-[280px] border-collapse border border-black text-center font-sans text-[12px]">
            <thead>
              <tr>
                <th colSpan={2} className="border border-black bg-gray-50 py-1.5 font-bold">
                  For Examiner’s Use
                </th>
              </tr>
            </thead>
            <tbody>
              {['1', '2', '3', '4', '5'].map((q) => (
                <tr key={q}>
                  <td className="w-1/3 border border-black py-2 font-bold">{q}</td>
                  <td className="border border-black py-2" />
                </tr>
              ))}
              <tr>
                <td className="border border-black py-2 font-bold">TOTAL</td>
                <td className="border border-black py-2" />
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-10 border-t border-black pt-4">
          <p className="text-center text-[12.5px]">
            This document consists of <strong>16</strong> printed pages.
          </p>
          <div className="mt-3 flex items-center justify-center gap-2">
            <ECOLCrestSVG size={34} />
            <span className="text-[12px]">Examinations Council of Lesotho</span>
          </div>
        </div>
      </PageShell>

      <QuestionOne showAnswers={showAnswers} />
      <QuestionTwo showAnswers={showAnswers} />
      <QuestionThree showAnswers={showAnswers} />
      <QuestionFour showAnswers={showAnswers} />
      <QuestionFive showAnswers={showAnswers} />

      <div className="no-print mx-auto mt-6 max-w-4xl px-4 text-center text-sm text-slate-500 dark:text-slate-400">
        <p>
          Every question above is transcribed from the official ECoL 0187/02 October/November 2025
          paper. Toggle <strong>Show answers &amp; workings</strong> in the toolbar to reveal the full
          mark scheme with calculations.
        </p>
        <Link
          href="/accounting"
          className="mt-2 inline-block font-medium text-amber-600 hover:underline dark:text-amber-400"
        >
          ← Back to Accounting papers
        </Link>
      </div>
    </div>
  );
}
