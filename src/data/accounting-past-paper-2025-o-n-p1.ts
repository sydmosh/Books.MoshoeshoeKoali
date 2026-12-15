import type { Booklet } from './booklets';

/**
 * ECoL LGCSE Accounting 0187/01 — October/November 2025.
 *
 * The paper itself is rendered by the bespoke exam-paper page at
 * `/accounting/paper-1` (see `src/app/accounting/paper-1/page.tsx`), so this
 * booklet entry carries the catalogue metadata plus a short revision summary.
 */
export const accountingPastPaper2025ONP1: Booklet = {
  id: 'lgcse-acc-2025-o-n-p1',
  title: 'LGCSE Accounting Paper 1 (October/November 2025)',
  subtitle: 'Official Examinations Council of Lesotho (ECoL) Past Question Paper 1 — 0187/01',
  description:
    'Complete October/November 2025 LGCSE Accounting Paper 1 (50 marks): 15 multiple-choice parts, a sales ledger control account, incomplete records with a stationery account and statements of affairs, and gross profit ratio analysis. Full answers and workings are included.',
  totalMarks: 50,
  type: 'past-paper',
  year: 2025,
  href: '/accounting/paper-1',
  revisionNotes: {
    title: 'ECoL LGCSE Accounting Paper 1 (2025 O/N) — Master Concepts & Working Techniques',
    sections: [
      {
        heading: 'Control accounts',
        content:
          'Control accounts summarise the personal ledgers. The sales ledger control account is debited with opening debit balances, credit sales, interest charged to customers and dishonoured cheques; it is credited with receipts from credit customers, returns inwards, discount allowed, bad debts written off and opening credit balances. Cash sales never enter the sales ledger control account.',
        examples: [
          'Receipts from all customers M124 600 less cash sales M45 800 = receipts from credit customers M78 800.',
          'The closing balance carried down is the opposite of the balance brought down: a debit balance c/d becomes a debit balance b/d.',
        ],
      },
      {
        heading: 'Incomplete records',
        content:
          'Where a full set of records is not kept, capital is found from a statement of affairs (assets less liabilities). Profit is then closing capital plus drawings less opening capital. Expense accounts in running-balance form combine opening inventory/prepayment, payments, closing inventory/accrual and the transfer to the income statement.',
        examples: [
          'Stationery expense = opening stock 500 + purchases 3 750 − closing stock 370 = M3 880.',
          'Profit (or loss) = closing capital − opening capital + drawings.',
        ],
      },
      {
        heading: 'Accounting ratios',
        content:
          'Gross profit margin = (revenue − cost of sales) ÷ revenue × 100. Percentage of profit for the year to revenue = (gross profit − expenses) ÷ revenue × 100. Always show the workings and give percentages to two decimal places.',
        examples: [
          'Gross profit = 170 000 − 130 000 = 40 000; margin = 40 000 ÷ 170 000 × 100 = 23.53%.',
          'Profit = 40 000 − 25 000 = 15 000; 15 000 ÷ 170 000 × 100 = 8.82%.',
        ],
      },
    ],
  },
  sections: [
    {
      id: 'sec-2025-o-n-p1-q1',
      title: 'Question 1 — Multiple choice',
      questions: [
        {
          id: 'acc-2025-o-n-p1-q1',
          number: 1,
          question:
            'Fifteen multiple-choice parts (a) to (o) covering double entry, payroll, capital and profit, source documents, capital and revenue items, company features, errors, VAT, control accounts, discounts, disposal of non-current assets, business types, partnership current accounts and accounting characteristics.',
          marks: 15,
          solution:
            'Answer key: (a) B, (b) D, (c) B, (d) C, (e) C, (f) A, (g) D, (h) A, (i) D, (j) D, (k) A, (l) A, (m) C, (n) A, (o) B. Worked solutions are shown beside each part.',
          solutionSteps: [],
        },
      ],
    },
    {
      id: 'sec-2025-o-n-p1-q2',
      title: 'Question 2 — Control accounts',
      questions: [
        {
          id: 'acc-2025-o-n-p1-q2',
          number: 2,
          question:
            'Serutha maintains control accounts. State two benefits of control accounts, list three books of prime entry used for the purchases ledger control account, then prepare the sales ledger control account for October 2025, balance it and bring down the balances.',
          marks: 15,
          solution:
            'The sales ledger control account balances at M133 650, with a debit balance of M43 900 and a credit balance of M90 brought down on 1 November 2025. Receipts from credit customers are M78 800 after removing cash sales of M45 800 from total receipts of M124 600.',
          solutionSteps: [],
        },
      ],
    },
    {
      id: 'sec-2025-o-n-p1-q3',
      title: 'Question 3 — Incomplete records',
      questions: [
        {
          id: 'acc-2025-o-n-p1-q3',
          number: 3,
          question:
            'Mabalane Dealers does not keep a full set of records. State three benefits of the running balance format, prepare the stationery account, calculate capital at 1 October 2024 and prepare the statement of affairs at 30 September 2025.',
          marks: 15,
          solution:
            'Stationery transferred to the income statement is M3 880 with M370 carried down. Capital at 1 October 2024 is M93 760 (assets M98 900 less liabilities M5 140). Capital at 30 September 2025 is M90 060 (assets M96 570 less liabilities M6 510), giving a loss of M1 250 for the year after adding back drawings of M2 450.',
          solutionSteps: [],
        },
      ],
    },
    {
      id: 'sec-2025-o-n-p1-q4',
      title: 'Question 4 — Ratio analysis',
      questions: [
        {
          id: 'acc-2025-o-n-p1-q4',
          number: 4,
          question:
            'Setsoto Wholesalers has revenue of M170 000, cost of sales of M130 000 and expenses of M25 000. Calculate the gross profit margin and the percentage of profit for the year to revenue to two decimal places, then suggest one reason why the gross profit margin has fallen.',
          marks: 5,
          solution:
            'Gross profit margin = 40 000 ÷ 170 000 × 100 = 23.53%. Profit for the year = M15 000, so profit to revenue = 15 000 ÷ 170 000 × 100 = 8.82%. A fall in the margin could be caused by higher purchase prices, lower selling prices or a sales mix with more low-margin goods.',
          solutionSteps: [],
        },
      ],
    },
  ],
};
