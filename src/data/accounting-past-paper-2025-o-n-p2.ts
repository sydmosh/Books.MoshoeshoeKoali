import type { Booklet } from './booklets';

/**
 * ECoL LGCSE Accounting 0187/02 — October/November 2025.
 *
 * The paper itself is rendered by the bespoke exam-paper page at
 * `/accounting/paper-2` (see `src/app/accounting/paper-2/page.tsx`), so this
 * booklet entry carries the catalogue metadata plus a short revision summary.
 */
export const accountingPastPaper2025ONP2: Booklet = {
  id: 'lgcse-acc-2025-o-n-p2',
  title: 'LGCSE Accounting Paper 2 (October/November 2025)',
  subtitle: 'Official Examinations Council of Lesotho (ECoL) Past Question Paper 2 — 0187/02',
  description:
    'Complete October/November 2025 LGCSE Accounting Paper 2 (100 marks): bank reconciliation, depreciation and statement of changes in equity, doubtful debts and suspense, partnership income statements and current accounts, and liquidity ratio analysis. Full answers and workings are included.',
  totalMarks: 100,
  type: 'past-paper',
  year: 2025,
  href: '/accounting/paper-2',
  revisionNotes: {
    title: 'ECoL LGCSE Accounting Paper 2 (2025 O/N) — Master Concepts & Working Techniques',
    sections: [
      {
        heading: 'Bank reconciliation',
        content:
          'Update the cash book first with items appearing only on the bank statement: credit transfers, interest received, debit orders, standing orders, bank charges and dishonoured cheques. Then reconcile the updated cash book balance to the bank statement using cheques not yet presented and deposits not yet credited. A bank overdraft is a credit balance in the cash book but a debit balance on the bank statement.',
        examples: [
          'Pela: updated cash book overdraft = opening overdraft 9 020 + payments 3 820 − receipts 5 035 = M7 805.',
          'Reconciliation: statement overdraft 3 173 + unpresented cheques 7 180 − outstanding deposit 2 548 = M7 805.',
        ],
      },
      {
        heading: 'Depreciation and company equity',
        content:
          'Diminishing balance applies a fixed percentage to the carrying amount each year. Straight line charges the same amount each year, usually a fixed percentage of cost. The revaluation method charges the fall in value during the year. A statement of changes in equity reconciles opening share capital, reserves and retained earnings with profit, transfers and dividends to the closing totals.',
        examples: [
          'Motor vehicles: 20% × 90 000 = 18 000 (2024); 20% × 72 000 = 14 400 (2025).',
          'Loose tools: 890 − 750 = 140 (2024); 750 − 500 = 250 (2025).',
          'Seatla Ltd closing equity = 60 000 share capital + 11 900 general reserve + 75 450 retained earnings = M147 350.',
        ],
      },
      {
        heading: 'Doubtful debts, suspense and partnerships',
        content:
          'A provision for doubtful debts is calculated on trade receivables after bad debts have been written off. An increase in the provision is an expense; a decrease is income. A suspense account holds the difference between the trial balance columns until one-sided errors are corrected. In a partnership, profits are shared in the agreed ratio after interest on capital, salaries and interest on drawings; the current account records these appropriations, drawings and the opening balance.',
        examples: [
          'Provision = 3% × (41 300 − 300) = M1 230; the M180 fall from M1 410 is credited to the income statement.',
          'Ketso and Nale: profit after interest 86 500; profit available for sharing 58 650; Ketso 3/5 = 35 190 and Nale 2/5 = 23 460.',
          'Ketso’s current account closes at M29 590 credit.',
        ],
      },
      {
        heading: 'Ratio analysis and working capital',
        content:
          'Inventory turnover = cost of sales ÷ average inventory. The current ratio = current assets ÷ current liabilities; the quick ratio excludes inventory. A bank overdraft is a current liability. Always deduct a provision for doubtful debts from trade receivables before including them in current assets, and show workings to two decimal places.',
        examples: [
          'Inventory turnover = 30 500 ÷ 8 650 = 3.53 times.',
          'Current ratio = 19 780 ÷ 9 900 = 2.00 : 1; quick ratio = 9 280 ÷ 9 900 = 0.94 : 1.',
        ],
      },
    ],
  },
  sections: [
    {
      id: 'sec-2025-o-n-p2-q1',
      title: 'Question 1 — Bank reconciliation',
      questions: [
        {
          id: 'acc-2025-o-n-p2-q1',
          number: 1,
          question:
            'Pela prepares monthly bank reconciliations. Explain two uses of a bank reconciliation statement, update the cash book for September 2025 from the bank statement, prepare the bank reconciliation statement at 30 September 2025, state a difference between a standing order and a debit order, and give two reasons why Palesa’s cheque was dishonoured.',
          marks: 19,
          solution:
            'The updated cash book shows an overdraft of M7 805. The reconciliation starts with the bank statement overdraft of M3 173, adds unpresented cheques of M7 180 (131 Khare M3 525 and 133 Setlomo M3 655) and deducts the deposit not yet credited of M2 548 (Mokone), giving the cash book overdraft of M7 805. A standing order is set up by the account holder for a fixed amount; a debit order is set up by the payee and may vary. A cheque may be dishonoured for insufficient funds, a stale or post-dated cheque, a signature mismatch or a stopped payment.',
          solutionSteps: [],
        },
      ],
    },
    {
      id: 'sec-2025-o-n-p2-q2',
      title: 'Question 2 — Depreciation and company equity',
      questions: [
        {
          id: 'acc-2025-o-n-p2-q2',
          number: 2,
          question:
            'Seatla Ltd depreciates motor vehicles at 20% diminishing balance, office furniture at 5% straight line and loose tools by revaluation. Describe the diminishing balance and straight-line methods, calculate depreciation for motor vehicles and loose tools for 2024 and 2025, prepare the statement of changes in equity at 31 August 2025, give two features of debentures and two reasons for a general reserve.',
          marks: 18,
          solution:
            'Motor vehicle depreciation is M18 000 for 2024 and M14 400 for 2025. Loose tools depreciation is M140 for 2024 and M250 for 2025. Equity at 31 August 2025: share capital M60 000, general reserve M11 900, retained earnings M75 450, total M147 350. Debentures carry fixed interest, are repaid at a set date and rank as creditors; a general reserve strengthens the financial position and provides for future needs.',
          solutionSteps: [],
        },
      ],
    },
    {
      id: 'sec-2025-o-n-p2-q3',
      title: 'Question 3 — Doubtful debts and suspense',
      questions: [
        {
          id: 'acc-2025-o-n-p2-q3',
          number: 3,
          question:
            'Thabang maintains a 3% provision for doubtful debts. Explain bad debts and bad debts recovered, write up the provision account and bring down the balance, explain prudence and matching, prepare a suspense account from three errors, and define two errors that a trial balance cannot reveal.',
          marks: 18,
          solution:
            'The provision falls from M1 410 to M1 230, so M180 is credited to the income statement. The trial balance difference is M2 300 (debit column M12 900, credit M10 600); the suspense account is credited with M2 300, debited with sales undercast M1 800 and the discount error M800, and credited with goods for private use M300, totalling M2 600 each side. Errors of principle, commission, original entry, omission, compensating errors and complete reversal do not affect the trial balance.',
          solutionSteps: [],
        },
      ],
    },
    {
      id: 'sec-2025-o-n-p2-q4',
      title: 'Question 4 — Partnership accounts',
      questions: [
        {
          id: 'acc-2025-o-n-p2-q4',
          number: 4,
          question:
            'Ketso and Nale share profits 3:2, allow 4% interest on capital and charge 5% interest on drawings, with salaries of M15 000 and M10 000. Prepare the income statement for the year ended 30 September 2025 from the trial balance and additional information, prepare the appropriation account, draw up Ketso’s current account, and give two disadvantages of a partnership.',
          marks: 25,
          solution:
            'Profit for the year is M86 500 after electricity owing, the capitalised office equipment and depreciation. The appropriation account shows interest on capital of M2 900 (Ketso) and M2 200 (Nale), salaries of M15 000 and M10 000, interest on drawings of M1 000 and M1 250, and profit shares of M35 190 and M23 460. Ketso’s current account closes at M29 590 credit. Disadvantages include unlimited liability, shared profits, disputes and lack of continuity.',
          solutionSteps: [],
        },
      ],
    },
    {
      id: 'sec-2025-o-n-p2-q5',
      title: 'Question 5 — Ratio analysis',
      questions: [
        {
          id: 'acc-2025-o-n-p2-q5',
          number: 5,
          question:
            'Theletsa Ltd provides 2024 and 2025 information. Calculate the rate of inventory turnover, working capital ratio and quick ratio to two decimal places, suggest two causes of the change in inventory turnover, and advise on three costs of holding too much inventory and three ways to improve working capital.',
          marks: 20,
          solution:
            'Cost of sales = 6 800 + 34 200 − 10 500 = M30 500; average inventory = M8 650; inventory turnover = 3.53 times (down from 6.4). Current assets = M19 780 and current liabilities = M9 900, so the current ratio is 2.00:1 and the quick ratio is 0.94:1. Causes include overstocking and falling demand; costs include storage, insurance, obsolescence and the opportunity cost of tied-up cash; working capital can improve by reducing stock, collecting receivables faster and negotiating longer supplier credit.',
          solutionSteps: [],
        },
      ],
    },
  ],
};
