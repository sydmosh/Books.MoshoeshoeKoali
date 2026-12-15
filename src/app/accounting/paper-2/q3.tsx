'use client';

import {
  AnswerBox,
  AnswerLines,
  ExamFooter,
  Ledger,
  NumberedLines,
  PageNumber,
  PageShell,
} from './shared';

export function QuestionThree({ showAnswers }: { showAnswers: boolean }) {
  return (
    <>
      {/* ============================ PAGE 8 ============================ */}
      <PageShell footer={<ExamFooter />}>
        <PageNumber n={8} />

        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">3</span>
          <div className="flex-1">
            <p>Thabang maintains a provision for doubtful debts at 3% of trade receivables.</p>

            <p className="mt-3">
              On 1 October 2024 the provision for doubtful debts account had a credit balance of M1
              410.
            </p>

            <p className="mt-3">
              On 30 September 2025 trade receivables amounting to M41 300, before a bad debt of M300
              for Thabang was written off.
            </p>

            <div className="mt-4">
              <p>
                <span className="mr-2 font-bold">(a)</span>Explain the following terms:
              </p>

              <div className="mt-3 flex gap-2">
                <span className="font-bold">(i)</span>
                <div className="flex-1">
                  <p>Bad debts</p>
                  <AnswerLines count={2} />
                  <div className="text-right">[1]</div>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <span className="font-bold">(ii)</span>
                <div className="flex-1">
                  <p>Bad debts recovered</p>
                  <AnswerLines count={2} />
                  <div className="text-right">[1]</div>
                </div>
              </div>

              {showAnswers && (
                <AnswerBox title="3 (a)(i)–(ii)">
                  <p>
                    <strong>(i) Bad debts:</strong> amounts owed by credit customers that are
                    considered irrecoverable. They are written off as an expense in the income
                    statement and removed from trade receivables.
                  </p>
                  <p>
                    <strong>(ii) Bad debts recovered:</strong> money later received from a customer
                    whose debt had already been written off as bad. It is treated as income (or a
                    reduction of bad debts) in the income statement.
                  </p>
                </AnswerBox>
              )}
            </div>

            <div className="mt-5 flex gap-2">
              <span className="font-bold">(iii)</span>
              <div className="flex-1">
                <p>
                  Write up the provision for doubtful debts account as it would appear in Thabang’s
                  ledger. Bring down the balance on 1 October 2025.
                </p>
                <div className="mt-2 text-center font-bold">Provision for doubtful debts account</div>
                <div className="mt-2">
                  <AnswerLines count={10} />
                </div>
                <div className="text-right">[4]</div>

                {showAnswers && (
                  <AnswerBox title="3 (a)(iii)">
                    <p className="text-[11.5px]">
                      Trade receivables after the bad debt = 41 300 − 300 = 41 000. Required
                      provision = 3% × 41 000 = <strong>M1 230</strong>. The provision falls from
                      M1 410 to M1 230, so the M180 decrease is credited to the income statement.
                    </p>
                    <Ledger
                      title="Provision for doubtful debts account"
                      dr={[
                        { date: '30 Sept 2025', details: 'Income statement (decrease in provision)', amount: '180' },
                        { date: '30 Sept 2025', details: 'Balance c/d', amount: '1 230' },
                      ]}
                      cr={[
                        { date: '1 Oct 2024', details: 'Balance b/d', amount: '1 410' },
                      ]}
                      drTotal="1 410"
                      crTotal="1 410"
                      broughtDown={[
                        { cr: { date: '1 Oct 2025', details: 'Balance b/d', amount: '1 230' } },
                      ]}
                    />
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 9 ============================ */}
      <PageShell footer={<ExamFooter turnOver />}>
        <PageNumber n={9} />

        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">(iv)</span>
          <div className="flex-1">
            <p>
              Explain how Thabang is applying each of the following accounting principles for
              maintaining a provision for doubtful debts.
            </p>

            <div className="mt-3 space-y-4 pl-4">
              <div>
                <p>1. Prudence</p>
                <AnswerLines count={3} />
                <div className="text-right">[2]</div>
              </div>
              <div>
                <p>2. Matching (Accruals)</p>
                <AnswerLines count={3} />
                <div className="text-right">[2]</div>
              </div>
            </div>

            {showAnswers && (
              <AnswerBox title="3 (a)(iv)">
                <p>
                  <strong>Prudence:</strong> Thabang recognises the possibility that some
                  receivables may not pay, and makes a provision for the expected loss in the current
                  year rather than waiting until the debts are definitely bad. This avoids
                  overstating assets and profit.
                </p>
                <p>
                  <strong>Matching (accruals):</strong> the expected bad-debt expense is matched
                  against the revenue of the same accounting period in which the credit sales were
                  made, through the provision. This gives a more accurate profit for the year.
                </p>
              </AnswerBox>
            )}

            <p className="mt-6">
              Thabang’s trial balance failed to agree. Total on the debit column, M12 900 and the
              credit column M10 600 respectively.
            </p>

            <p className="mt-3">The following errors were revealed:</p>
            <ol className="mt-1 list-decimal space-y-1 pl-8">
              <li>Sales journal was undercast by M1 800.</li>
              <li>Discount received, M400, was debited in the discount allowed account.</li>
              <li>Goods taken for private use M300 were only recorded in the purchases account.</li>
            </ol>

            <div className="mt-5">
              <p>
                <span className="mr-2 font-bold">(b)</span>Prepare suspense account and total the
                account to clear the trial balance difference.
              </p>
              <div className="mt-2 text-center font-bold">
                Thabang
                <br />
                Suspense account
              </div>
              <div className="mt-2">
                <AnswerLines count={8} />
              </div>
              <div className="text-right">[4]</div>

              {showAnswers && (
                <AnswerBox title="3 (b)">
                  <p className="text-[11.5px]">
                    The debit column exceeds the credit column by 2 300, so the suspense account
                    starts with a <strong>credit balance of M2 300</strong>.
                  </p>
                  <Ledger
                    title="Thabang — Suspense account"
                    dr={[
                      { details: 'Sales (sales journal undercast)', amount: '1 800' },
                      { details: 'Discount allowed (wrong debit)', amount: '400' },
                      { details: 'Discount received (omitted credit)', amount: '400' },
                    ]}
                    cr={[
                      { details: 'Difference in trial balance', amount: '2 300' },
                      { details: 'Purchases (goods for private use)', amount: '300' },
                    ]}
                    drTotal="2 600"
                    crTotal="2 600"
                  />
                  <p className="text-[11.5px]">
                    <strong>Corrections:</strong> Dr suspense 1 800 / Cr sales 1 800 for the
                    undercast sales journal. The discount error affects both sides of the discount
                    accounts, so Dr suspense 800, Cr discount allowed 400 and Cr discount received
                    400. The goods taken by the owner need the missing credit, so Dr drawings 300 /
                    Cr suspense 300.
                  </p>
                </AnswerBox>
              )}
            </div>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 10 ============================ */}
      <PageShell footer={<ExamFooter />}>
        <PageNumber n={10} />

        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="font-bold">(c)</span>
          <div className="flex-1">
            <p>Define <strong>two</strong> errors that cannot be revealed by a trial balance.</p>

            <div className="mt-4 space-y-5 pl-6">
              <div>
                <NumberedLines number={1} lines={3} />
                <div className="text-right">[2]</div>
              </div>
              <div>
                <NumberedLines number={2} lines={3} />
                <div className="text-right">[2]</div>
              </div>
            </div>

            <div className="mt-4 text-right font-bold">[Total: 18]</div>

            {showAnswers && (
              <AnswerBox title="3 (c) — any two">
                <ul className="list-disc space-y-0.5 pl-4">
                  <li><strong>Error of principle:</strong> capital expenditure is treated as revenue expenditure (or the reverse), e.g. repairs to a motor vehicle debited to the motor vehicle account.</li>
                  <li><strong>Error of commission:</strong> an entry is made in the wrong account of the same class, e.g. a sale to A credited to B’s account.</li>
                  <li><strong>Error of original entry:</strong> the wrong amount is entered in both the debit and credit accounts.</li>
                  <li><strong>Error of omission:</strong> a transaction is completely left out of the books.</li>
                  <li><strong>Compensating errors:</strong> two errors of equal amount on opposite sides cancel each other out.</li>
                  <li><strong>Complete reversal of entries:</strong> the debit and credit entries are made the wrong way round.</li>
                </ul>
              </AnswerBox>
            )}
          </div>
        </div>
      </PageShell>
    </>
  );
}
