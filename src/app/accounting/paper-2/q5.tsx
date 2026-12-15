'use client';

import {
  AnswerBox,
  ATable,
  ExamFooter,
  NumberedLines,
  PageNumber,
  PageShell,
} from './shared';

export function QuestionFive({ showAnswers }: { showAnswers: boolean }) {
  return (
    <>
      {/* ============================ PAGE 15 ============================ */}
      <PageShell footer={<ExamFooter turnOver />}>
        <PageNumber n={15} />

        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">5</span>
          <div className="min-w-0 flex-1">
            <p>
              Theletsa Ltd is a grocery business operating at Maputsoe. The information below relates
              to the period ended 30 September 2024 and 2025 respectively.
            </p>

            <div className="mt-3 text-right font-bold">30 September 2024</div>

            <table className="mt-1 w-full text-[13px]">
              <tbody>
                {[
                  ['Rate of inventory turnover', '6.4 times'],
                  ['Working capital ratio (current ratio)', '1.67: 1'],
                  ['Inventory', 'M6 800'],
                ].map(([label, value]) => (
                  <tr key={label}>
                    <td className="w-1/2 py-1 pl-16">{label}</td>
                    <td className="w-1/2 py-1 pr-16 text-right font-mono">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p className="mt-4">On the 30 September 2025:</p>

            <table className="mt-1 w-full text-[13px]">
              <tbody>
                <tr>
                  <td className="w-1/2 py-1 pl-10" />
                  <td className="w-1/2 py-1 pr-10 text-right font-bold">M</td>
                </tr>
                {[
                  ['Inventory 30 September 2025', '10 500'],
                  ['Trade receivables before deducting 5% for provision for doubtful debts', '8 400'],
                  ['Bank', '5 200 (Cr)'],
                  ['Trade payables', '4 700'],
                  ['Other receivables', '1 300'],
                  ['Purchases', '34 200'],
                ].map(([label, value]) => (
                  <tr key={label}>
                    <td className="py-1 pl-10 pr-4">{label}</td>
                    <td className="whitespace-nowrap py-1 pr-10 text-right font-mono">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-5">
              <p>
                <span className="mr-2 font-bold">(a)</span>Calculate the following ratios, clearly
                showing the workings. (Answers to two decimal places)
              </p>

              <table className="mt-3 w-full table-fixed border-collapse border border-black text-[12.5px]">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="w-[27%] border border-black px-2 py-1.5 text-left">Ratio</th>
                    <th className="w-[48%] border border-black px-2 py-1.5 text-center">Working</th>
                    <th className="w-[25%] border border-black px-2 py-1.5 text-center">Answer</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['(i) Rate of inventory turnover', '[4]'],
                    ['(ii) Working capital ratio (current ratio)', '[5]'],
                    ['(iii) Quick ratio/acid test ratio', '[3]'],
                  ].map(([ratio, mark]) => (
                    <tr key={ratio} className="h-48">
                      <td className="border border-black p-2 align-top font-medium">
                        {ratio}
                        <div className="mt-8 text-right font-normal">{mark}</div>
                      </td>
                      <td className="border border-black p-1.5 align-top">
                        <textarea
                          rows={3}
                          aria-label={`${ratio} working`}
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
                  ))}
                </tbody>
              </table>

              {showAnswers && (
                <AnswerBox title="5 (a)">
                  <ATable
                    headers={['Ratio', 'Working', 'Answer']}
                    widths={['24%', '56%', '20%']}
                    wrapCols={[1]}
                    rows={[
                      [
                        'Rate of inventory turnover',
                        <>
                          Cost of sales = 6 800 + 34 200 − 10 500 = 30 500
                          <br />
                          Average inventory = (6 800 + 10 500) ÷ 2 = 8 650
                          <br />
                          30 500 ÷ 8 650
                        </>,
                        '3.53 times',
                      ],
                      [
                        'Working capital ratio',
                        <>
                          Current assets = 10 500 + 7 980 + 1 300 = 19 780
                          <br />
                          Current liabilities = 4 700 + 5 200 = 9 900
                          <br />
                          19 780 ÷ 9 900
                        </>,
                        '2.00 : 1',
                      ],
                      [
                        'Quick ratio / acid test',
                        <>
                          Current assets − inventory = 19 780 − 10 500 = 9 280
                          <br />
                          9 280 ÷ 9 900
                        </>,
                        '0.94 : 1',
                      ],
                    ]}
                  />
                  <p className="text-[11.5px]">
                    Trade receivables are taken net of the 5% provision: 5% × 8 400 = 420, so 8 400 −
                    420 = M7 980. The bank overdraft of M5 200 is a current liability, not a current
                    asset.
                  </p>
                </AnswerBox>
              )}
            </div>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 16 ============================ */}
      <PageShell footer={<ExamFooter />}>
        <PageNumber n={16} />

        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">(b)</span>
          <div className="min-w-0 flex-1">
            <p>
              Based on the answer from <strong>(a)</strong>, suggest <strong>two</strong> causes of
              the change on the rate of inventory turnover ratio.
            </p>
            <div className="mt-3 space-y-3 pl-6">
              <NumberedLines number={1} />
              <NumberedLines number={2} />
            </div>
            <div className="text-right">[2]</div>

            {showAnswers && (
              <AnswerBox title="5 (b) — any two">
                <ul className="list-disc space-y-0.5 pl-4">
                  <li>The business is holding more inventory (overstocking) relative to its sales, perhaps because demand fell.</li>
                  <li>Purchases increased in anticipation of sales that did not materialise.</li>
                  <li>Inventory prices rose, increasing the value of closing inventory without a matching rise in sales.</li>
                  <li>Poor purchasing decisions left slow-moving or obsolete stock in the warehouse.</li>
                </ul>
              </AnswerBox>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">(c)</span>
          <div className="min-w-0 flex-1">
            <p>
              Advise Theletsa Ltd, on any <strong>three</strong> costs associated with holding too
              much inventory.
            </p>
            <div className="mt-3 space-y-3 pl-6">
              <NumberedLines number={1} />
              <NumberedLines number={2} />
              <NumberedLines number={3} />
            </div>
            <div className="text-right">[3]</div>

            {showAnswers && (
              <AnswerBox title="5 (c) — any three">
                <ul className="list-disc space-y-0.5 pl-4">
                  <li>Storage and warehouse costs, including rent, lighting and security.</li>
                  <li>Insurance of the inventory against fire, theft and damage.</li>
                  <li>Deterioration, obsolescence, shrinkage or theft of goods.</li>
                  <li>Opportunity cost of the cash tied up in inventory, which could be used elsewhere.</li>
                  <li>Handling and stocktaking costs.</li>
                </ul>
              </AnswerBox>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">(d)</span>
          <div className="min-w-0 flex-1">
            <p>Suggest to Theletsa Ltd any <strong>three</strong> ways in which it can improve its working capital.</p>
            <div className="mt-3 space-y-3 pl-6">
              <NumberedLines number={1} />
              <NumberedLines number={2} />
              <NumberedLines number={3} />
            </div>
            <div className="text-right">[3]</div>

            {showAnswers && (
              <AnswerBox title="5 (d) — any three">
                <ul className="list-disc space-y-0.5 pl-4">
                  <li>Reduce inventory levels by buying only what can be sold in the near future.</li>
                  <li>Collect trade receivables faster, for example by offering early-settlement discounts or tightening credit terms.</li>
                  <li>Negotiate longer credit periods with suppliers.</li>
                  <li>Reduce drawings by the owner, or introduce additional capital.</li>
                  <li>Sell unused non-current assets or arrange long-term finance instead of relying on an overdraft.</li>
                </ul>
              </AnswerBox>
            )}

            <div className="mt-6 text-right font-bold">[Total: 20]</div>
          </div>
        </div>

        <p className="mt-8 border-t border-gray-300 pt-2 text-[9px] leading-relaxed text-gray-600">
          Permission to reproduce items where third-party owned material protected by copyright is
          included has been sought and cleared where possible. Every reasonable effort has been made
          by the publisher (ECoL) to trace copyright holders, but if any items requiring clearance
          have unwittingly been included, the publisher will be pleased to make amends at the earliest
          possible opportunity.
        </p>
      </PageShell>
    </>
  );
}
