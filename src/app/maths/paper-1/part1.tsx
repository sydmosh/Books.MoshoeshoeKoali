'use client';

import {
  AnswerBox,
  AnswerLines,
  Frac,
  InlineAnswer,
  PageNumber,
  PageShell,
  Sqrt,
  WorkingSpace,
} from '@/components/maths/ExamPaperShared';
import {
  FootballVolleyballVenn,
  LinePQGraphDiagram,
  RectSemicircleDiagram,
  ThreeCirclesDiagram,
} from '@/components/maths/ExamDiagrams';

const CODE = '0178/01/M/J/26';

export function Paper1Part1({ showAnswers }: { showAnswers: boolean }) {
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

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <div>
                  <Frac num={2} den={5} /> ÷ 2
                </div>
                <InlineAnswer marks={2} />
                {showAnswers && (
                  <AnswerBox title="1 (a)">
                    <p>
                      <Frac num={2} den={5} /> ÷ 2 = <Frac num={2} den={5} /> × <Frac num={1} den={2} /> ={' '}
                      <Frac num={2} den={10} /> = <strong><Frac num={1} den={5} /></strong> (or <strong>0.2</strong>)
                    </p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <div>[0.5(10 + 6)] ÷ 4</div>
                <InlineAnswer marks={2} />
                {showAnswers && (
                  <AnswerBox title="1 (b)">
                    <p>[0.5(16)] ÷ 4 = 8 ÷ 4 = <strong>2</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Question 2 */}
        <div className="mt-5 flex items-start gap-3 border-t border-slate-200 pt-4 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">2</span>
          <div className="flex-1">
            <p>By writing each number correct to 1 significant figure, estimate.</p>
            <p className="mt-2">
              2.511 × <Sqrt>8.71</Sqrt> + 7.822
            </p>
            <WorkingSpace height="h-14" />
            <InlineAnswer marks={2} />
            {showAnswers && (
              <AnswerBox title="2">
                <p>Round each value to 1 s.f.: 2.511 → 3, 8.71 → 9, 7.822 → 8</p>
                <p>
                  3 × <Sqrt>9</Sqrt> + 8 = 3 × 3 + 8 = 9 + 8 = <strong>17</strong>
                </p>
              </AnswerBox>
            )}
          </div>
        </div>

        {/* Question 3 */}
        <div className="mt-5 flex items-start gap-3 border-t border-slate-200 pt-4 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">3</span>
          <div className="flex-1">
            <div className="flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>Write 300 200 015 in words.</p>
                <AnswerLines count={2} marks={1} />
                {showAnswers && (
                  <AnswerBox title="3 (a)">
                    <p><strong>Three hundred million, two hundred thousand and fifteen</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>
                  Given that 300 200 015 can be written in the form 3 × 10<sup>8</sup> + <em>b</em> + 15,
                  express the value of <em>b</em> in standard form.
                </p>
                <InlineAnswer marks={1} />
                {showAnswers && (
                  <AnswerBox title="3 (b)">
                    <p>300 200 015 = 300 000 000 + 200 000 + 15</p>
                    <p>
                      <em>b</em> = 200 000 = <strong>2 × 10<sup>5</sup></strong>
                    </p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Question 4 */}
        <div className="mt-5 flex items-start gap-3 border-t border-slate-200 pt-4 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">4</span>
          <div className="flex-1">
            <p>An integer, when written to one significant figure, is 7000.</p>
            <p className="mt-1">Find the greatest possible value of the integer.</p>
            <InlineAnswer marks={1} />
            {showAnswers && (
              <AnswerBox title="4">
                <p>Integers from 6500 to 7499 round to 7000 to 1 significant figure (7500 rounds to 8000).</p>
                <p>Greatest possible integer = <strong>7499</strong></p>
              </AnswerBox>
            )}
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 3 ============================ */}
      <PageShell code={CODE} turnOver>
        <PageNumber n={3} />

        {/* Question 5 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">5</span>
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
              <AnswerBox title="5">
                <p>Since the circles touch externally and each has radius 1:</p>
                <p><em>XY</em> = 1 + 1 = 2 and <em>XZ</em> = 1 + 1 = 2.</p>
                <p>
                  By Pythagoras&apos; theorem, <em>YZ</em> = <Sqrt>2² + 2²</Sqrt> = <Sqrt>8</Sqrt>.
                </p>
                <p>
                  <em>YP</em> = 1 and <em>QZ</em> = 1, so <em>PQ</em> = <em>YZ</em> − <em>YP</em> − <em>QZ</em> ={' '}
                  <Sqrt>8</Sqrt> − 1 − 1 = <Sqrt>8</Sqrt> − 2.
                </p>
                <p>Therefore <strong><em>b</em> = 2</strong></p>
              </AnswerBox>
            )}
          </div>
        </div>

        {/* Question 6 */}
        <div className="mt-6 flex items-start gap-3 border-t border-slate-200 pt-4 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">6</span>
          <div className="flex-1">
            <p>Factorise completely.</p>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>2<em>t</em> + <em>t</em><sup>3</sup></p>
                <InlineAnswer marks={1} />
                {showAnswers && (
                  <AnswerBox title="6 (a)">
                    <p><strong><em>t</em>(2 + <em>t</em><sup>2</sup>)</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p><em>x</em> + <em>t</em> − 1 − <em>tx</em></p>
                <WorkingSpace height="h-14" />
                <InlineAnswer marks={2} />
                {showAnswers && (
                  <AnswerBox title="6 (b)">
                    <p>Group terms: (<em>x</em> − <em>tx</em>) + (<em>t</em> − 1) = <em>x</em>(1 − <em>t</em>) − (1 − <em>t</em>)</p>
                    <p>= <strong>(1 − <em>t</em>)(<em>x</em> − 1)</strong> (or <strong>(<em>t</em> − 1)(1 − <em>x</em>)</strong>)</p>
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

        {/* Question 7 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">7</span>
          <div className="flex-1">
            <p>The number of sugar grains in a 2 kg packet is 0.5 billion.</p>
            <p className="mt-1">Write, in standard form,</p>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>the number of sugar grains in the packet,</p>
                <InlineAnswer marks={1} />
                {showAnswers && (
                  <AnswerBox title="7 (a)">
                    <p>0.5 billion = 0.5 × 10<sup>9</sup> = <strong>5 × 10<sup>8</sup></strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>the mass of each sugar grain in grams.</p>
                <WorkingSpace height="h-16" />
                <InlineAnswer suffix="g" marks={2} />
                {showAnswers && (
                  <AnswerBox title="7 (b)">
                    <p>2 kg = 2000 g = 2 × 10<sup>3</sup> g</p>
                    <p>
                      Mass per grain = <Frac num={<span>2 × 10<sup>3</sup></span>} den={<span>5 × 10<sup>8</sup></span>} /> = 0.4 × 10<sup>−5</sup> ={' '}
                      <strong>4 × 10<sup>−6</sup> g</strong>
                    </p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Question 8 */}
        <div className="mt-5 flex items-start gap-3 border-t border-slate-200 pt-4 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">8</span>
          <div className="flex-1">
            <p>
              In a class of 40 students, the probabilities that a student will take part in football
              and volleyball are recorded.
            </p>
            <p className="mt-1">The probability that a student takes part in</p>
            <ul className="mt-1 list-disc pl-6">
              <li>football (<em>F</em>) only is 0.2</li>
              <li>neither volleyball (<em>V</em>) nor football is 0.1</li>
            </ul>
            <p className="mt-1">The number of students who will take part in volleyball only is 18.</p>
            <p className="mt-2">Some probabilities are shown in the Venn diagram.</p>

            <FootballVolleyballVenn showAnswers={showAnswers} />

            <p>Determine</p>

            <div className="mt-2 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>the probability, <em>n</em>, that a student will take part in volleyball only,</p>
                <InlineAnswer marks={1} />
                {showAnswers && (
                  <AnswerBox title="8 (a)">
                    <p>
                      <em>n</em> = <Frac num={18} den={40} /> = <Frac num={9} den={20} /> = <strong>0.45</strong>
                    </p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-2 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>the number of students that will take part in both football and volleyball.</p>
                <InlineAnswer marks={2} />
                {showAnswers && (
                  <AnswerBox title="8 (b)">
                    <p>Sum of probabilities = 1: 0.2 + <em>m</em> + 0.45 + 0.1 = 1 ⇒ <em>m</em> = 1 − 0.75 = 0.25</p>
                    <p>Number of students = 0.25 × 40 = <strong>10</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 5 ============================ */}
      <PageShell code={CODE} turnOver>
        <PageNumber n={5} />

        {/* Question 9 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">9</span>
          <div className="flex-1">
            <div className="flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>(3<em>x</em> − <em>y</em>)<sup>2</sup> − (<em>x</em> − 5)<sup>2</sup> = 0.</p>
                <p className="mt-1">If 2<em>x</em> − <em>y</em> + 5 = 0 satisfies the above equation,</p>
                <p className="mt-2">
                  show that 4<em>x</em> − <em>y</em> − 5 = 0 also satisfies the equation (3<em>x</em> − <em>y</em>)<sup>2</sup> − (<em>x</em> − 5)<sup>2</sup> = 0.
                </p>
                <WorkingSpace height="h-24" />
                <div className="text-right">[2]</div>
                {showAnswers && (
                  <AnswerBox title="9 (a)">
                    <p>Using difference of two squares, <em>a</em><sup>2</sup> − <em>b</em><sup>2</sup> = (<em>a</em> − <em>b</em>)(<em>a</em> + <em>b</em>):</p>
                    <p>[(3<em>x</em> − <em>y</em>) − (<em>x</em> − 5)][(3<em>x</em> − <em>y</em>) + (<em>x</em> − 5)] = 0</p>
                    <p>(2<em>x</em> − <em>y</em> + 5)(4<em>x</em> − <em>y</em> − 5) = 0</p>
                    <p>Therefore either 2<em>x</em> − <em>y</em> + 5 = 0 or <strong>4<em>x</em> − <em>y</em> − 5 = 0</strong> satisfies the equation.</p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>Hence, determine the value of <em>x</em>.</p>
                <WorkingSpace height="h-14" />
                <InlineAnswer prefix={<span><em>x</em> =</span>} marks={2} />
                {showAnswers && (
                  <AnswerBox title="9 (b)">
                    <p>Solving simultaneously: 2<em>x</em> − <em>y</em> + 5 = 0 and 4<em>x</em> − <em>y</em> − 5 = 0.</p>
                    <p>Subtracting the first from the second: 2<em>x</em> − 10 = 0 ⇒ <strong><em>x</em> = 5</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Question 10 */}
        <div className="mt-5 flex items-start gap-3 border-t border-slate-200 pt-4 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">10</span>
          <div className="flex-1">
            <p>The diagram shows a rectangle of width <em>l</em> and semicircle of radius <em>r</em>.</p>
            <p>The perimeter of the figure is 8 cm.</p>

            <RectSemicircleDiagram />

            <p className="mt-2">
              Show, in terms of <em>r</em>, that the width, <em>l</em> = 4 − <em>r</em> −{' '}
              <Frac num="πr" den={2} />.
            </p>
            <WorkingSpace height="h-20" />
            <AnswerLines count={1} marks={3} />
            {showAnswers && (
              <AnswerBox title="10">
                <p>Perimeter = bottom edge + two vertical sides + semicircular arc</p>
                <p>8 = 2<em>r</em> + 2<em>l</em> + <Frac num={1} den={2} />(2π<em>r</em>) = 2<em>r</em> + 2<em>l</em> + π<em>r</em></p>
                <p>Divide by 2: 4 = <em>r</em> + <em>l</em> + <Frac num="πr" den={2} /></p>
                <p>Rearranging: <strong><em>l</em> = 4 − <em>r</em> − <Frac num="πr" den={2} /></strong></p>
              </AnswerBox>
            )}
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 6 ============================ */}
      <PageShell code={CODE}>
        <PageNumber n={6} />

        {/* Question 11 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">11</span>
          <div className="flex-1">
            <p>The graph shows line <em>y</em> = 2<em>x</em> − 3 which intersects the axes at <em>P</em> and <em>R</em>.</p>
            <p>The point <em>Q</em> lies on the <em>y</em>-axis such that the length of line segment, <em>PQ</em>, is 11 units.</p>

            <LinePQGraphDiagram />

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>
                  Write the equation of the line which passes through <em>Q</em> and is parallel to
                  the line <em>y</em> = 2<em>x</em> − 3.
                </p>
                <WorkingSpace height="h-14" />
                <InlineAnswer marks={2} />
                {showAnswers && (
                  <AnswerBox title="11 (a)">
                    <p>At <em>P</em> (<em>x</em> = 0), <em>y</em> = −3, so <em>P</em>(0, −3).</p>
                    <p>Since <em>PQ</em> = 11, <em>Q</em> is at (0, −3 + 11) = (0, 8).</p>
                    <p>Parallel line has gradient 2 and <em>y</em>-intercept 8: <strong><em>y</em> = 2<em>x</em> + 8</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-5 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>Find the coordinates of the midpoint of the line <em>QR</em>.</p>
                <WorkingSpace height="h-16" />
                <InlineAnswer marks={2} />
                {showAnswers && (
                  <AnswerBox title="11 (b)">
                    <p>At <em>R</em> (<em>y</em> = 0): 2<em>x</em> − 3 = 0 ⇒ <em>x</em> = 1.5, so <em>R</em>(1.5, 0).</p>
                    <p>
                      Midpoint of <em>Q</em>(0, 8) and <em>R</em>(1.5, 0) ={' '}
                      (<Frac num="0 + 1.5" den={2} />, <Frac num="8 + 0" den={2} />) ={' '}
                      <strong>(0.75, 4)</strong> (or <strong>(<Frac num={3} den={4} />, 4)</strong>)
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
