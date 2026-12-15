'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowLeft, Eye, EyeOff, Printer, RotateCcw } from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Types                                                             */
/* ------------------------------------------------------------------ */

type MCQLetter = 'A' | 'B' | 'C' | 'D';

interface MCQOption {
  letter: MCQLetter;
  text?: string;
  cols?: [string, string];
}

interface MCQ {
  id: string;
  label: string;
  prompt: string;
  subPrompt?: string;
  tableHeaders?: [string, string];
  options: MCQOption[];
  answer: MCQLetter;
  working: string;
}

interface LedgerLine {
  date?: string;
  details?: string;
  amount?: string;
}

interface RunRow {
  date?: string;
  details: string;
  dr?: string;
  cr?: string;
  balance: string;
  bold?: boolean;
}

/* ------------------------------------------------------------------ */
/*  ECoL crest                                                        */
/* ------------------------------------------------------------------ */

function ECOLCrestSVG({ size = 74 }: { size?: number }) {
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

/* ------------------------------------------------------------------ */
/*  Small building blocks                                             */
/* ------------------------------------------------------------------ */

function ExamFooter({ turnOver = false }: { turnOver?: boolean }) {
  return (
    <div className="mt-auto flex items-end justify-between pt-4 font-sans text-[11px] text-black">
      <span>© ECoL 2025</span>
      <span className="font-mono tracking-wide">0187/01/O/N/25</span>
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

function PageShell({ children, footer }: { children: ReactNode; footer?: ReactNode }) {
  return (
    <section className="exam-page">
      <div className="flex flex-1 flex-col">{children}</div>
      {footer ?? <ExamFooter />}
    </section>
  );
}

function PageNumber({ n }: { n: number }) {
  return <div className="mb-4 text-center font-sans text-[13px]">{n}</div>;
}

function AnswerLines({ count }: { count: number }) {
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

function DottedBlank({ label }: { label?: string }) {
  return (
    <div className="my-2 flex items-center gap-2">
      {label && <span className="w-4 shrink-0 text-[13px] font-semibold">{label}</span>}
      <input type="text" className="dotted-input" aria-label={label ? `Answer ${label}` : 'Answer'} />
    </div>
  );
}

function AnswerBox({ title, children }: { title?: string; children: ReactNode }) {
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

function ATable({
  headers,
  rows,
  widths,
}: {
  headers: string[];
  rows: (string | number | ReactNode)[][];
  widths?: string[];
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
            <tr key={ri} className={String(row[0]).toLowerCase().startsWith('total') || String(row[0]).toLowerCase().startsWith('capital at') ? 'ans-total' : undefined}>
              {row.map((cell, ci) => (
                <td key={ci} className={ci > 0 ? 'whitespace-nowrap text-right font-mono' : ''}>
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

function Ledger({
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

function RunningBalance({ title, rows }: { title: string; rows: RunRow[] }) {
  return (
    <div className="space-y-1">
      <div className="text-center font-bold">{title}</div>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Details</th>
              <th className="text-right">Debit (M)</th>
              <th className="text-right">Credit (M)</th>
              <th className="text-right">Balance (M)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className={r.bold ? 'ans-total' : undefined}>
                <td className="whitespace-nowrap">{r.date ?? ''}</td>
                <td>{r.details}</td>
                <td className="whitespace-nowrap text-right font-mono">{r.dr ?? ''}</td>
                <td className="whitespace-nowrap text-right font-mono">{r.cr ?? ''}</td>
                <td className="whitespace-nowrap text-right font-mono font-semibold">{r.balance}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Multiple-choice block                                             */
/* ------------------------------------------------------------------ */

function optionText(opt: MCQOption) {
  return opt.cols ? `${opt.cols[0]} / ${opt.cols[1]}` : opt.text ?? '';
}

function MCQBlock({
  q,
  selected,
  onSelect,
  showAnswer,
}: {
  q: MCQ;
  selected?: string;
  onSelect: (id: string, letter: MCQLetter) => void;
  showAnswer: boolean;
}) {
  const answered = q.options.find((o) => o.letter === q.answer);
  return (
    <div className="mb-6 text-[13.5px] leading-snug">
      <div className="flex items-start gap-3">
        <span className="min-w-[34px] font-bold">{q.label}</span>
        <div className="flex-1">
          <p className="whitespace-pre-line">{q.prompt}</p>
          {q.subPrompt && <p className="mt-1.5">{q.subPrompt}</p>}

          {q.tableHeaders ? (
            <div className="mt-2.5">
              <div className="grid grid-cols-[36px_1fr_1fr_34px] items-end border-y border-black py-1 text-[12.5px]">
                <div />
                <div className="px-2 text-center font-semibold">{q.tableHeaders[0]}</div>
                <div className="px-2 text-center font-semibold">{q.tableHeaders[1]}</div>
                <div />
              </div>
              <div className="space-y-0">
                {q.options.map((opt) => {
                  const isChecked = selected === opt.letter;
                  const isAnswer = showAnswer && opt.letter === q.answer;
                  return (
                    <div
                      key={opt.letter}
                      onClick={() => onSelect(q.id, opt.letter)}
                      className={`grid cursor-pointer grid-cols-[36px_1fr_1fr_34px] items-center border-b border-gray-300 py-1 transition-colors hover:bg-amber-50 ${
                        isAnswer ? 'bg-emerald-50' : ''
                      }`}
                    >
                      <span className="font-bold">{opt.letter}</span>
                      <span className="border-l border-gray-300 px-2 text-center">
                        {opt.cols?.[0]}
                      </span>
                      <span className="border-l border-gray-300 px-2 text-center">
                        {opt.cols?.[1]}
                      </span>
                      <span className="flex justify-end pr-1">
                        <span
                          className={`inline-flex h-[20px] w-[20px] items-center justify-center border text-[14px] font-bold ${
                            isAnswer ? 'border-emerald-600 text-emerald-600' : 'border-black'
                          }`}
                        >
                          {isChecked ? '✓' : ''}
                        </span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="mt-2 max-w-[470px] space-y-1.5">
              {q.options.map((opt) => {
                const isChecked = selected === opt.letter;
                const isAnswer = showAnswer && opt.letter === q.answer;
                return (
                  <div
                    key={opt.letter}
                    onClick={() => onSelect(q.id, opt.letter)}
                    className={`grid cursor-pointer grid-cols-[36px_1fr_30px] items-center rounded px-1 py-0.5 transition-colors hover:bg-amber-50 ${
                      isAnswer ? 'bg-emerald-50' : ''
                    }`}
                  >
                    <span className="font-bold">{opt.letter}</span>
                    <span>{opt.text}</span>
                    <span
                      className={`inline-flex h-[20px] w-[20px] items-center justify-center border text-[14px] font-bold ${
                        isAnswer ? 'border-emerald-600 text-emerald-600' : 'border-black'
                      }`}
                    >
                      {isChecked ? '✓' : ''}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-1 text-right text-[13px]">[1]</div>

          {showAnswer && (
            <AnswerBox>
              <p>
                <strong className="text-emerald-800">Answer: {q.answer}</strong>
                {answered ? ` — ${optionText(answered)}` : ''}
              </p>
              <p>{q.working}</p>
            </AnswerBox>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  MCQ question bank (transcribed from the paper)                    */
/* ------------------------------------------------------------------ */

const MCQ_PAGE_2: MCQ[] = [
  {
    id: '1a',
    label: '1 (a)',
    prompt: 'A business bought goods for cash from a supplier.',
    subPrompt: 'How would the transaction be recorded in the books of the supplier?',
    tableHeaders: ['Account debited', 'Account credited'],
    options: [
      { letter: 'A', cols: ['Cash', 'Trade receivable'] },
      { letter: 'B', cols: ['Cash', 'Sales'] },
      { letter: 'C', cols: ['Trade receivable', 'Cash'] },
      { letter: 'D', cols: ['Sales', 'Cash'] },
    ],
    answer: 'B',
    working:
      'In the supplier’s books cash is received (debit Cash) and goods are supplied (credit Sales). The customer becomes a trade receivable only if the sale is on credit.',
  },
  {
    id: '1b',
    label: '(b)',
    prompt:
      'Lineo’s basic salary was M2000. She worked for M900 overtime and paid 10% pay as you earn (PAYE).',
    subPrompt: 'What was the amount of tax payable to tax authorities?',
    options: [
      { letter: 'A', text: 'M90' },
      { letter: 'B', text: 'M110' },
      { letter: 'C', text: 'M200' },
      { letter: 'D', text: 'M290' },
    ],
    answer: 'D',
    working: 'Gross pay = M2 000 + M900 = M2 900.  PAYE = 10% × 2 900 = M290.',
  },
  {
    id: '1c',
    label: '(c)',
    prompt:
      'Thabo provided the following for his equity; Opening capital M10 000, Drawings M2 000 and Closing capital M18 000.',
    subPrompt: 'How much would be profit for the year?',
    options: [
      { letter: 'A', text: 'M6 000' },
      { letter: 'B', text: 'M10 000' },
      { letter: 'C', text: 'M12 000' },
      { letter: 'D', text: 'M20 000' },
    ],
    answer: 'B',
    working:
      'Profit = Closing capital + Drawings − Opening capital = 18 000 + 2 000 − 10 000 = M10 000.',
  },
  {
    id: '1d',
    label: '(d)',
    prompt: 'Which document is used when goods are sold on credit?',
    options: [
      { letter: 'A', text: 'Credit note' },
      { letter: 'B', text: 'Debit note' },
      { letter: 'C', text: 'Invoice' },
      { letter: 'D', text: 'Order' },
    ],
    answer: 'C',
    working:
      'The seller issues an invoice for goods sold on credit. A credit note is for returns, a debit note is sent to a supplier for returns outwards, and an order is a request to buy.',
  },
  {
    id: '1e',
    label: '(e)',
    prompt: 'Which would be a capital receipt?',
    options: [
      { letter: 'A', text: 'Discount paid in cash' },
      { letter: 'B', text: 'Discount received in cash' },
      { letter: 'C', text: 'Sale of old equipment' },
      { letter: 'D', text: 'Sale of goods on credit' },
    ],
    answer: 'C',
    working:
      'Selling an old non-current asset (equipment) brings in money from disposing of capital, so it is a capital receipt. Sales of goods and discounts are revenue items.',
  },
  {
    id: '1f',
    label: '(f)',
    prompt: 'Which statement is correct about companies?',
    options: [
      { letter: 'A', text: 'they have limited liabilities' },
      { letter: 'B', text: 'they have unlimited liabilities' },
      { letter: 'C', text: 'they lack continuity' },
      { letter: 'D', text: 'they do not share profits and losses' },
    ],
    answer: 'A',
    working:
      'A company is a separate legal entity, so shareholders have limited liability — they can only lose the amount unpaid on their shares. Companies also enjoy continuity and share profits through dividends.',
  },
  {
    id: '1g',
    label: '(g)',
    prompt: 'Payment of motor van repairs had been recorded into the motor vehicle account.',
    subPrompt: 'What error had been committed?',
    options: [
      { letter: 'A', text: 'Error of commission' },
      { letter: 'B', text: 'Error of omission' },
      { letter: 'C', text: 'Error of original entry' },
      { letter: 'D', text: 'Error of principle' },
    ],
    answer: 'D',
    working:
      'Repairs are revenue expenditure but were treated as capital expenditure (motor vehicle). Recording an expense as an asset is an error of principle.',
  },
  {
    id: '1h',
    label: '(h)',
    prompt:
      '‘BMS Traders’ is a Value added tax (VAT) registered entity.\nGoods were bought for cash M2300 with 14% VAT included.',
    subPrompt: 'How much would be output tax?',
    options: [
      { letter: 'A', text: 'M282' },
      { letter: 'B', text: 'M322' },
      { letter: 'C', text: 'M2582' },
      { letter: 'D', text: 'M2622' },
    ],
    answer: 'A',
    working:
      'VAT included = 2 300 × 14/114 = M282.46 ≈ M282. (Strictly, VAT on a purchase is input tax; the paper labels it output tax.) Option B (M322) wrongly adds 14% on top of M2 300.',
  },
  {
    id: '1i',
    label: '(i)',
    prompt: 'Which item is recorded in the purchases ledger control account?',
    options: [
      { letter: 'A', text: 'cash purchases' },
      { letter: 'B', text: 'cash sales' },
      { letter: 'C', text: 'discount allowed' },
      { letter: 'D', text: 'discount received' },
    ],
    answer: 'D',
    working:
      'The purchases ledger control account covers credit suppliers only, so it records discount received from them. Cash purchases go in the cash book; cash sales and discount allowed belong to the sales side.',
  },
  {
    id: '1j',
    label: '(j)',
    prompt: 'Which is correct about profit from sale of goods?',
    options: [
      { letter: 'A', text: 'capital expenditure' },
      { letter: 'B', text: 'capital receipt' },
      { letter: 'C', text: 'revenue expenditure' },
      { letter: 'D', text: 'revenue receipt' },
    ],
    answer: 'D',
    working:
      'Profit from selling goods arises from normal trading activity, so the money received is a revenue receipt.',
  },
  {
    id: '1k',
    label: '(k)',
    prompt: 'What is true about cash discounts received?',
    tableHeaders: ['They are recorded in the cash book', 'They increase the profit for the year'],
    options: [
      { letter: 'A', cols: ['✓', '✓'] },
      { letter: 'B', cols: ['✓', 'x'] },
      { letter: 'C', cols: ['x', '✓'] },
      { letter: 'D', cols: ['x', 'x'] },
    ],
    answer: 'A',
    working:
      'Cash discounts are recorded in the cash book (the payment is reduced). Discount received is other income, so it increases profit for the year.',
  },
  {
    id: '1l',
    label: '(l)',
    prompt:
      'Pepe bought a machine for M16 000 by cheque three years ago. On the 31 October 2025 it was sold for M8 500, on the same date it has accumulated depreciation of M9 500.',
    subPrompt: 'What was the profit or loss on disposal?',
    options: [
      { letter: 'A', text: 'M2000 Profit' },
      { letter: 'B', text: 'M2000 Loss' },
      { letter: 'C', text: 'M6500 Profit' },
      { letter: 'D', text: 'M6500 Loss' },
    ],
    answer: 'A',
    working:
      'Net book value = 16 000 − 9 500 = M6 500. Profit on disposal = 8 500 − 6 500 = M2 000 profit.',
  },
  {
    id: '1m',
    label: '(m)',
    prompt: 'Which business is not a trading business?',
    options: [
      { letter: 'A', text: 'Garage selling fuel' },
      { letter: 'B', text: 'Power tools suppliers' },
      { letter: 'C', text: 'Motor insurance broker' },
      { letter: 'D', text: 'Supplier of vehicle parts' },
    ],
    answer: 'C',
    working:
      'A motor insurance broker does not buy and resell goods — it provides a service. The others buy and sell tangible goods.',
  },
  {
    id: '1n',
    label: '(n)',
    prompt:
      'Lesiba is in a partnership business. The following information relates to his business on 31 October 2025:\n\nCurrent account balance on 1 November 2024, M3500 (debit).\nInterest received from his loan to the partnership, M780.\nSalary received, M4500.\nLoss suffered, M3600.\nInterest on capital, M1400',
    subPrompt: 'What will be the closing balance of Lesiba’s current account?',
    options: [
      { letter: 'A', text: 'M420 debit' },
      { letter: 'B', text: 'M200 credit' },
      { letter: 'C', text: 'M6000 debit' },
      { letter: 'D', text: 'M6780 credit' },
    ],
    answer: 'A',
    working:
      'Debit side: opening balance 3 500 + share of loss 3 600 = 7 100. Credit side: interest on loan 780 + salary 4 500 + interest on capital 1 400 = 6 680. Closing balance = 7 100 − 6 680 = M420 debit.',
  },
  {
    id: '1o',
    label: '(o)',
    prompt:
      'The business should not change the methods and policies applied when preparing financial records from year to year.',
    subPrompt: 'Which International Accounting Standards’ characteristic has the business applied?',
    options: [
      { letter: 'A', text: 'Reliability' },
      { letter: 'B', text: 'Comparability' },
      { letter: 'C', text: 'Relevance' },
      { letter: 'D', text: 'Understandability' },
    ],
    answer: 'B',
    working:
      'Using the same methods and policies each year makes the statements comparable from one period to the next — the comparability characteristic.',
  },
];

const MCQ_PAGE_3 = MCQ_PAGE_2.slice(4, 9);
const MCQ_PAGE_4 = MCQ_PAGE_2.slice(9, 13);
const MCQ_PAGE_5 = MCQ_PAGE_2.slice(13, 15);

/* ------------------------------------------------------------------ */
/*  Page                                                              */
/* ------------------------------------------------------------------ */

export default function AccountingPaper1Page() {
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, string>>({});
  const [showAnswers, setShowAnswers] = useState(false);
  const [candidate, setCandidate] = useState({ name: '', centre: '', number: '' });

  const handleSelectMCQ = (id: string, letter: MCQLetter) => {
    setMcqAnswers((prev) => ({ ...prev, [id]: prev[id] === letter ? '' : letter }));
  };

  const answeredCount = Object.values(mcqAnswers).filter(Boolean).length;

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
              ECoL 0187/01
            </span>
            <span className="truncate font-medium text-slate-100">
              LGCSE Accounting Paper 1 — October/November 2025
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="hidden text-xs text-slate-300 md:inline">
              MCQs: {answeredCount} / 15
            </span>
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
              onClick={() => setMcqAnswers({})}
              className="inline-flex items-center gap-1.5 rounded bg-slate-700 px-3 py-1.5 text-xs font-medium transition hover:bg-slate-600"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset ticks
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
            <p className="mt-0.5 text-[14px]">Paper 1</p>
          </div>
          <div className="text-right text-[13px]">
            <p className="font-bold text-[15px]">0187/01</p>
            <p className="mt-0.5 font-semibold">October/November 2025</p>
            <p className="mt-2 font-bold">1 hour 15 minutes</p>
            <p className="mt-1 font-bold">Marks: 50</p>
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
            <p className="pt-2 uppercase">DO NOT WRITE IN ANY BARCODES.</p>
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
              {['1', '2', '3', '4'].map((q) => (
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
            This document consists of <strong>11</strong> printed pages and <strong>1</strong> blank
            page.
          </p>
          <div className="mt-3 flex items-center justify-center gap-2">
            <ECOLCrestSVG size={34} />
            <span className="text-[12px]">Examinations Council of Lesotho</span>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 2 ============================ */}
      <PageShell footer={<ExamFooter />}>
        <PageNumber n={2} />
        <div className="mb-5 text-[13.5px] leading-snug">
          <p>There are 15 parts to question 1.</p>
          <p className="mt-1">
            For <strong>each</strong> of the parts <strong>(a)</strong> to <strong>(o)</strong> below
            there are four possible answers, <strong>A</strong>, <strong>B</strong>,{' '}
            <strong>C</strong> and <strong>D</strong>. Choose the one you consider correct and place
            a tick (✓) in the box to indicate the correct answer.
          </p>
        </div>

        {MCQ_PAGE_2.slice(0, 4).map((q) => (
          <MCQBlock
            key={q.id}
            q={q}
            selected={mcqAnswers[q.id]}
            onSelect={handleSelectMCQ}
            showAnswer={showAnswers}
          />
        ))}
      </PageShell>

      {/* ============================ PAGE 3 ============================ */}
      <PageShell footer={<ExamFooter turnOver />}>
        <PageNumber n={3} />
        {MCQ_PAGE_3.map((q) => (
          <MCQBlock
            key={q.id}
            q={q}
            selected={mcqAnswers[q.id]}
            onSelect={handleSelectMCQ}
            showAnswer={showAnswers}
          />
        ))}
      </PageShell>

      {/* ============================ PAGE 4 ============================ */}
      <PageShell footer={<ExamFooter />}>
        <PageNumber n={4} />
        {MCQ_PAGE_4.map((q) => (
          <MCQBlock
            key={q.id}
            q={q}
            selected={mcqAnswers[q.id]}
            onSelect={handleSelectMCQ}
            showAnswer={showAnswers}
          />
        ))}
      </PageShell>

      {/* ============================ PAGE 5 ============================ */}
      <PageShell footer={<ExamFooter turnOver />}>
        <PageNumber n={5} />
        {MCQ_PAGE_5.map((q) => (
          <MCQBlock
            key={q.id}
            q={q}
            selected={mcqAnswers[q.id]}
            onSelect={handleSelectMCQ}
            showAnswer={showAnswers}
          />
        ))}
        <div className="mt-6 text-right text-[13.5px] font-bold">[Total: 15]</div>

        {showAnswers && (
          <AnswerBox title="Question 1 answer key">
            <p className="font-mono text-[12px] leading-relaxed">
              1(a) B · 1(b) D · 1(c) B · 1(d) C · 1(e) C
              <br />
              1(f) A · 1(g) D · 1(h) A · 1(i) D · 1(j) D
              <br />
              1(k) A · 1(l) A · 1(m) C · 1(n) A · 1(o) B
            </p>
          </AnswerBox>
        )}
      </PageShell>

      {/* ============================ PAGE 6 ============================ */}
      <PageShell footer={<ExamFooter />}>
        <PageNumber n={6} />
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">2</span>
          <div className="flex-1">
            <p>Serutha maintains control accounts in her business records.</p>

            <div className="mt-3">
              <p>
                <span className="mr-2 font-bold">(a)</span>State <strong>two</strong> benefits of
                keeping control accounts to Serutha.
              </p>
              <div className="mt-2 pl-6">
                <DottedBlank label="1." />
                <DottedBlank label="2." />
              </div>
              <div className="mt-1 text-right">[2]</div>
              {showAnswers && (
                <AnswerBox title="2 (a) — any two">
                  <ul className="list-disc space-y-0.5 pl-4">
                    <li>Acts as a check on the accuracy of the ledger postings and helps locate errors quickly.</li>
                    <li>Gives a summary of the total trade receivables and total trade payables at any time.</li>
                    <li>Helps detect fraud or errors, since the control account balance is compared with the list of ledger balances.</li>
                    <li>Saves time when preparing the trial balance and financial statements.</li>
                  </ul>
                </AnswerBox>
              )}
            </div>

            <div className="mt-4">
              <p>
                <span className="mr-2 font-bold">(b)</span>List any <strong>three</strong> books of
                prime entry which Serutha would use as source information for purchases ledger
                control account entries.
              </p>
              <div className="mt-2 pl-6">
                <DottedBlank label="1." />
                <DottedBlank label="2." />
                <DottedBlank label="3." />
              </div>
              <div className="mt-1 text-right">[3]</div>
              {showAnswers && (
                <AnswerBox title="2 (b) — any three">
                  <ul className="list-disc space-y-0.5 pl-4">
                    <li>Purchases journal (purchases day book)</li>
                    <li>Purchases returns journal (returns outwards day book)</li>
                    <li>Cash book</li>
                    <li>General journal</li>
                  </ul>
                </AnswerBox>
              )}
            </div>

            <p className="mt-4 mb-2">
              The information below relates to Serutha’s control account for October 2025.
            </p>

            <table className="mx-auto w-full max-w-[470px] text-[13px]">
              <tbody>
                <tr>
                  <td className="py-0.5" />
                  <td className="py-0.5 text-right font-bold">M</td>
                </tr>
                <tr>
                  <td className="py-0.5">Sales ledger balances, 1 October 2025 – Debit</td>
                  <td className="py-0.5 text-right font-mono">25 500</td>
                </tr>
                <tr>
                  <td className="py-0.5 pl-10">- Credit</td>
                  <td className="py-0.5 text-right font-mono">150</td>
                </tr>
                <tr>
                  <td className="py-1 pt-2 font-medium" colSpan={2}>
                    During the month of October 2025:
                  </td>
                </tr>
                {[
                  ['Receipts from all customers', '124 600'],
                  ['Returns inwards', '2 800'],
                  ['Discount allowed to credit customers', '6 300'],
                  ['Cash sales', '45 800'],
                  ['Bad debt written off', '1 700'],
                  ['Interest charged on customers outstanding balances', '160'],
                  ['Sales on credit', '105 400'],
                  ['Dishonoured cheques', '2 500'],
                  ['Sales ledger credit balances, 1 November 2025', '90'],
                  ['Sales ledger debit balances, 1 November 2025', '?'],
                ].map(([label, value]) => (
                  <tr key={label}>
                    <td className="py-0.5 pr-3">{label}</td>
                    <td className="py-0.5 text-right font-mono">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 7 ============================ */}
      <PageShell footer={<ExamFooter turnOver />}>
        <PageNumber n={7} />
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">(c)</span>
          <div className="flex-1">
            <p>
              Prepare Serutha’s sales ledger control account for October 2025, balance the account,
              and bring down the balances for the following month.
            </p>

            <div className="mt-3">
              <AnswerLines count={10} />
            </div>
            <div className="text-right">[10]</div>
            <div className="mt-4 text-right font-bold">[Total: 15]</div>

            {showAnswers && (
              <AnswerBox title="2 (c)">
                <p className="text-[11.5px]">
                  Receipts from <em>all</em> customers (M124 600) include cash sales of M45 800, so
                  receipts from <em>credit</em> customers = 124 600 − 45 800 = <strong>M78 800</strong>.
                  Cash sales are not entered in the sales ledger control account.
                </p>
                <Ledger
                  title="Serutha — Sales Ledger Control Account"
                  dr={[
                    { date: '1 Oct', details: 'Balance b/d (debit balances)', amount: '25 500' },
                    { details: 'Sales (credit sales)', amount: '105 400' },
                    { details: 'Interest charged on outstanding balances', amount: '160' },
                    { details: 'Dishonoured cheques', amount: '2 500' },
                    { date: '31 Oct', details: 'Balance c/d (credit balances)', amount: '90' },
                  ]}
                  cr={[
                    { date: '1 Oct', details: 'Balance b/d (credit balances)', amount: '150' },
                    { details: 'Receipts from credit customers (124 600 − 45 800)', amount: '78 800' },
                    { details: 'Returns inwards', amount: '2 800' },
                    { details: 'Discount allowed', amount: '6 300' },
                    { details: 'Bad debts written off', amount: '1 700' },
                    { date: '31 Oct', details: 'Balance c/d (debit balances)', amount: '43 900' },
                  ]}
                  drTotal="133 650"
                  crTotal="133 650"
                  broughtDown={[
                    { dr: { date: '1 Nov', details: 'Balance b/d', amount: '43 900' } },
                    { cr: { date: '1 Nov', details: 'Balance b/d', amount: '90' } },
                  ]}
                />
              </AnswerBox>
            )}
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 8 ============================ */}
      <PageShell footer={<ExamFooter />}>
        <PageNumber n={8} />
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">3</span>
          <div className="flex-1">
            <p>
              Mabalane Dealers is a sole trader who does not keep a full set of accounting records.
              The business intends to prepare ledger accounts using the running balance format.
            </p>

            <div className="mt-3">
              <p>
                <span className="mr-2 font-bold">(a)</span>State <strong>three</strong> benefits of
                the running balance format to Mabalane Dealers.
              </p>
              <div className="mt-2 pl-6">
                <DottedBlank label="1." />
                <DottedBlank label="2." />
                <DottedBlank label="3." />
              </div>
              <div className="mt-1 text-right">[3]</div>
              {showAnswers && (
                <AnswerBox title="3 (a) — any three">
                  <ul className="list-disc space-y-0.5 pl-4">
                    <li>The balance is shown after every transaction, so the account does not need to be balanced off at the end of the period.</li>
                    <li>A running balance makes it easy to see how much cash is available (or owed) at any date.</li>
                    <li>Errors are easier to detect because the balance is updated and checked continuously.</li>
                    <li>It saves time when preparing the trial balance and financial statements.</li>
                  </ul>
                </AnswerBox>
              )}
            </div>

            <p className="mt-4 mb-2">
              The following is a summary of Mabalane Dealers bank account for the year ending 30
              September 2025.
            </p>

            <table className="w-full border-y border-black text-[12.5px]">
              <thead>
                <tr className="border-b border-black">
                  <th className="py-1 text-left" />
                  <th className="py-1 pr-3 text-right font-bold">M</th>
                  <th className="border-l border-black py-1 pl-3 text-left" />
                  <th className="py-1 pr-3 text-right font-bold">M</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Balance 1 October 2024', '4 500', 'Rent', '2 800'],
                  ['Receipts from credit customers', '18 300', 'Payments to credit suppliers', '14 200'],
                  ['Commission', '3 400', 'Drawings', '2 450'],
                  ['', '', 'Stationery', '3 750'],
                  ['', '', 'General expenses', '800'],
                ].map(([l1, v1, l2, v2], i) => (
                  <tr key={i}>
                    <td className="py-0.5">{l1}</td>
                    <td className="py-0.5 pr-3 text-right font-mono">{v1}</td>
                    <td className="border-l border-black py-0.5 pl-3">{l2}</td>
                    <td className="py-0.5 pr-3 text-right font-mono">{v2}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p className="mt-4 mb-2">The information below was also available:</p>

            <table className="mx-auto w-full max-w-[500px] text-[12.5px]">
              <thead>
                <tr>
                  <th className="py-1 text-left font-normal" />
                  <th className="px-3 py-1 text-right font-bold">
                    30 September 2024<div>M</div>
                  </th>
                  <th className="px-3 py-1 text-right font-bold">
                    30 September 2025<div>M</div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-300">
                {[
                  ['Inventory', '11 500', '13 200'],
                  ['Trade receivables', '8 400', '9 300'],
                  ['Trade payables', '4 600', '5 700'],
                  ['Rent owing', '240', '360'],
                  ['Inventory of stationery', '500', '370'],
                  ['Land at cost', '50 000', '50 000'],
                  ['Machinery at valuation', '24 000', '21 500'],
                  ['Commission received prepaid', '300', '450'],
                ].map(([item, y24, y25]) => (
                  <tr key={item}>
                    <td className="py-0.5">{item}</td>
                    <td className="px-3 py-0.5 text-right font-mono">{y24}</td>
                    <td className="px-3 py-0.5 text-right font-mono">{y25}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 9 ============================ */}
      <PageShell footer={<ExamFooter turnOver />}>
        <PageNumber n={9} />
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">(b)</span>
          <div className="flex-1">
            <p>
              Prepare the stationery account, show the transfer to the income statement and bring
              down the balance on 1 October 2025.
            </p>
            <div className="mt-2 text-center font-bold">
              Mabalane Dealers
              <br />
              Stationery account
            </div>
            <div className="mt-2">
              <AnswerLines count={7} />
            </div>
            <div className="text-right">[4]</div>

            {showAnswers && (
              <AnswerBox title="3 (b)">
                <RunningBalance
                  title="Mabalane Dealers — Stationery account"
                  rows={[
                    { date: '1 Oct 2024', details: 'Balance b/d', balance: '500 Dr' },
                    { date: '2024/25', details: 'Bank', dr: '3 750', balance: '4 250 Dr' },
                    { date: '30 Sep 2025', details: 'Income statement', cr: '3 880', balance: '370 Dr' },
                    { date: '1 Oct 2025', details: 'Balance b/d', balance: '370 Dr', bold: true },
                  ]}
                />
                <p className="text-[11.5px]">
                  Stationery expense = opening inventory 500 + purchases 3 750 − closing inventory
                  370 = <strong>M3 880</strong> (transferred to the income statement). Closing
                  inventory of stationery M370 is a current asset.
                </p>
              </AnswerBox>
            )}
          </div>
        </div>

        <div className="mt-7 flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">(c)</span>
          <div className="flex-1">
            <div className="flex gap-2">
              <span className="font-bold">(i)</span>
              <p>Calculate Mabalane Dealers capital on 1 October 2024 clearly showing the workings.</p>
            </div>
            <div className="mt-2">
              <AnswerLines count={14} />
            </div>
            <div className="text-right">[2]</div>

            {showAnswers && (
              <AnswerBox title="3 (c)(i)">
                <ATable
                  headers={['Statement of affairs at 1 October 2024', 'M']}
                  widths={['72%', '28%']}
                  rows={[
                    ['Land at cost', '50 000'],
                    ['Machinery at valuation', '24 000'],
                    ['Inventory', '11 500'],
                    ['Trade receivables', '8 400'],
                    ['Inventory of stationery', '500'],
                    ['Bank', '4 500'],
                    ['Total assets', '98 900'],
                    ['Less: Trade payables', '(4 600)'],
                    ['Less: Rent owing', '(240)'],
                    ['Less: Commission received in advance', '(300)'],
                    ['Total liabilities', '(5 140)'],
                    ['Capital at 1 October 2024', '93 760'],
                  ]}
                />
                <p className="text-[11.5px]">
                  Capital = Assets 98 900 − Liabilities 5 140 = <strong>M93 760</strong>.
                </p>
              </AnswerBox>
            )}
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 10 ============================ */}
      <PageShell footer={<ExamFooter />}>
        <PageNumber n={10} />
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">(ii)</span>
          <div className="flex-1">
            <p>Prepare statement of affairs at 30 September 2025.</p>
            <div className="mt-2 text-center font-bold">
              Mabalane Dealers
              <br />
              Statement of affairs at 30 September 2025
            </div>
            <div className="mt-2">
              <AnswerLines count={17} />
            </div>
            <div className="text-right">[6]</div>
            <div className="mt-4 text-right font-bold">[Total: 15]</div>

            {showAnswers && (
              <AnswerBox title="3 (c)(ii)">
                <ATable
                  headers={['Statement of affairs at 30 September 2025', 'M', 'M']}
                  widths={['56%', '22%', '22%']}
                  rows={[
                    ['Non-current assets at valuation', '', ''],
                    ['Land at cost', '50 000', ''],
                    ['Machinery at valuation', '21 500', ''],
                    ['', '', '71 500'],
                    ['Current assets', '', ''],
                    ['Inventory', '13 200', ''],
                    ['Trade receivables', '9 300', ''],
                    ['Inventory of stationery', '370', ''],
                    ['Bank (26 200 − 24 000)', '2 200', ''],
                    ['', '', '25 070'],
                    ['Total assets', '', '96 570'],
                    ['Less: Liabilities', '', ''],
                    ['Trade payables', '5 700', ''],
                    ['Rent owing', '360', ''],
                    ['Commission received in advance', '450', ''],
                    ['Total liabilities', '', '(6 510)'],
                    ['Capital at 30 September 2025', '', '90 060'],
                  ]}
                />
                <p className="text-[11.5px]">
                  Bank at 30 September 2025 = receipts 4 500 + 18 300 + 3 400 = 26 200 less payments
                  2 800 + 14 200 + 2 450 + 3 750 + 800 = 24 000, giving a debit balance of{' '}
                  <strong>M2 200</strong>. Capital = 96 570 − 6 510 = <strong>M90 060</strong>.
                </p>
                <p className="text-[11.5px]">
                  (For completeness: profit = closing capital 90 060 − opening capital 93 760 +
                  drawings 2 450 = a <strong>loss of M1 250</strong> for the year.)
                </p>
              </AnswerBox>
            )}
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 11 ============================ */}
      <PageShell footer={<ExamFooter />}>
        <PageNumber n={11} />
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">4</span>
          <div className="flex-1">
            <p>The information was extracted from the books of Setsoto Wholesalers on 30 November 2025.</p>

            <table className="mx-auto mt-4 mb-5 w-full max-w-[320px] text-[13px]">
              <tbody>
                <tr>
                  <td className="py-1" />
                  <td className="py-1 pr-3 text-right font-bold">M</td>
                </tr>
                {[
                  ['Revenue', '170 000'],
                  ['Cost of sales', '130 000'],
                  ['Expenses', '25 000'],
                ].map(([label, value]) => (
                  <tr key={label} className="border-t border-gray-300">
                    <td className="py-1">{label}</td>
                    <td className="py-1 pr-3 text-right font-mono">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex items-start gap-3">
              <span className="font-bold">(a)</span>
              <div className="flex-1">
                <p>
                  Calculate the following ratios for the year ending 30 November 2025. (to two
                  decimal places)
                </p>

                <table className="mt-3 w-full border-collapse border border-black text-[12.5px]">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="w-[28%] border border-black px-2 py-1.5 text-left">Ratio</th>
                      <th className="w-[47%] border border-black px-2 py-1.5 text-center">Workings</th>
                      <th className="w-[25%] border border-black px-2 py-1.5 text-center">Answer</th>
                    </tr>
                  </thead>
                  <tbody>
                    {['Gross profit margin', 'Percentage of profit for the year to revenue'].map(
                      (ratio) => (
                        <tr key={ratio} className="h-56">
                          <td className="border border-black p-2 align-top font-medium">{ratio}</td>
                          <td className="border border-black p-1.5 align-top">
                            <textarea
                              rows={3}
                              aria-label={`${ratio} workings`}
                              className="h-full w-full resize-none font-mono text-xs text-blue-950 outline-none"
                            />
                          </td>
                          <td className="border border-black p-1.5 align-middle">
                            <input
                              type="text"
                              aria-label={`${ratio} answer`}
                              className="w-full text-center font-mono text-sm text-blue-950 outline-none"
                            />
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
                <div className="mt-2 text-right">[4]</div>

                {showAnswers && (
                  <AnswerBox title="4 (a)">
                    <ATable
                      headers={['Ratio', 'Workings', 'Answer']}
                      widths={['28%', '47%', '25%']}
                      rows={[
                        [
                          'Gross profit margin',
                          '(170 000 − 130 000) / 170 000 × 100 = 40 000 / 170 000 × 100',
                          '23.53%',
                        ],
                        [
                          'Percentage of profit for the year to revenue',
                          'Profit = 40 000 − 25 000 = 15 000; 15 000 / 170 000 × 100',
                          '8.82%',
                        ],
                      ]}
                    />
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3">
              <span className="font-bold">(b)</span>
              <div className="flex-1">
                <p>
                  The gross profit margin has decreased in 2025 compared to 2024. Suggest{' '}
                  <strong>one</strong> possible reason for the change on Setsoto Wholesalers gross
                  profit margin.
                </p>
                <div className="mt-2">
                  <AnswerLines count={3} />
                </div>
                <div className="text-right">[1]</div>
                <div className="mt-4 text-right font-bold">[Total: 5]</div>

                {showAnswers && (
                  <AnswerBox title="4 (b) — any one">
                    <ul className="list-disc space-y-0.5 pl-4">
                      <li>Cost of sales rose (e.g. higher purchase prices or increased carriage inwards) while selling prices were not raised to match.</li>
                      <li>Selling prices were reduced (or more trade discount was offered) to attract customers, lowering the mark-up.</li>
                      <li>The business sold a higher proportion of low-margin goods in the sales mix.</li>
                    </ul>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>
      </PageShell>

      {/* end toolbar helper */}
      <div className="no-print mx-auto mt-6 max-w-4xl px-4 text-center text-sm text-slate-500 dark:text-slate-400">
        <p>
          Every question above is transcribed from the official ECoL 0187/01 October/November 2025
          paper. Toggle <strong>Show answers &amp; workings</strong> in the toolbar to reveal the
          full mark scheme with calculations.
        </p>
        <Link href="/accounting" className="mt-2 inline-block font-medium text-amber-600 hover:underline dark:text-amber-400">
          ← Back to Accounting papers
        </Link>
      </div>
    </div>
  );
}
