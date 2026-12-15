'use client';

import {
  AnswerBox,
  AnswerLines,
  Frac,
  InlineAnswer,
  PageNumber,
  PageShell,
  Vec,
  WorkingSpace,
} from '@/components/maths/ExamPaperShared';
import {
  CircleDiameterKMDiagram,
  LinePQGraphDiagram,
  ParallelogramABCDDiagram,
  PointATransformationGrid,
  RectSemicircleDiagram,
  ThreeLinesRegionRDiagram,
} from '@/components/maths/ExamDiagrams';

const CODE = '0178/02/M/J/26';

export function Paper2Part2({ showAnswers }: { showAnswers: boolean }) {
  return (
    <>
      {/* ============================ PAGE 10 ============================ */}
      <PageShell code={CODE}>
        <PageNumber n={10} />

        {/* Question 16 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">16</span>
          <div className="flex-1">
            <p>The diagram shows a rectangle of width <em>l</em> and semi-circle of radius <em>r</em>.</p>
            <p>The perimeter of the figure is 8 cm.</p>

            <RectSemicircleDiagram />

            <p className="mt-4">
              Show, in terms of <em>r</em>, that the width, <em>l</em> = 4 − <em>r</em> −{' '}
              <Frac num="πr" den={2} />.
            </p>
            <WorkingSpace height="h-36" />
            <div className="text-right">[3]</div>
            {showAnswers && (
              <AnswerBox title="16">
                <p>Perimeter = 2<em>r</em> + 2<em>l</em> + π<em>r</em> = 8</p>
                <p>Divide by 2: <em>r</em> + <em>l</em> + <Frac num="πr" den={2} /> = 4</p>
                <p>Therefore <strong><em>l</em> = 4 − <em>r</em> − <Frac num="πr" den={2} /></strong></p>
              </AnswerBox>
            )}
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 11 ============================ */}
      <PageShell code={CODE} turnOver>
        <PageNumber n={11} />

        {/* Question 17 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">17</span>
          <div className="flex-1">
            <p>The graph shows line <em>y</em> = 2<em>x</em> − 3 which intersects the axes at <em>P</em> and <em>R</em>.</p>
            <p>
              The point <em>Q</em> lies on the <em>y</em>-axis such that the length of the line
              segment, <em>PQ</em>, is 11 units.
            </p>

            <LinePQGraphDiagram />

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>
                  Write the equation of the line which passes through <em>Q</em> and is parallel to
                  the line <em>y</em> = 2<em>x</em> − 3.
                </p>
                <WorkingSpace height="h-16" />
                <InlineAnswer marks={2} />
                {showAnswers && (
                  <AnswerBox title="17 (a)">
                    <p><em>P</em> = (0, −3), so <em>Q</em> = (0, −3 + 11) = (0, 8).</p>
                    <p>Parallel line (gradient 2) through (0, 8): <strong><em>y</em> = 2<em>x</em> + 8</strong></p>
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
                  <AnswerBox title="17 (b)">
                    <p>At <em>R</em> (<em>y</em> = 0), 2<em>x</em> − 3 = 0 ⇒ <em>R</em> = (1.5, 0).</p>
                    <p>
                      Midpoint of <em>QR</em> = (<Frac num="0 + 1.5" den={2} />, <Frac num="8 + 0" den={2} />) ={' '}
                      <strong>(0.75, 4)</strong> (or <strong>(<Frac num={3} den={4} />, 4)</strong>)
                    </p>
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

        {/* Question 18 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">18</span>
          <div className="flex-1">
            <p>The diagram shows a circle with diameter <em>KM</em>, centre <em>O</em>.</p>
            <p>Angle <em>JLM</em> = 65°.</p>

            <CircleDiameterKMDiagram />

            <p className="mt-2">Find</p>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>the size of angle <em>JNM</em>,</p>
                <WorkingSpace height="h-14" />
                <InlineAnswer suffix="°" marks={1} />
                {showAnswers && (
                  <AnswerBox title="18 (a)">
                    <p><em>JLMN</em> is a cyclic quadrilateral, so opposite angles sum to 180°:</p>
                    <p>∠<em>JNM</em> = 180° − 65° = <strong>115°</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>the size of angle <em>KLJ</em>.</p>
                <WorkingSpace height="h-14" />
                <InlineAnswer suffix="°" marks={1} />
                {showAnswers && (
                  <AnswerBox title="18 (b)">
                    <p>Since <em>KM</em> is a diameter, ∠<em>KLM</em> = 90° (angle in a semicircle).</p>
                    <p>∠<em>KLJ</em> = 90° − 65° = <strong>25°</strong></p>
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

        {/* Question 19 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">19</span>
          <div className="flex-1">
            <p>The diagram shows parallelogram <em>ABCD</em>.</p>
            <p>The diagonals <em>AC</em> and <em>BD</em> intersect at <em>X</em>.</p>
            <p><em>ADE</em> and <em>FYE</em> are straight lines.</p>
            <p><em>AC</em> = 16 cm and <em>YC</em> = 6 cm.</p>

            <ParallelogramABCDDiagram />

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>State the length of <em>AX</em>.</p>
                <InlineAnswer suffix="cm" marks={1} />
                {showAnswers && (
                  <AnswerBox title="19 (a)">
                    <p>Diagonals of a parallelogram bisect each other: <em>AX</em> = 16 ÷ 2 = <strong>8 cm</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>Find the ratio of <em>AX</em> : <em>XY</em>.</p>
                <div className="my-2 flex items-baseline justify-end gap-2 text-[13px]">
                  <input type="text" className="w-20 border-0 border-b border-dotted border-black bg-transparent text-center text-blue-950 outline-none focus:bg-sky-50" aria-label="Ratio left" />
                  <span>:</span>
                  <input type="text" className="w-20 border-0 border-b border-dotted border-black bg-transparent text-center text-blue-950 outline-none focus:bg-sky-50" aria-label="Ratio right" />
                  <span>[1]</span>
                </div>
                {showAnswers && (
                  <AnswerBox title="19 (b)">
                    <p><em>XC</em> = 8 cm, so <em>XY</em> = <em>XC</em> − <em>YC</em> = 8 − 6 = 2 cm.</p>
                    <p><em>AX</em> : <em>XY</em> = 8 : 2 = <strong>4 : 1</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(c)</span>
              <div className="flex-1">
                <p>△<em>ABX</em> is similar to △<em>CFY</em>.</p>
                <p>The area of triangle <em>ABX</em> is 32 cm<sup>2</sup>.</p>
                <p className="mt-1">Find the area of △<em>CFY</em>.</p>
                <WorkingSpace height="h-16" />
                <InlineAnswer suffix="cm²" marks={2} />
                {showAnswers && (
                  <AnswerBox title="19 (c)">
                    <p>
                      Ratio of corresponding sides = <Frac num="CY" den="AX" /> = <Frac num={6} den={8} /> = <Frac num={3} den={4} />
                    </p>
                    <p>
                      Area ratio = (<Frac num={3} den={4} />)<sup>2</sup> = <Frac num={9} den={16} />
                    </p>
                    <p>
                      Area of △<em>CFY</em> = 32 × <Frac num={9} den={16} /> = <strong>18 cm<sup>2</sup></strong>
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

        {/* Question 20 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">20</span>
          <div className="flex-1">
            <p>f(<em>x</em>) = 3<em>x</em> + 2</p>
            <p className="mt-2">Find g(<em>x</em>) when fg(<em>x</em>) = 3<em>x</em> − 13.</p>
            <WorkingSpace height="h-32" />
            <InlineAnswer prefix={<span>g(<em>x</em>) =</span>} marks={3} />
            {showAnswers && (
              <AnswerBox title="20">
                <p>f(g(<em>x</em>)) = 3g(<em>x</em>) + 2 = 3<em>x</em> − 13</p>
                <p>3g(<em>x</em>) = 3<em>x</em> − 15 ⇒ <strong>g(<em>x</em>) = <em>x</em> − 5</strong></p>
              </AnswerBox>
            )}
          </div>
        </div>

        {/* Question 21 */}
        <div className="mt-6 flex items-start gap-3 border-t border-slate-200 pt-4 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">21</span>
          <div className="flex-1">
            <p>Solve the inequality.</p>
            <div className="mt-2 text-[14px]">
              <Frac num={<span><em>x</em> − 5</span>} den={-2} /> ≥ 2
            </div>
            <WorkingSpace height="h-28" />
            <InlineAnswer marks={2} />
            {showAnswers && (
              <AnswerBox title="21">
                <p>Multiply both sides by −2 (and reverse the inequality sign):</p>
                <p><em>x</em> − 5 ≤ −4 ⇒ <strong><em>x</em> ≤ 1</strong></p>
              </AnswerBox>
            )}
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 15 ============================ */}
      <PageShell code={CODE} turnOver>
        <PageNumber n={15} />

        {/* Question 22 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">22</span>
          <div className="flex-1">
            <p>
              Given <Frac num={<span><em>x</em> + 2</span>} den="m" /> +{' '}
              <Frac num={<span>3<em>x</em> + 3</span>} den="k" /> ={' '}
              <Frac num={<span>15<em>x</em> + 24</span>} den={18} />,
            </p>
            <p className="mt-1">find the value of <em>k</em>.</p>
            <p>Show your working clearly.</p>
            <WorkingSpace height="h-28" />
            <InlineAnswer prefix={<span><em>k</em> =</span>} marks={3} />
            {showAnswers && (
              <AnswerBox title="22">
                <p>
                  Comparing coefficients of <em>x</em> and the constant term:
                </p>
                <p>
                  <Frac num={1} den="m" /> + <Frac num={3} den="k" /> = <Frac num={15} den={18} /> = <Frac num={5} den={6} /> and{' '}
                  <Frac num={2} den="m" /> + <Frac num={3} den="k" /> = <Frac num={24} den={18} /> = <Frac num={4} den={3} />
                </p>
                <p>
                  Subtracting: <Frac num={1} den="m" /> = <Frac num={4} den={3} /> − <Frac num={5} den={6} /> = <Frac num={1} den={2} /> ⇒ <em>m</em> = 2.
                </p>
                <p>
                  Substituting <em>m</em> = 2: <Frac num={3} den="k" /> = <Frac num={5} den={6} /> − <Frac num={1} den={2} /> = <Frac num={1} den={3} /> ⇒ <strong><em>k</em> = 9</strong>
                </p>
              </AnswerBox>
            )}
          </div>
        </div>

        {/* Question 23 */}
        <div className="mt-5 flex items-start gap-3 border-t border-slate-200 pt-4 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">23</span>
          <div className="flex-1">
            <p>The diagram shows the shaded region <strong>R</strong> enclosed by three lines.</p>

            <ThreeLinesRegionRDiagram />

            <p className="mt-2">Write the three inequalities which satisfy the region <strong>R</strong>.</p>
            <div className="ml-auto max-w-xs">
              <AnswerLines count={3} marks={3} />
            </div>
            {showAnswers && (
              <AnswerBox title="23">
                <p>All three boundary lines are solid (so ≤ / ≥):</p>
                <ul className="list-disc pl-5">
                  <li><strong><em>y</em> ≤ 2<em>x</em> + 4</strong></li>
                  <li><strong><em>y</em> ≤ −2<em>x</em> + 12</strong></li>
                  <li><strong><em>y</em> ≥ −0.5<em>x</em> + 4</strong></li>
                </ul>
              </AnswerBox>
            )}
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 16 ============================ */}
      <PageShell code={CODE}>
        <PageNumber n={16} />

        {/* Question 24 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">24</span>
          <div className="flex-1">
            <p>The grid shows the point <em>A</em>(5, 2).</p>
            <p>The point is transformed twice.</p>
            <p className="mt-1">
              First by using a translation vector <Vec top={-3} bottom={3} /> followed by rotation,
              anticlockwise 90°, centre origin.
            </p>

            <PointATransformationGrid showAnswers={showAnswers} />

            <p className="mt-3">Describe fully a single transformation that maps <em>A</em> onto its image.</p>
            <AnswerLines count={2} marks={3} />
            {showAnswers && (
              <AnswerBox title="24">
                <p>Step 1 (Translation): (5, 2) + (−3, 3) = (2, 5)</p>
                <p>Step 2 (Rotation 90° anticlockwise about origin, (<em>x</em>, <em>y</em>) → (−<em>y</em>, <em>x</em>)): (2, 5) → <strong>(−5, 2)</strong></p>
                <p>
                  Single transformation mapping <em>A</em>(5, 2) onto <em>A&apos;</em>(−5, 2):{' '}
                  <strong>Reflection in the <em>y</em>-axis</strong> (or line <em>x</em> = 0).{' '}
                  <em>(Also equivalent for this point to translation by <Vec top={-10} bottom={0} />, or for the whole plane to rotation 90° anticlockwise about centre (0, −3).)</em>
                </p>
              </AnswerBox>
            )}
          </div>
        </div>

        <p className="mt-auto border-t border-slate-200 pt-3 text-[10px] text-slate-600">
          Permission to reproduce items where third-party owned material protected by copyright is included has been sought and cleared where possible. Every reasonable effort has been made by the publisher (ECoL) to trace copyright holders, but if any items requiring clearance have unwittingly been included, the publisher will be pleased to make amends at the earliest possible opportunity.
        </p>
      </PageShell>
    </>
  );
}
