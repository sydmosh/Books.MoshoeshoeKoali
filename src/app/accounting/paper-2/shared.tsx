'use client';

import type { ReactNode } from 'react';

/* ------------------------------------------------------------------ */
/*  Shared exam-paper building blocks — ECoL 0187/02                  */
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

export function ExamFooter({ turnOver = false }: { turnOver?: boolean }) {
  return (
    <div className="mt-auto flex items-end justify-between pt-4 font-sans text-[11px] text-black">
      <span>© ECoL 2025</span>
      <span className="font-mono tracking-wide">0187/02/O/N/25</span>
      <span className="flex min-w-[96px] items-center justify-end gap-2 font-bold">
        {turnOver && <span className="font-sans font-bold">[Turn over</span>}
        <span className="grid h-8 w-8 shrink-0 grid-cols-4 grid-rows-4 gap-[1px] border border-black p-[1px]" aria-hidden="true">
          {Array.from({ length: 16 }).map((_, i) => (
            <span
              key={i}
              className={
                [0, 1, 2, 4, 5, 7, 8, 10, 11, 12, 13, 15].includes(i) ? 'bg-black' : 'bg-white'
              }
            />
          ))}
        </span>
      </span>
    </div>
  );
}

export function PageShell({ children, footer }: { children: ReactNode; footer?: ReactNode }) {
  return (
    <section className="exam-page">
      <div className="flex flex-1 flex-col">{children}</div>
      {footer ?? <ExamFooter />}
    </section>
  );
}

export function PageNumber({ n }: { n: number }) {
  return <div className="mb-4 text-center font-sans text-[13px]">{n}</div>;
}

export function AnswerLines({ count }: { count: number }) {
  return (
    <div className="my-2 space-y-2.5">
      {Array.from({ length: count }).map((_, idx) => (
        <input
          key={idx}
          type="text"
          className="dotted-input"
          aria-label={`Answer line ${idx + 1}`}
        />
      ))}
    </div>
  );
}

export function DottedBlank({ label }: { label?: string }) {
  return (
    <div className="my-2 flex items-center gap-2">
      {label && <span className="w-4 shrink-0 text-[13px] font-semibold">{label}</span>}
      <input type="text" className="dotted-input" aria-label={label ? `Answer ${label}` : 'Answer'} />
    </div>
  );
}

export function NumberedLines({
  number,
  lines = 2,
}: {
  number: number | string;
  lines?: number;
}) {
  return (
    <div className="flex items-start gap-2">
      <span className="w-4 shrink-0 text-[13px] leading-[1.9]">{number}.</span>
      <div className="flex-1 space-y-2.5">
        {Array.from({ length: lines }).map((_, idx) => (
          <input
            key={idx}
            type="text"
            className="dotted-input"
            aria-label={`Answer ${number}.${idx + 1}`}
          />
        ))}
      </div>
    </div>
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

export function ATable({
  headers,
  rows,
  widths,
  wrapCols = [],
}: {
  headers: string[];
  rows: (string | number | ReactNode)[][];
  widths?: string[];
  wrapCols?: number[];
}) {
  return (
    <div className="overflow-x-auto">
      <table>
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i} style={widths ? { width: widths[i] } : undefined} className={i > 0 ? 'text-right' : ''}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr
              key={ri}
              className={
                String(row[0]).toLowerCase().startsWith('total') ||
                String(row[0]).toLowerCase().startsWith('profit for') ||
                String(row[0]).toLowerCase().startsWith('balance at')
                  ? 'ans-total'
                  : undefined
              }
            >
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  className={
                    wrapCols.includes(ci)
                      ? 'break-words text-left align-top'
                      : ci > 0
                        ? 'whitespace-nowrap text-right font-mono'
                        : ''
                  }
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export interface LedgerLine {
  date?: string;
  details?: string;
  amount?: string;
}

export function Ledger({
  title,
  dr,
  cr,
  drTotal,
  crTotal,
  broughtDown,
  columnsNote,
}: {
  title: string;
  dr: LedgerLine[];
  cr: LedgerLine[];
  drTotal?: string;
  crTotal?: string;
  broughtDown?: { dr?: LedgerLine; cr?: LedgerLine }[];
  columnsNote?: string;
}) {
  const max = Math.max(dr.length, cr.length);
  return (
    <div className="space-y-1">
      <div className="text-center font-bold">{title}</div>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Details</th>
              <th className="text-right">M</th>
              <th className="border-l-2 border-emerald-400">Date</th>
              <th>Details</th>
              <th className="text-right">M</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: max }).map((_, i) => (
              <tr key={i}>
                <td className="whitespace-nowrap">{dr[i]?.date ?? ''}</td>
                <td>{dr[i]?.details ?? ''}</td>
                <td className="whitespace-nowrap text-right font-mono">{dr[i]?.amount ?? ''}</td>
                <td className="whitespace-nowrap border-l-2 border-emerald-400">{cr[i]?.date ?? ''}</td>
                <td>{cr[i]?.details ?? ''}</td>
                <td className="whitespace-nowrap text-right font-mono">{cr[i]?.amount ?? ''}</td>
              </tr>
            ))}
            {(drTotal || crTotal) && (
              <tr className="ans-total">
                <td colSpan={2}>Total</td>
                <td className="whitespace-nowrap text-right font-mono">{drTotal ?? ''}</td>
                <td className="border-l-2 border-emerald-400" colSpan={2}>
                  Total
                </td>
                <td className="whitespace-nowrap text-right font-mono">{crTotal ?? ''}</td>
              </tr>
            )}
            {broughtDown?.map((line, i) => (
              <tr key={`bd-${i}`}>
                <td className="whitespace-nowrap">{line.dr?.date ?? ''}</td>
                <td>{line.dr?.details ?? ''}</td>
                <td className="whitespace-nowrap text-right font-mono">{line.dr?.amount ?? ''}</td>
                <td className="whitespace-nowrap border-l-2 border-emerald-400">{line.cr?.date ?? ''}</td>
                <td>{line.cr?.details ?? ''}</td>
                <td className="whitespace-nowrap text-right font-mono">{line.cr?.amount ?? ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {columnsNote && <p className="text-[10px] italic text-emerald-700">{columnsNote}</p>}
    </div>
  );
}
