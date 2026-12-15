'use client';

import {
  AnswerBox,
  AnswerLines,
  ATable,
  ExamFooter,
  Ledger,
  NumberedLines,
  PageNumber,
  PageShell,
} from './shared';

function CurrentAccountBlankTable() {
  return (
    <div className="mt-3 overflow-x-auto">
      <table className="w-full border-collapse border border-black text-[12px]">
        <thead>
          <tr>
            <th className="w-[42%] border border-black p-1" />
            <th className="w-[8%] border border-black p-1 text-center font-bold">M</th>
            <th className="w-[42%] border border-black p-1" />
            <th className="w-[8%] border border-black p-1 text-center font-bold">M</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: 7 }).map((_, r) => (
            <tr key={r} className="h-10">
              {Array.from({ length: 4 }).map((__, c) => (
                <td key={c} className="border border-black p-1">
                  <input
                    type="text"
                    aria-label={`Ketso current account row ${r + 1} column ${c + 1}`}
                    className={`h-6 w-full font-mono text-[12px] text-blue-950 outline-none ${
                      c % 2 === 1 ? 'text-right' : ''
                    }`}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function QuestionFour({ showAnswers }: { showAnswers: boolean }) {
  return (
    <>
      {/* ============================ PAGE 11 ============================ */}
      <PageShell footer={<ExamFooter turnOver />}>
        <PageNumber n={11} />

        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">4</span>
          <div className="flex-1">
            <p>
              Ketso and Nale are in partnership as real estate agents. The partnership agreement
              states that they share profits and losses in the ratio 3:2. Interest on capital is
              payable at the rate of 4% per annum; while interest on drawings is charged at the rate
              of 5% per annum. An annual salary of M15 000 is paid to Ketso M10 000 to Nale
              respectively.
            </p>

            <p className="mt-3">
              The following trial balance has been extracted from their books at 30 September 2025.
            </p>

            <div className="mt-3 text-center">
              <p className="font-bold">Ketso and Nale</p>
              <p className="font-bold">Trial balance at 30 September 2025</p>
            </div>

            <table className="mt-3 w-full border-collapse text-[12px]">
              <thead>
                <tr>
                  <th className="w-[56%] border-b border-black py-1 text-left font-bold" />
                  <th className="w-[22%] border-b border-black py-1 text-right font-bold">Dr (M)</th>
                  <th className="w-[22%] border-b border-black py-1 pr-1 text-right font-bold">Cr (M)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Income generated', '', '139 100'],
                  ['Electricity', '7 000', ''],
                  ['Wages and salaries', '13 100', ''],
                  ['Repairs', '12 200', ''],
                  ['General expenses', '18 000', ''],
                  ['Capital accounts on 1 October 2024:', '', ''],
                  ['   Ketso', '', '65 000'],
                  ['   Nale', '', '55 000'],
                  ['Current accounts on 1 October 2024:', '', ''],
                  ['   Ketso', '2 500', ''],
                  ['   Nale', '', '5 000'],
                  ['Land', '30 000', ''],
                  ['Office Premises', '60 000', ''],
                  ['Provision for depreciation of office premises', '', '15 200'],
                  ['Office equipment at cost', '44 000', ''],
                  ['Provision for depreciation of office equipment', '', '13 500'],
                  ['Trade Receivables', '50 800', ''],
                  ['Trade Payables', '', '29 000'],
                  ['Bank', '40 000', ''],
                  ['Drawings:', '', ''],
                  ['   Ketso', '20 000', ''],
                  ['   Nale', '25 000', ''],
                ].map(([label, dr, cr], i) => (
                  <tr key={i}>
                    <td className={`py-0.5 ${label.startsWith('   ') ? 'pl-6' : ''}`}>
                      {label.trim()}
                    </td>
                    <td className="whitespace-nowrap py-0.5 text-right font-mono">{dr}</td>
                    <td className="whitespace-nowrap py-0.5 pr-1 text-right font-mono">{cr}</td>
                  </tr>
                ))}
                <tr className="border-t border-black font-bold">
                  <td className="py-0.5" />
                  <td className="whitespace-nowrap border-b border-black py-0.5 text-right font-mono">
                    321 800
                  </td>
                  <td className="whitespace-nowrap border-b border-black py-0.5 pr-1 text-right font-mono">
                    321 800
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 12 ============================ */}
      <PageShell footer={<ExamFooter />}>
        <PageNumber n={12} />

        <p className="text-[13.5px] leading-snug">
          The following information was also available from the partnership business.
        </p>

        <ol className="mt-2 list-decimal space-y-1 pl-8 text-[13.5px] leading-snug">
          <li>Electricity owing at 30 September 2025 amounted to M1 200.</li>
          <li>Office equipment purchased at M5 000, during the year included in the general expenses.</li>
          <li>On 1 April 2025, Ketso brought in additional cash capital of M15 000.</li>
          <li>
            The policy of the business is to charge a full year’s depreciation on all non-current
            assets using the straight-line method as follows: Office premises 2% and office equipment
            10% per annum.
          </li>
        </ol>

        <div className="mt-5 flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">(a)</span>
          <div className="flex-1">
            <p>Prepare the income statement of Ketso and Nale for the year ended 30 September 2025.</p>

            <div className="mt-3 text-center">
              <p className="font-bold">Ketso and Nale</p>
              <p className="font-bold">Income statement for the year ended 30 September 2025.</p>
            </div>

            <div className="mt-2">
              <AnswerLines count={18} />
            </div>
            <div className="text-right">[9]</div>

            {showAnswers && (
              <AnswerBox title="4 (a)">
                <ATable
                  headers={['Ketso and Nale — Income statement', 'M', 'M']}
                  widths={['62%', '19%', '19%']}
                  rows={[
                    ['Income generated', '', '139 100'],
                    ['Less: Expenses', '', ''],
                    ['Electricity (7 000 + 1 200 owing)', '8 200', ''],
                    ['Wages and salaries', '13 100', ''],
                    ['Repairs', '12 200', ''],
                    ['General expenses (18 000 − 5 000 equipment)', '13 000', ''],
                    ['Depreciation: office premises (2% × 60 000)', '1 200', ''],
                    ['Depreciation: office equipment (10% × 49 000)', '4 900', ''],
                    ['Total expenses', '', '(52 600)'],
                    ['Profit for the year', '', '86 500'],
                  ]}
                />
                <p className="text-[11.5px]">
                  The M5 000 spent on office equipment is capital expenditure, so it is removed from
                  general expenses and added to the cost of office equipment. Depreciation for the
                  year is charged on the full cost: office equipment 44 000 + 5 000 = 49 000.
                </p>
              </AnswerBox>
            )}
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 13 ============================ */}
      <PageShell footer={<ExamFooter turnOver />}>
        <PageNumber n={13} />

        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">(b)</span>
          <div className="flex-1">
            <p>Prepare the appropriation account of Ketso and Nale for the year ending 30 September 2025.</p>
            <div className="mt-2">
              <AnswerLines count={12} />
            </div>
            <div className="text-right">[8]</div>

            {showAnswers && (
              <AnswerBox title="4 (b)">
                <Ledger
                  title="Appropriation account for the year ended 30 September 2025"
                  dr={[
                    { details: 'Interest on capital — Ketso', amount: '2 900' },
                    { details: 'Interest on capital — Nale', amount: '2 200' },
                    { details: 'Salary — Ketso', amount: '15 000' },
                    { details: 'Salary — Nale', amount: '10 000' },
                    { details: 'Share of profit — Ketso (3/5)', amount: '35 190' },
                    { details: 'Share of profit — Nale (2/5)', amount: '23 460' },
                  ]}
                  cr={[
                    { details: 'Profit for the year', amount: '86 500' },
                    { details: 'Interest on drawings — Ketso', amount: '1 000' },
                    { details: 'Interest on drawings — Nale', amount: '1 250' },
                  ]}
                  drTotal="88 750"
                  crTotal="88 750"
                />
                <p className="text-[11.5px]">
                  Interest on capital: Ketso 4% × 65 000 = 2 600 plus 4% × 15 000 × 6/12 = 300, giving
                  M2 900. Nale = 4% × 55 000 = M2 200. Interest on drawings: 5% × 20 000 = M1 000 and
                  5% × 25 000 = M1 250. Profit available for sharing = 86 500 − 2 900 − 2 200 − 15 000
                  − 10 000 + 1 000 + 1 250 = <strong>M58 650</strong>; Ketso 3/5 = M35 190 and Nale 2/5
                  = M23 460.
                </p>
              </AnswerBox>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">(c)</span>
          <div className="flex-1">
            <p>Draw up the current account of Ketso for the year ending 30 Sept 2025. (Dates not needed).</p>

            <div className="mt-2 text-center">
              <p className="font-bold">Ketso</p>
              <p className="font-bold">Current account</p>
            </div>

            <CurrentAccountBlankTable />
            <div className="mt-1 text-right">[6]</div>

            {showAnswers && (
              <AnswerBox title="4 (c)">
                <Ledger
                  title="Ketso — Current account"
                  dr={[
                    { details: 'Balance b/d', amount: '2 500' },
                    { details: 'Interest on drawings', amount: '1 000' },
                    { details: 'Drawings', amount: '20 000' },
                    { details: 'Balance c/d', amount: '29 590' },
                  ]}
                  cr={[
                    { details: 'Interest on capital', amount: '2 900' },
                    { details: 'Salary', amount: '15 000' },
                    { details: 'Share of profit', amount: '35 190' },
                  ]}
                  drTotal="53 090"
                  crTotal="53 090"
                  broughtDown={[
                    { cr: { details: 'Balance b/d', amount: '29 590' } },
                  ]}
                />
                <p className="text-[11.5px]">
                  The current account closes with a <strong>credit balance of M29 590</strong>, which
                  is shown as a current liability in the partnership’s statement of financial
                  position.
                </p>
              </AnswerBox>
            )}
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 14 ============================ */}
      <PageShell footer={<ExamFooter />}>
        <PageNumber n={14} />

        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">(d)</span>
          <div className="flex-1">
            <p>Give <strong>two</strong> disadvantages to Ketso and Nale for being in a partnership business.</p>
            <div className="mt-3 space-y-3 pl-6">
              <NumberedLines number={1} />
              <NumberedLines number={2} />
            </div>
            <div className="text-right">[2]</div>
            <div className="mt-4 text-right font-bold">[Total: 25]</div>

            {showAnswers && (
              <AnswerBox title="4 (d) — any two">
                <ul className="list-disc space-y-0.5 pl-4">
                  <li>The partners have unlimited liability, so their personal assets can be used to settle the business debts.</li>
                  <li>Profits must be shared, so each partner keeps less than a sole trader would.</li>
                  <li>Decisions require agreement, which can lead to disputes and slow decision-making.</li>
                  <li>The partnership may lack continuity if a partner dies, retires or becomes bankrupt.</li>
                  <li>Each partner is bound by the actions of the other partners, and capital may be limited compared with a company.</li>
                </ul>
              </AnswerBox>
            )}
          </div>
        </div>
      </PageShell>
    </>
  );
}
