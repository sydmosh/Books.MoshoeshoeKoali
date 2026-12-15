'use client';

import {
  AnswerBox,
  AngleHat,
  DualInlineAnswer,
  Frac,
  InlineAnswer,
  PageNumber,
  PageShell,
  Sqrt,
  WorkingSpace,
} from '@/components/maths/ExamPaperShared';
import {
  ParabolaGridDiagram,
  QuadABCDTrigDiagram,
} from '@/components/maths/ExamDiagrams';

const CODE = '0178/04/M/J/26';

export function Paper4Part3({ showAnswers }: { showAnswers: boolean }) {
  return (
    <>
      {/* ============================ PAGE 13 ============================ */}
      <PageShell code={CODE} turnOver>
        <PageNumber n={13} />

        {/* Question 11 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">11</span>
          <div className="flex-1">
            <p>The diagram shows quadrilateral <em>ABCD</em> with a diagonal <em>BD</em>.</p>
            <p>
              <em>AD</em> = 75 m, <em>BC</em> = 62 m, <em>BD</em> = 56 m, <AngleHat letters="ADB" /> = 90° and{' '}
              <AngleHat letters="BDC" /> = 46°.
            </p>

            <QuadABCDTrigDiagram />

            <div className="mt-2 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>Calculate</p>

                <div className="mt-2 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(i)</span>
                  <div className="flex-1">
                    <p>the length of <em>AB</em>,</p>
                    <WorkingSpace height="h-20" />
                    <InlineAnswer suffix="m" marks={2} />
                    {showAnswers && (
                      <AnswerBox title="11 (a)(i)">
                        <p>
                          <em>AB</em> = <Sqrt>75² + 56²</Sqrt> = <Sqrt>5625 + 3136</Sqrt> = <Sqrt>8761</Sqrt> ={' '}
                          93.600… m ≈ <strong>93.6 m</strong> (3 s.f.)
                        </p>
                      </AnswerBox>
                    )}
                  </div>
                </div>

                <div className="mt-3 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(ii)</span>
                  <div className="flex-1">
                    <p>the size of angle <AngleHat letters="BCD" />.</p>
                    <WorkingSpace height="h-24" />
                    <InlineAnswer suffix="°" marks={3} />
                    {showAnswers && (
                      <AnswerBox title="11 (a)(ii)">
                        <p>
                          By the Sine Rule in △<em>BDC</em>:{' '}
                          <Frac num={<span>sin <AngleHat letters="BCD" /></span>} den={56} /> ={' '}
                          <Frac num="sin 46°" den={62} />
                        </p>
                        <p>
                          sin <AngleHat letters="BCD" /> = <Frac num="56 sin 46°" den={62} /> ≈ 0.64973 ⇒{' '}
                          <AngleHat letters="BCD" /> = 40.52° ≈ <strong>40.5°</strong> (1 d.p.)
                        </p>
                      </AnswerBox>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>Calculate the shortest distance from <em>D</em> to <em>AB</em>.</p>
                <WorkingSpace height="h-24" />
                <InlineAnswer suffix="m" marks={4} />
                {showAnswers && (
                  <AnswerBox title="11 (b)">
                    <p>Area of △<em>ADB</em> = <Frac num={1} den={2} /> × 75 × 56 = 2100 m<sup>2</sup></p>
                    <p>Also Area = <Frac num={1} den={2} /> × <em>AB</em> × <em>h</em></p>
                    <p>
                      <em>h</em> = <Frac num="2 × 2100" den="93.600" /> = 44.87… m ≈ <strong>44.9 m</strong> (3 s.f.)
                    </p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 14 ============================ */}
      <PageShell code={CODE}>
        <PageNumber n={14} />

        {/* Question 12 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">12</span>
          <div className="flex-1">
            <p>
              f(<em>x</em>) = 3<em>x</em> − 1, g(<em>x</em>) = <em>x</em><sup>2</sup> − 1 and h(<em>x</em>) = 3<sup><em>x</em></sup>
            </p>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>Find</p>

                <div className="mt-2 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(i)</span>
                  <div className="flex-1">
                    <p>h(2),</p>
                    <InlineAnswer prefix="h(2) =" marks={1} />
                    {showAnswers && (
                      <AnswerBox title="12 (a)(i)">
                        <p>h(2) = 3<sup>2</sup> = <strong>9</strong></p>
                      </AnswerBox>
                    )}
                  </div>
                </div>

                <div className="mt-3 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(ii)</span>
                  <div className="flex-1">
                    <p>f<sup>−1</sup>(<em>x</em>),</p>
                    <WorkingSpace height="h-16" />
                    <InlineAnswer prefix={<span>f<sup>−1</sup>(<em>x</em>) =</span>} marks={2} />
                    {showAnswers && (
                      <AnswerBox title="12 (a)(ii)">
                        <p><em>y</em> = 3<em>x</em> − 1 ⇒ 3<em>x</em> = <em>y</em> + 1 ⇒ <strong>f<sup>−1</sup>(<em>x</em>) = <Frac num={<span><em>x</em> + 1</span>} den={3} /></strong></p>
                      </AnswerBox>
                    )}
                  </div>
                </div>

                <div className="mt-3 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(iii)</span>
                  <div className="flex-1">
                    <p>fg(<em>x</em>) in its simplest form.</p>
                    <WorkingSpace height="h-16" />
                    <InlineAnswer marks={2} />
                    {showAnswers && (
                      <AnswerBox title="12 (a)(iii)">
                        <p>f(<em>x</em><sup>2</sup> − 1) = 3(<em>x</em><sup>2</sup> − 1) − 1 = 3<em>x</em><sup>2</sup> − 3 − 1 = <strong>3<em>x</em><sup>2</sup> − 4</strong></p>
                      </AnswerBox>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>Find the value of <em>x</em> when</p>

                <div className="mt-2 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(i)</span>
                  <div className="flex-1">
                    <p>h(<em>x</em>) = 81,</p>
                    <WorkingSpace height="h-16" />
                    <InlineAnswer prefix={<span><em>x</em> =</span>} marks={2} />
                    {showAnswers && (
                      <AnswerBox title="12 (b)(i)">
                        <p>3<sup><em>x</em></sup> = 81 = 3<sup>4</sup> ⇒ <strong><em>x</em> = 4</strong></p>
                      </AnswerBox>
                    )}
                  </div>
                </div>

                <div className="mt-3 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(ii)</span>
                  <div className="flex-1">
                    <p>g(<em>x</em>) = f(<em>x</em>).</p>
                    <WorkingSpace height="h-20" />
                    <DualInlineAnswer leftLabel={<span><em>x</em> =</span>} rightLabel={<span><em>x</em> =</span>} marks={3} />
                    {showAnswers && (
                      <AnswerBox title="12 (b)(ii)">
                        <p><em>x</em><sup>2</sup> − 1 = 3<em>x</em> − 1 ⇒ <em>x</em><sup>2</sup> − 3<em>x</em> = 0 ⇒ <em>x</em>(<em>x</em> − 3) = 0</p>
                        <p><strong><em>x</em> = 0</strong> or <strong><em>x</em> = 3</strong></p>
                      </AnswerBox>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 15 ============================ */}
      <PageShell code={CODE} turnOver>
        <PageNumber n={15} />

        {/* Question 13 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">13</span>
          <div className="flex-1">
            <p>A tractor uses 6 litres of diesel to plough the first field of <em>x</em> hectares.</p>
            <p className="mt-1">
              The rate of diesel consumption by the tractor is <Frac num={6} den="x" /> litres per hectare.
            </p>
            <p className="mt-1">The tractor uses 8 litres of diesel to plough the second field of (<em>x</em> + 20) hectares.</p>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>Write an expression, in terms of <em>x</em>, for the rate of use of diesel on the second field.</p>
                <WorkingSpace height="h-12" />
                <InlineAnswer suffix="litres per hectare" marks={1} />
                {showAnswers && (
                  <AnswerBox title="13 (a)">
                    <p><strong><Frac num={8} den={<span><em>x</em> + 20</span>} /></strong> litres per hectare</p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>
                  The rate of diesel consumption by the tractor in the second field was 1.5 litres per
                  hectare less than in the first field.
                </p>
                <p className="mt-1">Form an equation in <em>x</em> and show that it simplifies to 3<em>x</em><sup>2</sup> + 64<em>x</em> − 240 = 0.</p>
                <WorkingSpace height="h-32" />
                <div className="text-right">[3]</div>
                {showAnswers && (
                  <AnswerBox title="13 (b)">
                    <p>
                      <Frac num={6} den="x" /> − <Frac num={8} den={<span><em>x</em> + 20</span>} /> = 1.5 = <Frac num={3} den={2} />
                    </p>
                    <p>Multiply by 2<em>x</em>(<em>x</em> + 20): 12(<em>x</em> + 20) − 16<em>x</em> = 3<em>x</em>(<em>x</em> + 20)</p>
                    <p>−4<em>x</em> + 240 = 3<em>x</em><sup>2</sup> + 60<em>x</em> ⇒ <strong>3<em>x</em><sup>2</sup> + 64<em>x</em> − 240 = 0</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(c)</span>
              <div className="flex-1">
                <p>Solve the equation 3<em>x</em><sup>2</sup> + 64<em>x</em> − 240 = 0.</p>
                <WorkingSpace height="h-28" />
                <DualInlineAnswer leftLabel={<span><em>x</em> =</span>} rightLabel={<span><em>x</em> =</span>} marks={4} />
                {showAnswers && (
                  <AnswerBox title="13 (c)">
                    <p>
                      <em>x</em> = <Frac num={<span>−64 ± <Sqrt>64² − 4(3)(−240)</Sqrt></span>} den={6} /> ={' '}
                      <Frac num={<span>−64 ± <Sqrt>6976</Sqrt></span>} den={6} />
                    </p>
                    <p><strong><em>x</em> = 3.25</strong> or <strong><em>x</em> = −24.6</strong> (3 s.f.)</p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(d)</span>
              <div className="flex-1">
                <p>Find the rate of use of diesel by the tractor on the first field.</p>
                <WorkingSpace height="h-14" />
                <InlineAnswer suffix="litres per hectare" marks={1} />
                {showAnswers && (
                  <AnswerBox title="13 (d)">
                    <p>Since area <em>x</em> &gt; 0, <em>x</em> ≈ 3.2537 hectares.</p>
                    <p>
                      Rate = <Frac num={6} den={3.2537} /> ≈ <strong>1.84 litres per hectare</strong> (or 1.85 using 3.25)
                    </p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 16 ============================ */}
      <PageShell code={CODE}>
        <PageNumber n={16} />

        {/* Question 14 (a)-(c) */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">14</span>
          <div className="flex-1">
            <p>The table shows the corresponding values of <em>x</em> and <em>y</em> for <em>y</em> = <em>x</em><sup>2</sup> − 2<em>x</em> + 3.</p>

            <table className="my-3 w-full border-collapse border border-black text-center text-[12px]">
              <tbody>
                <tr>
                  <th className="border border-black px-2 py-1.5 italic font-normal">x</th>
                  {['−2', '−1.5', '−1', '−0.5', '0', '0.5', '1', '1.5', '2', '3'].map((v) => (
                    <td key={v} className="border border-black px-1.5 py-1.5">{v}</td>
                  ))}
                </tr>
                <tr>
                  <th className="border border-black px-2 py-1.5 italic font-normal">y</th>
                  <td className="border border-black px-1.5 py-1.5">11</td>
                  <td className={`border border-black px-1.5 py-1.5 font-bold ${showAnswers ? 'bg-emerald-50 text-emerald-700' : ''}`}>
                    {showAnswers ? '8.25' : ''}
                  </td>
                  <td className="border border-black px-1.5 py-1.5">6</td>
                  <td className={`border border-black px-1.5 py-1.5 font-bold ${showAnswers ? 'bg-emerald-50 text-emerald-700' : ''}`}>
                    {showAnswers ? '4.25' : ''}
                  </td>
                  <td className="border border-black px-1.5 py-1.5">3</td>
                  <td className="border border-black px-1.5 py-1.5">2.3</td>
                  <td className="border border-black px-1.5 py-1.5">2</td>
                  <td className="border border-black px-1.5 py-1.5">2.3</td>
                  <td className="border border-black px-1.5 py-1.5">3</td>
                  <td className="border border-black px-1.5 py-1.5">6</td>
                </tr>
              </tbody>
            </table>

            <div className="mt-2 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1 flex items-baseline justify-between gap-2">
                <p>Complete the table.</p>
                <span>[2]</span>
              </div>
            </div>

            <div className="mt-2 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <p>Draw the graph of <em>y</em> = <em>x</em><sup>2</sup> − 2<em>x</em> + 3 for −2 ≤ <em>x</em> ≤ 3.</p>
                  <span>[3]</span>
                </div>
                <ParabolaGridDiagram showAnswers={showAnswers} />
              </div>
            </div>

            <div className="mt-2 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(c)</span>
              <div className="flex-1">
                <p>Use the graph to find the minimum value of <em>y</em> = <em>x</em><sup>2</sup> − 2<em>x</em> + 3.</p>
                <InlineAnswer marks={1} />
                {showAnswers && (
                  <AnswerBox title="14 (a)–(c)">
                    <p><strong>(a)</strong> At <em>x</em> = −1.5: <strong>8.25</strong> (or 8.3); at <em>x</em> = −0.5: <strong>4.25</strong> (or 4.3).</p>
                    <p><strong>(b)</strong> Smooth U-shaped parabola plotted through all points in green.</p>
                    <p><strong>(c)</strong> Minimum value of <em>y</em> is <strong>2</strong> (at <em>x</em> = 1).</p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 17 ============================ */}
      <PageShell code={CODE} turnOver>
        <PageNumber n={17} />

        {/* Question 14 (d)-(e) */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold" />
          <div className="flex-1">
            <div className="flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(d)</span>
              <div className="flex-1">
                <p>By drawing a tangent, estimate the gradient of the curve at <em>x</em> = 1.5.</p>
                <WorkingSpace height="h-32" />
                <InlineAnswer marks={3} />
                {showAnswers && (
                  <AnswerBox title="14 (d)">
                    <p>Draw tangent to the curve at (1.5, 2.25) (shown in blue on page 16 grid).</p>
                    <p>Gradient ≈ <Frac num="rise" den="run" /> = <strong>1</strong> (accept 0.8 to 1.2).</p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-6 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(e)</span>
              <div className="flex-1">
                <p>
                  By drawing a suitable line, solve the equation <em>x</em><sup>2</sup> − 2<em>x</em> + 1 ={' '}
                  <Frac num={2} den={3} /><em>x</em> + 6
                </p>
                <WorkingSpace height="h-36" />
                <InlineAnswer prefix={<span><em>x</em> =</span>} marks={3} />
                {showAnswers && (
                  <AnswerBox title="14 (e)">
                    <p>Add 2 to both sides to match <em>y</em> = <em>x</em><sup>2</sup> − 2<em>x</em> + 3:</p>
                    <p><em>x</em><sup>2</sup> − 2<em>x</em> + 3 = <Frac num={2} den={3} /><em>x</em> + 8</p>
                    <p>Draw the straight line <strong><em>y</em> = <Frac num={2} den={3} /><em>x</em> + 8</strong> (passing through (0, 8) and (3, 10), shown in red on page 16 grid).</p>
                    <p>Intersection within −2 ≤ <em>x</em> ≤ 3: <strong><em>x</em> ≈ −1.27</strong> (accept −1.2 to −1.35).</p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 20 (Blank Page) ============================ */}
      <PageShell code={CODE}>
        <PageNumber n={20} />
        <div className="flex flex-1 flex-col items-center justify-center py-24 text-center">
          <p className="font-sans text-sm font-bold tracking-wider">BLANK PAGE</p>
          <p className="no-print mt-2 text-xs text-slate-500">Pages 18–20 in the printed booklet are blank pages.</p>
        </div>
        <p className="mt-auto border-t border-slate-200 pt-3 text-[10px] text-slate-600">
          Permission to reproduce items where third-party owned material protected by copyright is included has been sought and cleared where possible. Every reasonable effort has been made by the publisher (ECoL) to trace copyright holders, but if any items requiring clearance have unwittingly been included, the publisher will be pleased to make amends at the earliest possible opportunity.
        </p>
      </PageShell>
    </>
  );
}
