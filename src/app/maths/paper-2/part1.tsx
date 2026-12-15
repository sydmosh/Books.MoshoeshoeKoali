'use client';

import {
  AnswerBox,
  AnswerLines,
  AngleHat,
  Frac,
  InlineAnswer,
  Mat2,
  Mixed,
  PageNumber,
  PageShell,
  RowVec,
  Sqrt,
  WorkingSpace,
} from '@/components/maths/ExamPaperShared';
import {
  FootballVolleyballVenn,
  RightTriangleDCADiagram,
  ThreeCirclesDiagram,
} from '@/components/maths/ExamDiagrams';

const CODE = '0178/02/M/J/26';

export function Paper2Part1({ showAnswers }: { showAnswers: boolean }) {
  return (
    <>
      {/* ============================ PAGE 2 ============================ */}
      <PageShell code={CODE}>
        <PageNumber n={2} />

        {/* Question 1 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">1</span>
          <div className="flex-1">
            <p>Evaluate.</p>

            <div className="mt-2 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>0.71 − 1.2</p>
                <InlineAnswer marks={1} />
                {showAnswers && (
                  <AnswerBox title="1 (a)">
                    <p>0.71 − 1.20 = <strong>−0.49</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>
                  <Mixed whole={2} num={4} den={7} /> ÷ <Frac num={9} den={14} />
                </p>
                <WorkingSpace height="h-14" />
                <InlineAnswer marks={2} />
                {showAnswers && (
                  <AnswerBox title="1 (b)">
                    <p>
                      <Mixed whole={2} num={4} den={7} /> = <Frac num={18} den={7} />
                    </p>
                    <p>
                      <Frac num={18} den={7} /> × <Frac num={14} den={9} /> = 2 × 2 = <strong>4</strong>
                    </p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Question 2 */}
        <div className="mt-4 flex items-start gap-3 border-t border-slate-200 pt-4 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">2</span>
          <div className="flex-1">
            <p>Work out.</p>
            <div className="mt-2 flex items-center text-[15px]">
              <span className="text-[1.9em] font-light">(</span>
              <Frac num={<span>1 × 10<sup>2</sup></span>} den={9} />
              <span className="text-[1.9em] font-light">)</span>
              <sup className="-mt-6 ml-0.5 text-[0.78em]">
                −<Frac num={3} den={2} />
              </sup>
            </div>
            <WorkingSpace height="h-20" />
            <InlineAnswer marks={2} />
            {showAnswers && (
              <AnswerBox title="2">
                <p>
                  (<Frac num={100} den={9} />)<sup>−3/2</sup> = (<Frac num={9} den={100} />)<sup>3/2</sup> = (<Frac num={3} den={10} />)<sup>3</sup> ={' '}
                  <strong><Frac num={27} den={1000} /></strong> (or <strong>0.027</strong>)
                </p>
              </AnswerBox>
            )}
          </div>
        </div>

        {/* Question 3 */}
        <div className="mt-4 flex items-start gap-3 border-t border-slate-200 pt-4 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">3</span>
          <div className="flex-1">
            <p>By writing each number correct to 1 significant figure, estimate.</p>
            <p className="mt-2">2.511 × <Sqrt>8.71</Sqrt> + 7.822</p>
            <WorkingSpace height="h-14" />
            <InlineAnswer marks={2} />
            {showAnswers && (
              <AnswerBox title="3">
                <p>2.511 → 3, 8.71 → 9, 7.822 → 8</p>
                <p>3 × <Sqrt>9</Sqrt> + 8 = 3 × 3 + 8 = <strong>17</strong></p>
              </AnswerBox>
            )}
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 3 ============================ */}
      <PageShell code={CODE} turnOver>
        <PageNumber n={3} />

        {/* Question 4 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">4</span>
          <div className="flex-1">
            <p>
              <strong>X</strong> = <RowVec a={4} b={-3} />{' '}
              <span className="ml-6">
                <strong>Y</strong> = <Mat2 a={1} b={-1} c={4} d={-4} />
              </span>
            </p>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>Predict the order of matrix <strong>XY</strong>.</p>
                <WorkingSpace height="h-12" />
                <InlineAnswer marks={1} />
                {showAnswers && (
                  <AnswerBox title="4 (a)">
                    <p><strong>X</strong> is (1 × 2) and <strong>Y</strong> is (2 × 2), so <strong>XY</strong> has order <strong>1 × 2</strong>.</p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>Explain why the inverse of <strong>Y</strong> does not exist.</p>
                <AnswerLines count={2} marks={1} />
                {showAnswers && (
                  <AnswerBox title="4 (b)">
                    <p>
                      det(<strong>Y</strong>) = (1)(−4) − (−1)(4) = −4 + 4 = 0. Since the determinant is{' '}
                      <strong>zero</strong> (<strong>Y</strong> is a singular matrix), its inverse does not exist.
                    </p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Question 5 */}
        <div className="mt-6 flex items-start gap-3 border-t border-slate-200 pt-4 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">5</span>
          <div className="flex-1">
            <div className="flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>Write 300 200 015 in words.</p>
                <AnswerLines count={2} marks={1} />
                {showAnswers && (
                  <AnswerBox title="5 (a)">
                    <p><strong>Three hundred million, two hundred thousand and fifteen</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>
                  Given that 300 200 015 can be written in the form 3 × 10<sup>8</sup> + <em>b</em> + 15,
                  express the value of <em>b</em> in standard form.
                </p>
                <WorkingSpace height="h-14" />
                <InlineAnswer marks={1} />
                {showAnswers && (
                  <AnswerBox title="5 (b)">
                    <p><em>b</em> = 200 000 = <strong>2 × 10<sup>5</sup></strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 4 ============================ */}
      <PageShell code={CODE}>
        <PageNumber n={4} />

        {/* Question 6 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">6</span>
          <div className="flex-1">
            <p>The diagram shows three identical circles of radius 1 unit.</p>
            <p><em>X</em>, <em>Y</em> and <em>Z</em> are centres.</p>
            <p>The points <em>P</em> and <em>Q</em> lie on the circumferences of the two circles.</p>
            <p><em>XY</em> is perpendicular to <em>XZ</em>.</p>

            <ThreeCirclesDiagram />

            <p className="mt-2">
              Find the value of <em>b</em> when the distance <em>PQ</em> is <Sqrt>8</Sqrt> − <em>b</em>.
            </p>
            <WorkingSpace height="h-20" />
            <InlineAnswer prefix={<span><em>b</em> =</span>} marks={3} />
            {showAnswers && (
              <AnswerBox title="6">
                <p><em>XY</em> = 2, <em>XZ</em> = 2, so <em>YZ</em> = <Sqrt>2² + 2²</Sqrt> = <Sqrt>8</Sqrt>.</p>
                <p><em>PQ</em> = <em>YZ</em> − <em>YP</em> − <em>QZ</em> = <Sqrt>8</Sqrt> − 1 − 1 = <Sqrt>8</Sqrt> − 2 ⇒ <strong><em>b</em> = 2</strong></p>
              </AnswerBox>
            )}
          </div>
        </div>

        {/* Question 7 */}
        <div className="mt-6 flex items-start gap-3 border-t border-slate-200 pt-4 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">7</span>
          <div className="flex-1">
            <p>
              Given that <em>a</em> &gt; 1 and it is an integer, arrange the following in order of size,
              starting with the smallest.
            </p>
            <div className="mt-3 flex flex-wrap gap-6 pl-4 font-serif text-[14px]">
              <span><em>a</em>,</span>
              <span><em>a</em><sup>−<em>a</em></sup>,</span>
              <span><em>a</em><sup>0</sup>,</span>
              <span><em>a</em><sup><Frac num={1} den="a" /></sup></span>
            </div>
            <WorkingSpace height="h-14" />
            <div className="my-2 flex items-baseline justify-end gap-1.5 text-[13px]">
              <input type="text" className="w-20 border-0 border-b border-dotted border-black bg-transparent px-1 text-center text-blue-950 outline-none focus:bg-sky-50" aria-label="1st smallest" />
              <span>,</span>
              <input type="text" className="w-20 border-0 border-b border-dotted border-black bg-transparent px-1 text-center text-blue-950 outline-none focus:bg-sky-50" aria-label="2nd smallest" />
              <span>,</span>
              <input type="text" className="w-20 border-0 border-b border-dotted border-black bg-transparent px-1 text-center text-blue-950 outline-none focus:bg-sky-50" aria-label="3rd smallest" />
              <span>,</span>
              <input type="text" className="w-20 border-0 border-b border-dotted border-black bg-transparent px-1 text-center text-blue-950 outline-none focus:bg-sky-50" aria-label="4th largest" />
              <span>[2]</span>
            </div>
            {showAnswers && (
              <AnswerBox title="7">
                <p>For integer <em>a</em> ≥ 2 (e.g. <em>a</em> = 2: 2<sup>−2</sup> = 0.25, 2<sup>0</sup> = 1, 2<sup>1/2</sup> ≈ 1.41, 2):</p>
                <p>
                  <strong><em>a</em><sup>−<em>a</em></sup>, <em>a</em><sup>0</sup>, <em>a</em><sup>1/<em>a</em></sup>, <em>a</em></strong>
                </p>
              </AnswerBox>
            )}
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 5 ============================ */}
      <PageShell code={CODE} turnOver>
        <PageNumber n={5} />

        {/* Question 8 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">8</span>
          <div className="flex-1">
            <p>Factorise completely.</p>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>2<em>t</em> + <em>t</em><sup>3</sup></p>
                <InlineAnswer marks={1} />
                {showAnswers && (
                  <AnswerBox title="8 (a)">
                    <p><strong><em>t</em>(2 + <em>t</em><sup>2</sup>)</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p><em>x</em> + <em>t</em> − 1 − <em>tx</em></p>
                <WorkingSpace height="h-20" />
                <InlineAnswer marks={2} />
                {showAnswers && (
                  <AnswerBox title="8 (b)">
                    <p><em>x</em>(1 − <em>t</em>) − (1 − <em>t</em>) = <strong>(1 − <em>t</em>)(<em>x</em> − 1)</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Question 9 */}
        <div className="mt-6 flex items-start gap-3 border-t border-slate-200 pt-4 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">9</span>
          <div className="flex-1">
            <p>Simplify.</p>
            <div className="mt-3 pl-2 text-[14.5px]">
              <Frac num={<span>7 − 7<em>m</em></span>} den={<span><em>m</em><sup>2</sup> − 3<em>m</em> + 2</span>} />
            </div>
            <WorkingSpace height="h-28" />
            <InlineAnswer marks={3} />
            {showAnswers && (
              <AnswerBox title="9">
                <p>Numerator: 7(1 − <em>m</em>) = −7(<em>m</em> − 1)</p>
                <p>Denominator: (<em>m</em> − 1)(<em>m</em> − 2)</p>
                <p>
                  Cancel (<em>m</em> − 1): <strong><Frac num={-7} den={<span><em>m</em> − 2</span>} /></strong> (or{' '}
                  <strong><Frac num={7} den={<span>2 − <em>m</em></span>} /></strong>)
                </p>
              </AnswerBox>
            )}
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 6 ============================ */}
      <PageShell code={CODE}>
        <PageNumber n={6} />

        {/* Question 10 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">10</span>
          <div className="flex-1">
            <p>The number of sugar grains in a 2 kg packet is 0.5 billion.</p>
            <p className="mt-1">Write, in standard form,</p>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>the number of sugar grains in the packet,</p>
                <InlineAnswer marks={1} />
                {showAnswers && (
                  <AnswerBox title="10 (a)">
                    <p>0.5 × 10<sup>9</sup> = <strong>5 × 10<sup>8</sup></strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>the mass of each sugar grain in grams.</p>
                <WorkingSpace height="h-16" />
                <InlineAnswer suffix="g" marks={2} />
                {showAnswers && (
                  <AnswerBox title="10 (b)">
                    <p>
                      <Frac num={2000} den={<span>5 × 10<sup>8</sup></span>} /> = 0.4 × 10<sup>−5</sup> ={' '}
                      <strong>4 × 10<sup>−6</sup> g</strong>
                    </p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Question 11 */}
        <div className="mt-5 flex items-start gap-3 border-t border-slate-200 pt-4 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">11</span>
          <div className="flex-1">
            <p>The diagram shows right-angled triangle <em>ABC</em> and a straight-line <em>BCD</em>.</p>
            <p className="mt-1">
              tan <AngleHat letters="DCA" /> = −<Frac num={5} den={12} />.
            </p>

            <RightTriangleDCADiagram />

            <p className="mt-2">
              Find the value of 2 sin <AngleHat letters="CAB" />.
            </p>
            <WorkingSpace height="h-16" />
            <InlineAnswer marks={3} />
            {showAnswers && (
              <AnswerBox title="11">
                <p>Since <em>BCD</em> is a straight line, ∠<em>ACB</em> = 180° − ∠<em>DCA</em>, so tan ∠<em>ACB</em> = <Frac num={5} den={12} />.</p>
                <p>In right-angled △<em>ABC</em>, take <em>AB</em> = 5 and <em>BC</em> = 12 ⇒ <em>AC</em> = √(5<sup>2</sup> + 12<sup>2</sup>) = 13.</p>
                <p>
                  sin <AngleHat letters="CAB" /> = <Frac num="BC" den="AC" /> = <Frac num={12} den={13} />
                </p>
                <p>
                  2 sin <AngleHat letters="CAB" /> = 2 × <Frac num={12} den={13} /> = <strong><Frac num={24} den={13} /></strong> (or <Mixed whole={1} num={11} den={13} />)
                </p>
              </AnswerBox>
            )}
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 7 ============================ */}
      <PageShell code={CODE} turnOver>
        <PageNumber n={7} />

        {/* Question 12 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">12</span>
          <div className="flex-1">
            <p><em>y</em> varies directly as (<em>x</em><sup>2</sup> + 1).</p>
            <p>The corresponding values of <em>x</em> and <em>y</em> are shown in the table.</p>

            <table className="mx-auto my-5 w-64 border-collapse border border-black text-center text-[13px]">
              <tbody>
                <tr>
                  <td className="w-1/3 border border-black py-2 italic">x</td>
                  <td className="w-1/3 border border-black py-2">2</td>
                  <td className="w-1/3 border border-black py-2">3</td>
                </tr>
                <tr>
                  <td className="border border-black py-2 italic">y</td>
                  <td className="border border-black py-2">15</td>
                  <td className="border border-black py-2 italic">a</td>
                </tr>
              </tbody>
            </table>

            <p>Find</p>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>the constant of variation,</p>
                <WorkingSpace height="h-24" />
                <InlineAnswer marks={2} />
                {showAnswers && (
                  <AnswerBox title="12 (a)">
                    <p><em>y</em> = <em>k</em>(<em>x</em><sup>2</sup> + 1)</p>
                    <p>When <em>x</em> = 2, <em>y</em> = 15: 15 = <em>k</em>(2<sup>2</sup> + 1) = 5<em>k</em> ⇒ <strong><em>k</em> = 3</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-5 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>the value of <em>a</em>.</p>
                <WorkingSpace height="h-24" />
                <InlineAnswer marks={2} />
                {showAnswers && (
                  <AnswerBox title="12 (b)">
                    <p>When <em>x</em> = 3: <em>a</em> = 3(3<sup>2</sup> + 1) = 3(10) = <strong>30</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 8 ============================ */}
      <PageShell code={CODE}>
        <PageNumber n={8} />

        {/* Question 13 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">13</span>
          <div className="flex-1">
            <p>
              In a class of 40 students, the probabilities that a student will take part in football
              and in volleyball are recorded.
            </p>
            <p className="mt-1">The probability that a student takes part in</p>
            <ul className="mt-1 list-disc pl-6">
              <li>only football (<em>F</em>) is 0.2</li>
              <li>neither volleyball (<em>V</em>) nor football is 0.1</li>
            </ul>
            <p className="mt-1">The number of students who will take part in volleyball only is 18.</p>
            <p className="mt-2">Some probabilities are shown in the Venn diagram.</p>

            <FootballVolleyballVenn showAnswers={showAnswers} />

            <p>Determine</p>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>the probability, <em>n</em>, that a student will take part in volleyball only,</p>
                <WorkingSpace height="h-14" />
                <InlineAnswer marks={1} />
                {showAnswers && (
                  <AnswerBox title="13 (a)">
                    <p><em>n</em> = <Frac num={18} den={40} /> = <strong>0.45</strong> (or <Frac num={9} den={20} />)</p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>the number of students that will take part in both football and volleyball.</p>
                <WorkingSpace height="h-20" />
                <InlineAnswer marks={2} />
                {showAnswers && (
                  <AnswerBox title="13 (b)">
                    <p>0.2 + <em>m</em> + 0.45 + 0.1 = 1 ⇒ <em>m</em> = 0.25</p>
                    <p>Number of students = 0.25 × 40 = <strong>10</strong></p>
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

        {/* Question 14 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">14</span>
          <div className="flex-1">
            <div className="flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>(3<em>x</em> − <em>y</em>)<sup>2</sup> − (<em>x</em> − 5)<sup>2</sup> = 0.</p>
                <p>If 2<em>x</em> − <em>y</em> + 5 = 0 satisfies the above equation,</p>
                <p className="mt-2">
                  show that 4<em>x</em> − <em>y</em> − 5 = 0 also satisfies the equation (3<em>x</em> − <em>y</em>)<sup>2</sup> − (<em>x</em> − 5)<sup>2</sup> = 0.
                </p>
                <WorkingSpace height="h-16" />
                <div className="text-right">[2]</div>
                {showAnswers && (
                  <AnswerBox title="14 (a)">
                    <p>Factorise by difference of squares: [(3<em>x</em> − <em>y</em>) − (<em>x</em> − 5)][(3<em>x</em> − <em>y</em>) + (<em>x</em> − 5)] = 0</p>
                    <p>(2<em>x</em> − <em>y</em> + 5)(4<em>x</em> − <em>y</em> − 5) = 0 ⇒ <strong>4<em>x</em> − <em>y</em> − 5 = 0</strong> also satisfies it.</p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>Hence, determine the value of <em>x</em>.</p>
                <WorkingSpace height="h-14" />
                <InlineAnswer prefix={<span><em>x</em> =</span>} marks={2} />
                {showAnswers && (
                  <AnswerBox title="14 (b)">
                    <p>Subtract 2<em>x</em> − <em>y</em> + 5 = 0 from 4<em>x</em> − <em>y</em> − 5 = 0: 2<em>x</em> − 10 = 0 ⇒ <strong><em>x</em> = 5</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Question 15 */}
        <div className="mt-5 flex items-start gap-3 border-t border-slate-200 pt-4 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">15</span>
          <div className="flex-1">
            <p>The table shows the number of people in different age groups in a bus.</p>

            <table className="my-3 w-full border-collapse border border-black text-center text-[13px]">
              <tbody>
                <tr>
                  <th className="border border-black px-3 py-1.5 text-left font-normal">age (<em>x</em> years)</th>
                  <td className="border border-black px-3 py-1.5">15 &lt; <em>x</em> ≤ 25</td>
                  <td className="border border-black px-3 py-1.5">25 &lt; <em>x</em> ≤ 30</td>
                  <td className="border border-black px-3 py-1.5">30 &lt; <em>x</em> ≤ 50</td>
                </tr>
                <tr>
                  <th className="border border-black px-3 py-1.5 text-left font-normal">number of people</th>
                  <td className="border border-black px-3 py-1.5">28</td>
                  <td className="border border-black px-3 py-1.5">40</td>
                  <td className="border border-black px-3 py-1.5">12</td>
                </tr>
              </tbody>
            </table>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>A histogram is drawn and the height of the bar for the group 15 &lt; <em>x</em> ≤ 25 is 7 units.</p>
                <p className="mt-1">Calculate the height of other bars.</p>
                <WorkingSpace height="h-14" />
                <InlineAnswer marks={2} />
                {showAnswers && (
                  <AnswerBox title="15 (a)">
                    <p>Frequency density for 15 &lt; <em>x</em> ≤ 25 (width 10): 28 ÷ 10 = 2.8. Height = 7 = 2.5 × 2.8.</p>
                    <p>For 25 &lt; <em>x</em> ≤ 30 (width 5): FD = 40 ÷ 5 = 8 ⇒ Height = 2.5 × 8 = <strong>20 units</strong></p>
                    <p>For 30 &lt; <em>x</em> ≤ 50 (width 20): FD = 12 ÷ 20 = 0.6 ⇒ Height = 2.5 × 0.6 = <strong>1.5 units</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>Calculate an estimate of the number of people whose age is under 28 years.</p>
                <WorkingSpace height="h-14" />
                <InlineAnswer marks={2} />
                {showAnswers && (
                  <AnswerBox title="15 (b)">
                    <p>
                      28 + <Frac num="28 − 25" den="30 − 25" /> × 40 = 28 + <Frac num={3} den={5} /> × 40 = 28 + 24 ={' '}
                      <strong>52</strong>
                    </p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>
      </PageShell>
    </>
  );
}
