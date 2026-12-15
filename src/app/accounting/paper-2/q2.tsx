'use client';

import {
  AnswerBox,
  AnswerLines,
  ExamFooter,
  NumberedLines,
  PageNumber,
  PageShell,
} from './shared';

function EquityBlankTable() {
  const rows = Array.from({ length: 8 });
  return (
    <div className="mt-3 overflow-x-auto">
      <table className="w-full border-collapse border border-black text-[11.5px]">
        <thead>
          <tr>
            <th rowSpan={2} className="w-[28%] border border-black p-1" />
            <th className="border border-black p-1 text-center font-bold">Ordinary Share Capital</th>
            <th className="border border-black p-1 text-center font-bold">General reserve</th>
            <th className="border border-black p-1 text-center font-bold">Retained earnings</th>
            <th className="border border-black p-1 text-center font-bold">Total Equity</th>
          </tr>
          <tr>
            <th className="border border-black p-1 text-center font-bold">M</th>
            <th className="border border-black p-1 text-center font-bold">M</th>
            <th className="border border-black p-1 text-center font-bold">M</th>
            <th className="border border-black p-1 text-center font-bold">M</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((_, r) => (
            <tr key={r} className="h-9">
              {Array.from({ length: 5 }).map((__, c) => (
                <td key={c} className="border border-black p-1">
                  <input
                    type="text"
                    aria-label={`Statement of changes in equity row ${r + 1} column ${c + 1}`}
                    className="h-6 w-full font-mono text-[12px] text-blue-950 outline-none"
                  />
                </td>
              ))}
            </tr>
          ))}
          <tr className="h-9">
            <td className="border border-black p-1 font-medium">Totals</td>
            {Array.from({ length: 4 }).map((_, c) => (
              <td key={c} className="border border-black p-1">
                <input
                  type="text"
                  aria-label={`Statement of changes in equity totals column ${c + 1}`}
                  className="h-6 w-full text-right font-mono text-[12px] text-blue-950 outline-none"
                />
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export function QuestionTwo({ showAnswers }: { showAnswers: boolean }) {
  return (
    <>
      {/* ============================ PAGE 5 ============================ */}
      <PageShell footer={<ExamFooter turnOver />}>
        <PageNumber n={5} />

        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">2</span>
          <div className="flex-1">
            <p>The financial year of Seatla Ltd ends on 31 August.</p>
            <p className="mt-2">Seatla Ltd’s non-current assets on 1 September 2023 were as follows:</p>

            <table className="mx-auto mt-3 mb-4 w-full max-w-[280px] text-[13px]">
              <tbody>
                <tr>
                  <td className="py-1" />
                  <td className="py-1 pr-3 text-right font-bold">M</td>
                </tr>
                {[
                  ['Motor vehicles', '90 000'],
                  ['Office furniture', '8 000'],
                  ['Loose tools', '890'],
                ].map(([label, value]) => (
                  <tr key={label} className="border-t border-gray-300">
                    <td className="py-1">{label}</td>
                    <td className="py-1 pr-3 text-right font-mono">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p>
              Seatla Ltd provides for depreciation of non-current assets. The policy of the company
              is to depreciate Motor vehicles at 20% using the diminishing (reducing) balance method,
              Office furniture at 5% straight line method and Loose tools using the revaluation
              method.
            </p>

            <div className="mt-4">
              <p>
                <span className="mr-2 font-bold">(a)</span>Describe the following methods of
                depreciation:
              </p>

              <div className="mt-3 flex gap-2">
                <span className="font-bold">(i)</span>
                <div className="flex-1">
                  <p>Diminishing (reducing) balance</p>
                  <div className="mt-2">
                    <AnswerLines count={2} />
                  </div>
                  <div className="text-right">[1]</div>
                </div>
              </div>

              <div className="mt-5 flex gap-2">
                <span className="font-bold">(ii)</span>
                <div className="flex-1">
                  <p>Straight-line method</p>
                  <div className="mt-2">
                    <AnswerLines count={2} />
                  </div>
                  <div className="text-right">[1]</div>
                </div>
              </div>

              {showAnswers && (
                <AnswerBox title="2 (a)">
                  <p>
                    <strong>(i) Diminishing (reducing) balance:</strong> a fixed percentage is
                    applied to the <em>carrying amount</em> (cost less accumulated depreciation) each
                    year. The depreciation charge therefore becomes smaller every year.
                  </p>
                  <p>
                    <strong>(ii) Straight-line method:</strong> the same amount of depreciation is
                    charged in each year of the asset’s useful life. It is usually calculated as a
                    fixed percentage of the original cost (or cost less residual value).
                  </p>
                </AnswerBox>
              )}
            </div>

            <div className="mt-6">
              <p>
                <span className="mr-2 font-bold">(b)</span>Using the above figures, calculate the
                depreciation for the years ending 31 August 2024 and 2025 for the following assets.
              </p>

              <div className="mt-4 flex gap-2">
                <span className="font-bold">(i)</span>
                <div className="flex-1">
                  <p>Motor vehicle</p>
                  <p className="mt-2">31 August 2024</p>
                  <AnswerLines count={2} />
                  <div className="text-right">[1]</div>

                  <p className="mt-4">31 August 2025</p>
                  <AnswerLines count={2} />
                  <div className="text-right">[1]</div>

                  {showAnswers && (
                    <AnswerBox title="2 (b)(i)">
                      <p>
                        <strong>2024:</strong> 20% × 90 000 = <strong>M18 000</strong>.
                      </p>
                      <p>
                        <strong>2025:</strong> carrying amount = 90 000 − 18 000 = 72 000;
                        20% × 72 000 = <strong>M14 400</strong>.
                      </p>
                    </AnswerBox>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 6 ============================ */}
      <PageShell footer={<ExamFooter />}>
        <PageNumber n={6} />

        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">(ii)</span>
          <div className="flex-1">
            <p>Loose tools</p>
            <p className="mt-1 text-[12.5px] italic">
              (Assume the value of loose tools at the end of 31 August 2024 was M750 and at 31
              August 2025, M500.)
            </p>

            <p className="mt-4">31 August 2024</p>
            <AnswerLines count={2} />
            <div className="text-right">[1]</div>

            <p className="mt-4">31 August 2025</p>
            <AnswerLines count={2} />
            <div className="text-right">[1]</div>

            {showAnswers && (
              <AnswerBox title="2 (b)(ii)">
                <p>
                  Under the revaluation method, depreciation is the fall in value of the loose tools
                  during the year.
                </p>
                <p>
                  <strong>2024:</strong> 890 − 750 = <strong>M140</strong>.
                </p>
                <p>
                  <strong>2025:</strong> 750 − 500 = <strong>M250</strong>.
                </p>
              </AnswerBox>
            )}

            <p className="mt-6">
              The following information also appeared in Seatla Ltd’s books on 1 September 2024.
            </p>

            <table className="mx-auto mt-3 mb-4 w-full max-w-[320px] text-[13px]">
              <tbody>
                <tr>
                  <td className="py-1" />
                  <td className="py-1 pr-3 text-right font-bold">M</td>
                </tr>
                {[
                  ['3% Loan capital (debentures)', '15 000'],
                  ['Retained earnings', '14 500'],
                  ['General reserve', '8 500'],
                ].map(([label, value]) => (
                  <tr key={label} className="border-t border-gray-300">
                    <td className="py-1">{label}</td>
                    <td className="py-1 pr-3 text-right font-mono">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p>
              Issued and paid-up share capital 120 000 ordinary shares at M0.50 each.
            </p>

            <p className="mt-4">On 31 August 2025:</p>
            <ol className="mt-1 list-decimal space-y-0.5 pl-8">
              <li>Ordinary share dividend of 5% were paid.</li>
              <li>M3 400 was transferred to general reserve.</li>
              <li>Profit for the year before interest was M67 800.</li>
            </ol>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 7 ============================ */}
      <PageShell footer={<ExamFooter turnOver />}>
        <PageNumber n={7} />

        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">(c)</span>
          <div className="flex-1">
            <p>Prepare statement of changes in equity for Seatla Ltd at 31 August 2025</p>

            <div className="mt-3 text-center">
              <p className="font-bold">Seatla Ltd</p>
              <p className="font-bold">Statement of changes in equity at 31 August 2025</p>
            </div>

            <EquityBlankTable />
            <div className="mt-1 text-right">[8]</div>

            {showAnswers && (
              <AnswerBox title="2 (c)">
                <div className="overflow-x-auto">
                  <table>
                    <thead>
                      <tr>
                        <th />
                        <th className="text-right">Ordinary share capital M</th>
                        <th className="text-right">General reserve M</th>
                        <th className="text-right">Retained earnings M</th>
                        <th className="text-right">Total equity M</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Balance at 1 September 2024</td>
                        <td className="whitespace-nowrap text-right font-mono">60 000</td>
                        <td className="whitespace-nowrap text-right font-mono">8 500</td>
                        <td className="whitespace-nowrap text-right font-mono">14 500</td>
                        <td className="whitespace-nowrap text-right font-mono">83 000</td>
                      </tr>
                      <tr>
                        <td>Profit for the year (after interest)</td>
                        <td className="text-right font-mono">—</td>
                        <td className="text-right font-mono">—</td>
                        <td className="whitespace-nowrap text-right font-mono">67 350</td>
                        <td className="whitespace-nowrap text-right font-mono">67 350</td>
                      </tr>
                      <tr>
                        <td>Transfer to general reserve</td>
                        <td className="text-right font-mono">—</td>
                        <td className="whitespace-nowrap text-right font-mono">3 400</td>
                        <td className="whitespace-nowrap text-right font-mono">(3 400)</td>
                        <td className="text-right font-mono">—</td>
                      </tr>
                      <tr>
                        <td>Ordinary share dividend paid</td>
                        <td className="text-right font-mono">—</td>
                        <td className="text-right font-mono">—</td>
                        <td className="whitespace-nowrap text-right font-mono">(3 000)</td>
                        <td className="whitespace-nowrap text-right font-mono">(3 000)</td>
                      </tr>
                      <tr className="ans-total">
                        <td>Balance at 31 August 2025</td>
                        <td className="whitespace-nowrap text-right font-mono">60 000</td>
                        <td className="whitespace-nowrap text-right font-mono">11 900</td>
                        <td className="whitespace-nowrap text-right font-mono">75 450</td>
                        <td className="whitespace-nowrap text-right font-mono">147 350</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-[11.5px]">
                  Share capital = 120 000 × M0.50 = <strong>M60 000</strong>. Debenture interest =
                  3% × 15 000 = <strong>M450</strong>, so profit after interest = 67 800 − 450 ={' '}
                  <strong>M67 350</strong>. Dividend = 5% × 60 000 = <strong>M3 000</strong>.
                </p>
              </AnswerBox>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">(d)</span>
          <div className="flex-1">
            <p>Give <strong>two</strong> features of debentures.</p>
            <div className="mt-2 pl-6 space-y-2">
              <NumberedLines number={1} />
              <NumberedLines number={2} />
            </div>
            <div className="text-right">[2]</div>

            {showAnswers && (
              <AnswerBox title="2 (d) — any two">
                <ul className="list-disc space-y-0.5 pl-4">
                  <li>They carry a fixed rate of interest, which must be paid whether or not the company makes a profit.</li>
                  <li>They are usually repaid at a specified future date.</li>
                  <li>Debenture holders are creditors of the company, not owners, so they have no voting rights.</li>
                  <li>They may be secured against specific assets of the company.</li>
                </ul>
              </AnswerBox>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">(e)</span>
          <div className="flex-1">
            <p>State <strong>two</strong> reasons for Seatla of having general reserve.</p>
            <div className="mt-2 pl-6 space-y-2">
              <NumberedLines number={1} />
              <NumberedLines number={2} />
            </div>
            <div className="text-right">[2]</div>
            <div className="mt-4 text-right font-bold">[Total: 18]</div>

            {showAnswers && (
              <AnswerBox title="2 (e) — any two">
                <ul className="list-disc space-y-0.5 pl-4">
                  <li>To strengthen the company’s financial position and provide a cushion against future losses.</li>
                  <li>To finance future expansion or replace non-current assets without borrowing.</li>
                  <li>To provide funds for redeeming debentures or other long-term commitments.</li>
                  <li>To help maintain a stable dividend policy in years when profits are low.</li>
                </ul>
              </AnswerBox>
            )}
          </div>
        </div>
      </PageShell>
    </>
  );
}
