'use client';

import {
  AnswerBox,
  Frac,
  InlineAnswer,
  Mat2,
  PageNumber,
  PageShell,
  WorkingSpace,
} from '@/components/maths/ExamPaperShared';
import {
  BarChartCardsDiagram,
  LineOPAngleDiagram,
  ParallelLinesReflexDiagram,
  TBlockCuboidsDiagram,
  TriangleARotationGrid,
} from '@/components/maths/ExamDiagrams';

const CODE = '0178/01/M/J/26';

export function Paper1Part2({ showAnswers }: { showAnswers: boolean }) {
  return (
    <>
      {/* ============================ PAGE 7 ============================ */}
      <PageShell code={CODE} turnOver>
        <PageNumber n={7} />

        {/* Question 12 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">12</span>
          <div className="flex-1">
            <p>Solve the simultaneous equations.</p>
            <div className="mt-2 space-y-1 pl-4 font-serif text-[14px]">
              <p>2<em>a</em> + 3<em>b</em> = 3</p>
              <p>
                <em>a</em> = <Frac num={<span>3<em>b</em> − 15</span>} den={2} />
              </p>
            </div>
            <WorkingSpace height="h-24" />
            <div className="space-y-1">
              <InlineAnswer prefix={<span><em>a</em> =</span>} />
              <InlineAnswer prefix={<span><em>b</em> =</span>} marks={3} />
            </div>
            {showAnswers && (
              <AnswerBox title="12">
                <p>From the second equation, 2<em>a</em> = 3<em>b</em> − 15.</p>
                <p>Substitute into the first: (3<em>b</em> − 15) + 3<em>b</em> = 3 ⇒ 6<em>b</em> = 18 ⇒ <strong><em>b</em> = 3</strong></p>
                <p>
                  Then <em>a</em> = <Frac num="3(3) − 15" den={2} /> = <Frac num={-6} den={2} /> = <strong>−3</strong>
                </p>
              </AnswerBox>
            )}
          </div>
        </div>

        {/* Question 13 */}
        <div className="mt-5 flex items-start gap-3 border-t border-slate-200 pt-4 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">13</span>
          <div className="flex-1">
            <p>In the diagram, lines <em>FB</em> and <em>DE</em> are parallel.</p>
            <p>Angle <em>ABF</em> = 30° and angle <em>ACD</em> = 55°.</p>

            <ParallelLinesReflexDiagram />

            <p className="mt-2">Calculate the size of reflex angle <em>EDC</em>.</p>
            <WorkingSpace height="h-14" />
            <InlineAnswer suffix="°" marks={2} />
            {showAnswers && (
              <AnswerBox title="13">
                <p>Draw a line <em>CX</em> through <em>C</em> parallel to <em>FB</em> and <em>DE</em> (pointing towards the left).</p>
                <p>Since <em>ABC</em> is a straight line, ∠<em>BCX</em> = ∠<em>ABF</em> = 30° (corresponding angles).</p>
                <p>Therefore ∠<em>XCD</em> = 55° − 30° = 25°.</p>
                <p>Acute ∠<em>EDC</em> = ∠<em>XCD</em> = 25° (alternate angles).</p>
                <p>Reflex angle <em>EDC</em> = 360° − 25° = <strong>335°</strong></p>
              </AnswerBox>
            )}
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 8 ============================ */}
      <PageShell code={CODE}>
        <PageNumber n={8} />

        {/* Question 14 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">14</span>
          <div className="flex-1">
            <p>The diagram shows a block made up of cuboids.</p>
            <p>The dimensions are as shown.</p>

            <TBlockCuboidsDiagram />

            <p className="mt-2">Calculate</p>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>the area of the shaded region,</p>
                <WorkingSpace height="h-16" />
                <InlineAnswer suffix="cm²" marks={2} />
                {showAnswers && (
                  <AnswerBox title="14 (a)">
                    <p>Top horizontal rectangle: 11 × 3 = 33 cm<sup>2</sup></p>
                    <p>Vertical stem height = 10 − 3 = 7 cm; area = 3 × 7 = 21 cm<sup>2</sup></p>
                    <p>Total shaded area = 33 + 21 = <strong>54 cm<sup>2</sup></strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>the volume of the shape.</p>
                <WorkingSpace height="h-14" />
                <InlineAnswer suffix="cm³" marks={1} />
                {showAnswers && (
                  <AnswerBox title="14 (b)">
                    <p>Volume = cross-sectional area × length = 54 × 20 = <strong>1080 cm<sup>3</sup></strong></p>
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

        {/* Question 15 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">15</span>
          <div className="flex-1">
            <p>The grid shows triangle <em>A</em>.</p>

            <TriangleARotationGrid showAnswers={showAnswers} />

            <div className="flex items-baseline justify-between gap-2">
              <p>Draw the image of <em>A</em> after rotation, centre (2, 0) through anticlockwise 90°.</p>
              <span className="shrink-0">[2]</span>
            </div>

            {showAnswers && (
              <AnswerBox title="15">
                <p>Using 90° anticlockwise rotation around (2, 0): (<em>x</em>, <em>y</em>) → (2 − <em>y</em>, <em>x</em> − 2)</p>
                <p>(3, 2) → <strong>(0, 1)</strong>, (3, 4) → <strong>(−2, 1)</strong>, (6, 1) → <strong>(1, 4)</strong></p>
                <p>The rotated triangle <em>A&apos;</em> is drawn in green on the grid above.</p>
              </AnswerBox>
            )}
          </div>
        </div>

        {/* Question 16 */}
        <div className="mt-5 flex items-start gap-3 border-t border-slate-200 pt-4 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">16</span>
          <div className="flex-1">
            <p>The diagram shows line <em>OP</em>.</p>

            <LineOPAngleDiagram />

            <p>Find</p>
            <div className="mt-2 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>the length of line <em>OP</em>,</p>
                <InlineAnswer suffix="units" marks={2} />
                {showAnswers && (
                  <AnswerBox title="16 (a)">
                    <p><em>OP</em> = √(8<sup>2</sup> + 15<sup>2</sup>) = √(64 + 225) = √289 = <strong>17 units</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-2 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>the value of tan <em>θ</em>.</p>
                <InlineAnswer marks={1} />
                {showAnswers && (
                  <AnswerBox title="16 (b)">
                    <p>
                      tan <em>θ</em> = <Frac num="opposite" den="adjacent" /> = <strong><Frac num={15} den={8} /></strong> (or <strong>1.875</strong>)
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

        {/* Question 17 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">17</span>
          <div className="flex-1">
            <p>
              Given <Frac num={<span><em>x</em> + 2</span>} den={3} /> +{' '}
              <Frac num={<span><em>x</em> + <em>B</em></span>} den={2} /> ={' '}
              <Frac num={<span>5<em>x</em> + 13</span>} den={6} />,
            </p>
            <p className="mt-2">find the value of <em>B</em>.</p>
            <WorkingSpace height="h-28" />
            <InlineAnswer prefix={<span><em>B</em> =</span>} marks={3} />
            {showAnswers && (
              <AnswerBox title="17">
                <p>Multiply through by 6: 2(<em>x</em> + 2) + 3(<em>x</em> + <em>B</em>) = 5<em>x</em> + 13</p>
                <p>2<em>x</em> + 4 + 3<em>x</em> + 3<em>B</em> = 5<em>x</em> + 13</p>
                <p>5<em>x</em> + 4 + 3<em>B</em> = 5<em>x</em> + 13 ⇒ 4 + 3<em>B</em> = 13 ⇒ 3<em>B</em> = 9 ⇒ <strong><em>B</em> = 3</strong></p>
              </AnswerBox>
            )}
          </div>
        </div>

        {/* Question 18 */}
        <div className="mt-6 flex items-start gap-3 border-t border-slate-200 pt-4 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">18</span>
          <div className="flex-1">
            <p>
              <strong>A</strong> = <Mat2 a={2} b={3} c={1} d={-5} /> and{' '}
              <strong>B</strong> = <Mat2 a={1} b={-4} c={1} d={5} />
            </p>
            <p className="mt-3">Find the value of</p>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>2<strong>A</strong>,</p>
                <InlineAnswer marks={1} />
                {showAnswers && (
                  <AnswerBox title="18 (a)">
                    <p>2<strong>A</strong> = <Mat2 a={4} b={6} c={2} d={-10} /></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p><strong>A</strong> + <strong>B</strong>.</p>
                <WorkingSpace height="h-16" />
                <InlineAnswer marks={2} />
                {showAnswers && (
                  <AnswerBox title="18 (b)">
                    <p>
                      <strong>A</strong> + <strong>B</strong> ={' '}
                      <Mat2 a="2 + 1" b="3 + (−4)" c="1 + 1" d="−5 + 5" /> ={' '}
                      <Mat2 a={3} b={-1} c={2} d={0} />
                    </p>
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

        {/* Question 19 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">19</span>
          <div className="flex-1">
            <p>The frequency table shows the temperature of items in a refrigerator.</p>

            <table className="my-4 w-full max-w-md border-collapse border border-black text-center text-[13px]">
              <tbody>
                <tr>
                  <th className="border border-black px-3 py-1.5 text-left font-bold">temperature °C</th>
                  <td className="border border-black px-4 py-1.5">−1</td>
                  <td className="border border-black px-4 py-1.5">0</td>
                  <td className="border border-black px-4 py-1.5">1</td>
                  <td className="border border-black px-4 py-1.5">2</td>
                </tr>
                <tr>
                  <th className="border border-black px-3 py-1.5 text-left font-bold">frequency</th>
                  <td className="border border-black px-4 py-1.5">6</td>
                  <td className="border border-black px-4 py-1.5">3</td>
                  <td className="border border-black px-4 py-1.5">7</td>
                  <td className="border border-black px-4 py-1.5">4</td>
                </tr>
              </tbody>
            </table>

            <p>Find</p>

            <div className="mt-2 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>the range,</p>
                <InlineAnswer marks={1} />
                {showAnswers && (
                  <AnswerBox title="19 (a)">
                    <p>Range = 2 − (−1) = <strong>3 °C</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>the mean temperature.</p>
                <WorkingSpace height="h-24" />
                <InlineAnswer suffix="°" marks={2} />
                {showAnswers && (
                  <AnswerBox title="19 (b)">
                    <p>Total frequency = 6 + 3 + 7 + 4 = 20</p>
                    <p>Sum = (−1)(6) + (0)(3) + (1)(7) + (2)(4) = −6 + 0 + 7 + 8 = 9</p>
                    <p>Mean = <Frac num={9} den={20} /> = <strong>0.45 °C</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Question 20 */}
        <div className="mt-6 flex items-start gap-3 border-t border-slate-200 pt-4 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">20</span>
          <div className="flex-1">
            <p>Simplify the ratio.</p>
            <p className="mt-2">
              <Frac num={2} den={5} /> : 0.35 : 36%
            </p>
            <WorkingSpace height="h-20" />
            <InlineAnswer marks={2} />
            {showAnswers && (
              <AnswerBox title="20">
                <p>Convert to percentages (or decimals × 100):</p>
                <p><Frac num={2} den={5} /> = 40%, 0.35 = 35%, 36% = 36%</p>
                <p>Ratio = <strong>40 : 35 : 36</strong> (HCF = 1, simplest form)</p>
              </AnswerBox>
            )}
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 12 ============================ */}
      <PageShell code={CODE}>
        <PageNumber n={12} />

        {/* Question 21 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">21</span>
          <div className="flex-1">
            <p>The bar chart shows the number of cards labelled <em>A</em>, <em>B</em> and <em>C</em>.</p>

            <BarChartCardsDiagram />

            <p className="mt-2">The data is to be drawn on a pie chart.</p>
            <p className="mt-1">Calculate the sector angle for the card labelled <em>B</em>.</p>
            <WorkingSpace height="h-16" />
            <InlineAnswer suffix="°" marks={2} />
            {showAnswers && (
              <AnswerBox title="21">
                <p>Frequencies: A = 5, B = 7, C = 3 ⇒ Total = 5 + 7 + 3 = 15</p>
                <p>
                  Sector angle for <em>B</em> = <Frac num={7} den={15} /> × 360° = 7 × 24° = <strong>168°</strong>
                </p>
              </AnswerBox>
            )}
          </div>
        </div>

        {/* Question 22 */}
        <div className="mt-6 flex items-start gap-3 border-t border-slate-200 pt-4 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">22</span>
          <div className="flex-1">
            <p>An item bought for M650 was sold for M754.</p>
            <p className="mt-2">Calculate the percentage profit.</p>
            <WorkingSpace height="h-20" />
            <InlineAnswer suffix="%" marks={2} />
            {showAnswers && (
              <AnswerBox title="22">
                <p>Profit = 754 − 650 = M104</p>
                <p>
                  Percentage profit = <Frac num={104} den={650} /> × 100% = <Frac num={1040} den={65} />% = <strong>16%</strong>
                </p>
              </AnswerBox>
            )}
          </div>
        </div>

        <p className="mt-6 border-t border-slate-200 pt-3 text-[10px] text-slate-600">
          Permission to reproduce items where third-party owned material protected by copyright is included has been sought and cleared where possible. Every reasonable effort has been made by the publisher (ECoL) to trace copyright holders, but if any items requiring clearance have unwittingly been included, the publisher will be pleased to make amends at the earliest possible opportunity.
        </p>
      </PageShell>
    </>
  );
}
