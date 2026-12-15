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

export function QuestionOne({ showAnswers }: { showAnswers: boolean }) {
  return (
    <>
      {/* ============================ PAGE 2 ============================ */}
      <PageShell footer={<ExamFooter />}>
        <PageNumber n={2} />

        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">1</span>
          <div className="flex-1">
            <p>Pela, a sole trader, prepares a bank reconciliation statement on a monthly basis.</p>

            <div className="mt-3">
              <p>
                <span className="mr-2 font-bold">(a)</span>Explain <strong>two</strong> uses of
                preparing bank reconciliation statement to Pela.
              </p>
              <div className="mt-3 space-y-3 pl-6">
                <NumberedLines number={1} lines={2} />
                <NumberedLines number={2} lines={2} />
              </div>
              <div className="mt-1 text-right">[2]</div>

              {showAnswers && (
                <AnswerBox title="1 (a) — any two">
                  <ul className="list-disc space-y-0.5 pl-4">
                    <li>It checks the accuracy of the cash book against the bank statement and helps locate errors or omissions.</li>
                    <li>It identifies items appearing on the bank statement but not yet in the cash book, such as bank charges, interest, standing orders, debit orders and dishonoured cheques.</li>
                    <li>It explains the difference between the bank statement balance and the cash book balance, so the true bank balance is known.</li>
                    <li>It helps detect fraud or unauthorised payments by the bank.</li>
                  </ul>
                </AnswerBox>
              )}
            </div>

            <p className="mt-5 mb-2">Below is the cash book of Pela for September 2025.</p>

            <div className="text-center font-bold">Cash book for Pela – September 2025</div>
            <table className="mt-2 w-full border-collapse text-[12px]">
              <thead>
                <tr>
                  <th className="w-[13%] border-b border-black py-1 text-left font-bold">Date</th>
                  <th className="w-[31%] border-b border-black py-1 text-left font-bold">Details</th>
                  <th className="w-[12%] border-b border-black py-1 text-right font-bold">M</th>
                  <th className="w-[13%] border-b border-l border-black py-1 pl-2 text-left font-bold">Date</th>
                  <th className="w-[31%] border-b border-black py-1 text-left font-bold">Details</th>
                  <th className="w-[12%] border-b border-black py-1 pr-2 text-right font-bold">M</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="py-0.5">Sept 1</td>
                  <td>Balance b/d</td>
                  <td className="whitespace-nowrap text-right font-mono">6 020</td>
                  <td className="border-l border-black py-0.5 pl-2">Sept 6</td>
                  <td>Motor expenses (129)</td>
                  <td className="whitespace-nowrap pr-2 text-right font-mono">2 290</td>
                </tr>
                <tr>
                  <td className="py-0.5">3</td>
                  <td>Palesa</td>
                  <td className="whitespace-nowrap text-right font-mono">2 535</td>
                  <td className="border-l border-black py-0.5 pl-2">14</td>
                  <td>Office expenses (130)</td>
                  <td className="whitespace-nowrap pr-2 text-right font-mono">3 443</td>
                </tr>
                <tr>
                  <td className="py-0.5">8</td>
                  <td>Mokone</td>
                  <td className="whitespace-nowrap text-right font-mono">2 548</td>
                  <td className="border-l border-black py-0.5 pl-2">17</td>
                  <td>Khare (131)</td>
                  <td className="whitespace-nowrap pr-2 text-right font-mono">3 525</td>
                </tr>
                <tr>
                  <td className="py-0.5" />
                  <td />
                  <td />
                  <td className="border-l border-black py-0.5 pl-2">23</td>
                  <td>Staff salaries (132)</td>
                  <td className="whitespace-nowrap pr-2 text-right font-mono">7 210</td>
                </tr>
                <tr>
                  <td className="py-0.5">30</td>
                  <td>Balance c/d</td>
                  <td className="whitespace-nowrap border-b border-black text-right font-mono underline decoration-dotted">
                    9 020
                  </td>
                  <td className="border-l border-black py-0.5 pl-2">30</td>
                  <td>Setlomo (133)</td>
                  <td className="whitespace-nowrap border-b border-black pr-2 text-right font-mono">
                    3 655
                  </td>
                </tr>
                <tr>
                  <td className="py-0.5" />
                  <td />
                  <td className="whitespace-nowrap border-b border-black text-right font-mono">
                    20 123
                  </td>
                  <td className="border-l border-black py-0.5 pl-2" />
                  <td />
                  <td className="whitespace-nowrap border-b border-black pr-2 text-right font-mono">
                    20 123
                  </td>
                </tr>
                <tr>
                  <td className="py-0.5" />
                  <td />
                  <td />
                  <td className="border-l border-black py-0.5 pl-2">Oct 1</td>
                  <td>Balance b/d</td>
                  <td className="whitespace-nowrap pr-2 text-right font-mono">9 020</td>
                </tr>
              </tbody>
            </table>

            <p className="mt-5">Pela’s bank statement for September 2025 was as follows:</p>

            <div className="mt-2 text-center font-bold">Bank statement for Pela for September 2025</div>
            <table className="mt-2 w-full border-collapse text-[11.5px]">
              <thead>
                <tr>
                  <th className="w-[9%] border-b border-black py-1 text-left font-bold">Date</th>
                  <th className="w-[43%] border-b border-black py-1 text-left font-bold">Details</th>
                  <th className="w-[16%] border-b border-black py-1 text-right font-bold">
                    Withdrawals
                    <div>M</div>
                  </th>
                  <th className="w-[16%] border-b border-black py-1 text-right font-bold">
                    Deposits
                    <div>M</div>
                  </th>
                  <th className="w-[16%] border-b border-black py-1 pr-1 text-right font-bold">
                    Balance
                    <div>M</div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Sept 1', 'Balance b/d', '', '', '6 020'],
                  ['2', 'Debit order', '885', '', '5 135'],
                  ['3', 'Credit transfer', '', '4 575', '9 710'],
                  ['5', 'Deposit', '', '2 535', '12 245'],
                  ['6', 'S/O - Rent and rates', '370', '', '11 875'],
                  ['7', 'Cheque 129', '2 290', '', '9 585'],
                  ['16', 'Cheque 130', '3 443', '', '6 142'],
                  ['18', 'Interest from investment', '', '460', '6 602'],
                  ['23', 'Dishonoured cheque: Palesa', '2 535', '', '4 067'],
                  ['25', 'Cheque 135', '7 210', '', '4 143 Dr'],
                  ['29', 'Bank charges and interest', '30', '', '3 173 Dr'],
                ].map(([date, details, w, d, bal], i) => (
                  <tr key={i}>
                    <td className="whitespace-nowrap py-0.5">{date}</td>
                    <td className="py-0.5">{details}</td>
                    <td className="whitespace-nowrap py-0.5 text-right font-mono">{w}</td>
                    <td className="whitespace-nowrap py-0.5 text-right font-mono">{d}</td>
                    <td className="whitespace-nowrap py-0.5 pr-1 text-right font-mono">{bal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 3 ============================ */}
      <PageShell footer={<ExamFooter turnOver />}>
        <PageNumber n={3} />

        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">(b)</span>
          <div className="flex-1">
            <p>Update Pela’s cash book and bring down the balance on September 2025.</p>
            <div className="mt-2 text-center font-bold">
              Updated Cash Book of Pela - September 2025
            </div>
            <div className="mt-2">
              <AnswerLines count={10} />
            </div>
            <div className="text-right">[8]</div>

            {showAnswers && (
              <AnswerBox title="1 (b)">
                <p className="text-[11.5px]">
                  The cash book opens with an <strong>overdraft</strong> of M9 020 (the balance c/d is
                  on the debit side and the 1 October balance b/d on the credit side). Add the items
                  on the bank statement that Pela had not yet recorded. The dishonoured cheque
                  reverses Palesa’s receipt, so it is a payment in the cash book.
                </p>
                <Ledger
                  title="Updated Cash Book of Pela — September 2025"
                  dr={[
                    { details: 'Credit transfer', amount: '4 575' },
                    { details: 'Interest from investment', amount: '460' },
                    { date: '30 Sept', details: 'Balance c/d', amount: '7 805' },
                  ]}
                  cr={[
                    { date: '1 Sept', details: 'Balance b/d', amount: '9 020' },
                    { details: 'Debit order', amount: '885' },
                    { details: 'S/O — Rent and rates', amount: '370' },
                    { details: 'Dishonoured cheque — Palesa', amount: '2 535' },
                    { details: 'Bank charges and interest', amount: '30' },
                  ]}
                  drTotal="12 840"
                  crTotal="12 840"
                  broughtDown={[{ cr: { date: '1 Oct', details: 'Balance b/d', amount: '7 805' } }]}
                  columnsNote="The updated cash book balance is an overdraft of M7 805 (credit balance)."
                />
              </AnswerBox>
            )}
          </div>
        </div>

        <div className="mt-7 flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">(c)</span>
          <div className="flex-1">
            <p>Prepare a bank reconciliation statement for Pela at 30 September 2025.</p>
            <div className="mt-2 text-center font-bold">
              Bank reconciliation statement for Pela - 30 September 2025
            </div>
            <div className="mt-2">
              <AnswerLines count={10} />
            </div>
            <div className="text-right">[5]</div>

            {showAnswers && (
              <AnswerBox title="1 (c)">
                <ATable
                  headers={['Bank reconciliation statement at 30 September 2025', 'M']}
                  widths={['72%', '28%']}
                  rows={[
                    ['Balance as per bank statement (overdraft)', '3 173'],
                    ['Add: cheques not yet presented:', ''],
                    ['Cheque 131 – Khare', '3 525'],
                    ['Cheque 133 – Setlomo', '3 655'],
                    ['', '7 180'],
                    ['', '10 353'],
                    ['Less: deposit not yet credited – Mokone', '(2 548)'],
                    ['Balance as per updated cash book (overdraft)', '7 805'],
                  ]}
                />
                <p className="text-[11.5px]">
                  The bank statement shows cheque 135 for M7 210 while the cash book records cheque
                  132 for the same amount (staff salaries). The payment has cleared, so only the
                  cheque number differs and no adjustment is needed. The printed statement shows an
                  intermediate balance of M4 143 Dr after that cheque; the correct arithmetic is
                  M3 143 Dr, and the final balance of M3 173 Dr is the figure used above.
                </p>
              </AnswerBox>
            )}
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 4 ============================ */}
      <PageShell footer={<ExamFooter />}>
        <PageNumber n={4} />

        <p className="text-[13.5px] leading-snug">
          Pela instructed the bank to pay the business rent and rates by standing order and KK
          filling station through debit order.
        </p>

        <div className="mt-4 flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">(d)</span>
          <div className="flex-1">
            <p>State <strong>one</strong> difference between standing order and debit order.</p>
            <div className="mt-2">
              <AnswerLines count={3} />
            </div>
            <div className="text-right">[2]</div>

            {showAnswers && (
              <AnswerBox title="1 (d) — any one">
                <ul className="list-disc space-y-0.5 pl-4">
                  <li>A standing order is an instruction given <em>by the account holder</em> to the bank to pay a fixed amount at regular intervals; a debit order is an instruction given <em>by the payee</em> (with the account holder’s authority) to collect a payment, and the amount may vary.</li>
                  <li>A standing order is normally for a fixed amount; a debit order can be for a variable amount each time.</li>
                </ul>
              </AnswerBox>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">(e)</span>
          <div className="flex-1">
            <p>State <strong>two</strong> reasons why Palesa’s cheque was dishonoured by the bank.</p>
            <div className="mt-2 pl-6">
              <NumberedLines number={1} />
              <div className="h-2" />
              <NumberedLines number={2} />
            </div>
            <div className="text-right">[2]</div>
            <div className="mt-4 text-right font-bold">[Total: 19]</div>

            {showAnswers && (
              <AnswerBox title="1 (e) — any two">
                <ul className="list-disc space-y-0.5 pl-4">
                  <li>There were insufficient funds in Palesa’s account.</li>
                  <li>The cheque was stale (older than the period the bank will accept) or post-dated.</li>
                  <li>The signature on the cheque did not match the bank’s records.</li>
                  <li>The amount in words and figures did not agree.</li>
                  <li>The cheque had been stopped by the drawer, or the account had been closed.</li>
                </ul>
              </AnswerBox>
            )}
          </div>
        </div>
      </PageShell>
    </>
  );
}
