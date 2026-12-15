'use client';

import {
  AnswerBox,
  AnswerLines,
  DualInlineAnswer,
  Frac,
  InlineAnswer,
  Mat2,
  PageNumber,
  PageShell,
  Vec,
  WorkingSpace,
} from '@/components/maths/ExamPaperShared';
import {
  CubeCuboidDiagram,
  DataBundlesGraphDiagram,
} from '@/components/maths/ExamDiagrams';

const CODE = '0178/03/M/J/26';

export function Paper3Part2({ showAnswers }: { showAnswers: boolean }) {
  return (
    <>
      {/* ============================ PAGE 8 ============================ */}
      <PageShell code={CODE}>
        <PageNumber n={8} />

        {/* Question 6(b) */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold" />
          <div className="flex-1">
            <div className="flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>
                  The diagrams show a cube of sides <em>a</em> cm and a cuboid of (5<em>a</em> + 8) cm
                  by 2<em>a</em> cm by (5<em>a</em> − 8) cm.
                </p>
                <p>48 cubes fit exactly into the cuboid.</p>

                <CubeCuboidDiagram />

                <p className="mt-2">Calculate the length of the cube.</p>
                <WorkingSpace height="h-36" />
                <InlineAnswer suffix="cm" marks={4} />
                {showAnswers && (
                  <AnswerBox title="6 (b)">
                    <p>Volume of cuboid = 48 × Volume of cube</p>
                    <p>(5<em>a</em> + 8)(2<em>a</em>)(5<em>a</em> − 8) = 48<em>a</em><sup>3</sup></p>
                    <p>Divide by <em>a</em> (<em>a</em> &gt; 0): 2(25<em>a</em><sup>2</sup> − 64) = 48<em>a</em><sup>2</sup></p>
                    <p>50<em>a</em><sup>2</sup> − 128 = 48<em>a</em><sup>2</sup> ⇒ 2<em>a</em><sup>2</sup> = 128 ⇒ <em>a</em><sup>2</sup> = 64 ⇒ <strong><em>a</em> = 8 cm</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 9 ============================ */}
      <PageShell code={CODE} turnOver>
        <PageNumber n={9} />

        {/* Question 7 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">7</span>
          <div className="flex-1">
            <div className="flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>Given 2<em>r</em> − 17 = 2<em>p</em> + 3,</p>
                <p>find the value of <em>r</em> − <em>p</em>.</p>
                <WorkingSpace height="h-16" />
                <InlineAnswer prefix={<span><em>r</em> − <em>p</em> =</span>} marks={2} />
                {showAnswers && (
                  <AnswerBox title="7 (a)">
                    <p>2<em>r</em> − 2<em>p</em> = 3 + 17 ⇒ 2(<em>r</em> − <em>p</em>) = 20 ⇒ <strong><em>r</em> − <em>p</em> = 10</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>Factorise fully.</p>
                <p className="mt-1">(<em>a</em> − <em>t</em>)<sup>2</sup> − 4</p>
                <WorkingSpace height="h-14" />
                <InlineAnswer marks={2} />
                {showAnswers && (
                  <AnswerBox title="7 (b)">
                    <p>Difference of two squares: <strong>(<em>a</em> − <em>t</em> − 2)(<em>a</em> − <em>t</em> + 2)</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(c)</span>
              <div className="flex-1">
                <p>360 cubes of 1 cm are arranged to make a cuboid.</p>
                <p>The largest base area of the cuboid is a perfect square.</p>
                <p className="mt-1">Find the smallest possible height of the cuboid.</p>
                <WorkingSpace height="h-20" />
                <InlineAnswer marks={3} />
                {showAnswers && (
                  <AnswerBox title="7 (c)">
                    <p>360 = 2<sup>3</sup> × 3<sup>2</sup> × 5 = 36 × 10 = 6<sup>2</sup> × 10.</p>
                    <p>Largest square base area = 6<sup>2</sup> = 36 cm<sup>2</sup>.</p>
                    <p>Smallest possible height = 360 ÷ 36 = <strong>10 cm</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(d)</span>
              <div className="flex-1">
                <p>Given 4<em>k</em> + 3<em>r</em><sup>2</sup> = 10, make <em>r</em><sup>2</sup> the subject of the formula.</p>
                <WorkingSpace height="h-14" />
                <InlineAnswer prefix={<span><em>r</em><sup>2</sup> =</span>} marks={2} />
                {showAnswers && (
                  <AnswerBox title="7 (d)">
                    <p>
                      3<em>r</em><sup>2</sup> = 10 − 4<em>k</em> ⇒{' '}
                      <strong><em>r</em><sup>2</sup> = <Frac num={<span>10 − 4<em>k</em></span>} den={3} /></strong>
                    </p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 10 ============================ */}
      <PageShell code={CODE}>
        <PageNumber n={10} />

        {/* Question 8 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">8</span>
          <div className="flex-1">
            <div className="flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>
                  f(<em>x</em>) = <Frac num={<span>2<em>x</em> − 7</span>} den={3} /> and g(<em>x</em>) = <em>x</em> − <Frac num={2} den={3} />
                </p>
                <p className="mt-2">Find</p>

                <div className="mt-2 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(i)</span>
                  <div className="flex-1">
                    <p>f(<Frac num={1} den={2} />),</p>
                    <WorkingSpace height="h-16" />
                    <InlineAnswer prefix={<span>f(<Frac num={1} den={2} />) =</span>} marks={2} />
                    {showAnswers && (
                      <AnswerBox title="8 (a)(i)">
                        <p>
                          f(<Frac num={1} den={2} />) = <Frac num="2(½) − 7" den={3} /> = <Frac num={-6} den={3} /> = <strong>−2</strong>
                        </p>
                      </AnswerBox>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(ii)</span>
                  <div className="flex-1">
                    <p><em>x</em> when f(<em>x</em>) = g(<em>x</em>).</p>
                    <WorkingSpace height="h-24" />
                    <InlineAnswer prefix={<span><em>x</em> =</span>} marks={3} />
                    {showAnswers && (
                      <AnswerBox title="8 (a)(ii)">
                        <p><Frac num={<span>2<em>x</em> − 7</span>} den={3} /> = <em>x</em> − <Frac num={2} den={3} /></p>
                        <p>Multiply by 3: 2<em>x</em> − 7 = 3<em>x</em> − 2 ⇒ <strong><em>x</em> = −5</strong></p>
                      </AnswerBox>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>Solve <em>x</em><sup>2</sup> + <em>x</em> = 132.</p>
                <WorkingSpace height="h-24" />
                <DualInlineAnswer leftLabel={<span><em>x</em> =</span>} rightLabel={<span><em>x</em> =</span>} marks={3} />
                {showAnswers && (
                  <AnswerBox title="8 (b)">
                    <p><em>x</em><sup>2</sup> + <em>x</em> − 132 = 0</p>
                    <p>(<em>x</em> + 12)(<em>x</em> − 11) = 0 ⇒ <strong><em>x</em> = −12</strong> or <strong><em>x</em> = 11</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 11 ============================ */}
      <PageShell code={CODE} turnOver>
        <PageNumber n={11} />

        {/* Question 9 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">9</span>
          <div className="flex-1">
            <div className="flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-6">
                  <span>
                    <span className="overline">PQ</span> = <Vec top={14} bottom={7} />
                  </span>
                  <span>
                    <span className="overline">PR</span> = <Vec top={-6} bottom={-3} />
                  </span>
                  <span>
                    <span className="overline">RS</span> = <Vec top={12} bottom={-5} />
                  </span>
                </div>
                <p className="mt-2">Find</p>

                <div className="mt-2 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(i)</span>
                  <div className="flex-1">
                    <p><span className="overline">QR</span>,</p>
                    <WorkingSpace height="h-14" />
                    <InlineAnswer marks={2} />
                    {showAnswers && (
                      <AnswerBox title="9 (a)(i)">
                        <p>
                          <span className="overline">QR</span> = −<span className="overline">PQ</span> + <span className="overline">PR</span> ={' '}
                          <Vec top={-14} bottom={-7} /> + <Vec top={-6} bottom={-3} /> = <strong><Vec top={-20} bottom={-10} /></strong>
                        </p>
                      </AnswerBox>
                    )}
                  </div>
                </div>

                <div className="mt-3 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(ii)</span>
                  <div className="flex-1">
                    <p>|<span className="overline">RS</span>|.</p>
                    <WorkingSpace height="h-14" />
                    <InlineAnswer suffix="units" marks={2} />
                    {showAnswers && (
                      <AnswerBox title="9 (a)(ii)">
                        <p>|<span className="overline">RS</span>| = √(12<sup>2</sup> + (−5)<sup>2</sup>) = √(144 + 25) = √169 = <strong>13 units</strong></p>
                      </AnswerBox>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>A triangle <em>QRS</em> has a base 22 units and the area of 110 units<sup>2</sup>.</p>
                <p className="mt-1">Find, in simplest form, the ratio of the height to the base.</p>
                <WorkingSpace height="h-20" />
                <InlineAnswer marks={3} />
                {showAnswers && (
                  <AnswerBox title="9 (b)">
                    <p><Frac num={1} den={2} /> × 22 × <em>h</em> = 110 ⇒ 11<em>h</em> = 110 ⇒ <em>h</em> = 10 units</p>
                    <p>Ratio height : base = 10 : 22 = <strong>5 : 11</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(c)</span>
              <div className="flex-1">
                <p>Work out.</p>
                <p className="mt-2">
                  <Mat2 a={1.2} b={0} c={-2.7} d={2.1} /> − <Mat2 a={-3.3} b={-0.5} c={2.4} d={0} />
                </p>
                <WorkingSpace height="h-14" />
                <InlineAnswer marks={2} />
                {showAnswers && (
                  <AnswerBox title="9 (c)">
                    <p><Mat2 a={4.5} b={0.5} c={-5.1} d={2.1} /></p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 12 ============================ */}
      <PageShell code={CODE}>
        <PageNumber n={12} />

        {/* Question 10 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">10</span>
          <div className="flex-1">
            <p>Two companies Re-Connector and Re-User sell data bundles.</p>
            <p>For Re-Connector, a customer must pay M150 for the service and is charged M5 per data bundle.</p>
            <p>For Re-User, a customer must pay M120 for the service and is charged M5.50 per data bundle.</p>
            <p>The graph represents the payments <em>M</em> and the number of bundles <em>n</em>.</p>

            <DataBundlesGraphDiagram />

            <div className="mt-2 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>Considering Re-Connector only, explain what M150 represents.</p>
                <AnswerLines count={2} marks={1} />
                {showAnswers && (
                  <AnswerBox title="10 (a)">
                    <p><strong>The fixed service / connection fee</strong> paid even when 0 data bundles are bought (the initial charge).</p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>Write the equations, in terms of <em>M</em> and <em>n</em>, used by the two companies.</p>
                <div className="mt-2 space-y-1">
                  <InlineAnswer prefix="Re-Connector company:" />
                  <InlineAnswer prefix="Re-User company:" marks={4} />
                </div>
                {showAnswers && (
                  <AnswerBox title="10 (b)">
                    <p>Re-Connector: <strong><em>M</em> = 150 + 5<em>n</em></strong></p>
                    <p>Re-User: <strong><em>M</em> = 120 + 5.5<em>n</em></strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(c)</span>
              <div className="flex-1">
                <p>Calculate the amount paid for 45 data bundles from Re-user.</p>
                <WorkingSpace height="h-12" />
                <InlineAnswer prefix="M" marks={2} />
                {showAnswers && (
                  <AnswerBox title="10 (c)">
                    <p><em>M</em> = 120 + 5.5(45) = 120 + 247.50 = <strong>M367.50</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(d)</span>
              <div className="flex-1">
                <p>Which company will be cheaper for a customer who wants to buy 66 data bundles. Justify.</p>
                <div className="mt-1 space-y-1.5">
                  <InlineAnswer prefix="company" alignRight={false} width="w-64" />
                  <InlineAnswer prefix="reason" alignRight={false} width="w-full" marks={2} />
                </div>
                {showAnswers && (
                  <AnswerBox title="10 (d)">
                    <p>Re-Connector: 150 + 5(66) = M480; Re-User: 120 + 5.5(66) = M483.</p>
                    <p>Company: <strong>Re-Connector</strong> — costs M480 instead of M483 (M3 cheaper; beyond 60 bundles Re-Connector is cheaper).</p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 13 ============================ */}
      <PageShell code={CODE} turnOver>
        <PageNumber n={13} />

        {/* Question 11 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">11</span>
          <div className="flex-1">
            <p>The table shows the salaries of football players.</p>

            <table className="my-4 w-full border-collapse border border-black text-center text-[12.5px]">
              <tbody>
                <tr>
                  <th className="border border-black px-2 py-1.5 text-left font-normal">salary (M)</th>
                  <td className="border border-black px-2 py-1.5">8 000</td>
                  <td className="border border-black px-2 py-1.5">12 000</td>
                  <td className="border border-black px-2 py-1.5">16 000</td>
                  <td className="border border-black px-2 py-1.5">20 500</td>
                  <td className="border border-black px-2 py-1.5">22 500</td>
                  <td className="border border-black px-2 py-1.5">28 500</td>
                </tr>
                <tr>
                  <th className="border border-black px-2 py-1.5 text-left font-normal">number of players</th>
                  <td className="border border-black px-2 py-1.5">5</td>
                  <td className="border border-black px-2 py-1.5">4</td>
                  <td className="border border-black px-2 py-1.5">6</td>
                  <td className="border border-black px-2 py-1.5">4</td>
                  <td className="border border-black px-2 py-1.5">2</td>
                  <td className="border border-black px-2 py-1.5">3</td>
                </tr>
              </tbody>
            </table>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>State the modal salary.</p>
                <InlineAnswer prefix="M" marks={1} />
                {showAnswers && (
                  <AnswerBox title="11 (a)">
                    <p>Highest frequency is 6 players ⇒ <strong>M16 000</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>Calculate</p>
                <div className="mt-2 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(i)</span>
                  <div className="flex-1">
                    <p>the total number of football players,</p>
                    <WorkingSpace height="h-12" />
                    <InlineAnswer marks={1} />
                    {showAnswers && (
                      <AnswerBox title="11 (b)(i)">
                        <p>5 + 4 + 6 + 4 + 2 + 3 = <strong>24</strong></p>
                      </AnswerBox>
                    )}
                  </div>
                </div>

                <div className="mt-3 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(ii)</span>
                  <div className="flex-1">
                    <p>the mean salary of players.</p>
                    <WorkingSpace height="h-24" />
                    <InlineAnswer marks={3} />
                    {showAnswers && (
                      <AnswerBox title="11 (b)(ii)">
                        <p>Total salaries = 5(8000) + 4(12000) + 6(16000) + 4(20500) + 2(22500) + 3(28500)</p>
                        <p>= 40 000 + 48 000 + 96 000 + 82 000 + 45 000 + 85 500 = M396 500</p>
                        <p>Mean = 396 500 ÷ 24 = M16 520.83 ≈ <strong>M16 500</strong> (3 s.f.)</p>
                      </AnswerBox>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(c)</span>
              <div className="flex-1">
                <p>A player is chosen at random.</p>
                <p>Calculate, in simplest form, the probability that</p>

                <div className="mt-2 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(i)</span>
                  <div className="flex-1">
                    <p>the player&apos;s salary is M8 000,</p>
                    <WorkingSpace height="h-12" />
                    <InlineAnswer marks={1} />
                    {showAnswers && (
                      <AnswerBox title="11 (c)(i)">
                        <p><strong><Frac num={5} den={24} /></strong></p>
                      </AnswerBox>
                    )}
                  </div>
                </div>

                <div className="mt-3 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(ii)</span>
                  <div className="flex-1">
                    <p>the player&apos;s salary is at least M20 000.</p>
                    <WorkingSpace height="h-20" />
                    <InlineAnswer marks={3} />
                    {showAnswers && (
                      <AnswerBox title="11 (c)(ii)">
                        <p>Players earning ≥ M20 000: 4 + 2 + 3 = 9</p>
                        <p>Probability = <Frac num={9} den={24} /> = <strong><Frac num={3} den={8} /></strong></p>
                      </AnswerBox>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 16 ============================ */}
      <PageShell code={CODE}>
        <PageNumber n={16} />
        <div className="flex flex-1 flex-col items-center justify-center py-24 text-center">
          <p className="font-sans text-sm font-bold tracking-wider">BLANK PAGE</p>
          <p className="no-print mt-3 max-w-md text-xs text-slate-500">
            Note: Pages 14 and 15 were omitted in the source PDF scan for 0178/03 May/June 2026
            (94 marks appear on pages 2–13).
          </p>
        </div>
        <p className="mt-auto border-t border-slate-200 pt-3 text-[10px] text-slate-600">
          Permission to reproduce items where third-party owned material protected by copyright is included has been sought and cleared where possible. Every reasonable effort has been made by the publisher (ECoL) to trace copyright holders, but if any items requiring clearance have unwittingly been included, the publisher will be pleased to make amends at the earliest possible opportunity.
        </p>
      </PageShell>
    </>
  );
}
