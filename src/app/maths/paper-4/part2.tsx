'use client';

import {
  AnswerBox,
  AnswerLines,
  Frac,
  InlineAnswer,
  Mat2,
  PageNumber,
  PageShell,
  Sqrt,
  Vec,
  WorkingSpace,
} from '@/components/maths/ExamPaperShared';
import {
  RiverMapDiagram,
  ShadeVennDiagram,
  ThreeSetTeachersVenn,
  TrianglesABGrid,
} from '@/components/maths/ExamDiagrams';

const CODE = '0178/04/M/J/26';

export function Paper4Part2({ showAnswers }: { showAnswers: boolean }) {
  return (
    <>
      {/* ============================ PAGE 8 ============================ */}
      <PageShell code={CODE}>
        <PageNumber n={8} />

        {/* Question 5 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">5</span>
          <div className="flex-1">
            <p>The probability that a plant produces flowers is 0.7.</p>
            <p>The probability that the flowers are white is 0.4 and the probability that the flowers are yellow is 0.5.</p>
            <p className="mt-1">Find the probability that</p>

            <div className="mt-2 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>the flower is neither white nor yellow,</p>
                <WorkingSpace height="h-12" />
                <InlineAnswer marks={1} />
                {showAnswers && (
                  <AnswerBox title="5 (a)">
                    <p>1 − (0.4 + 0.5) = <strong>0.1</strong> <em>(or if for the plant producing such a flower: 0.7 × 0.1 = 0.07)</em></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-2 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>the plant produces flowers with white colours,</p>
                <WorkingSpace height="h-12" />
                <InlineAnswer marks={1} />
                {showAnswers && (
                  <AnswerBox title="5 (b)">
                    <p>0.7 × 0.4 = <strong>0.28</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-2 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(c)</span>
              <div className="flex-1">
                <p>the plant produces flowers which are either white or yellow.</p>
                <WorkingSpace height="h-16" />
                <InlineAnswer marks={3} />
                {showAnswers && (
                  <AnswerBox title="5 (c)">
                    <p>0.7 × 0.4 + 0.7 × 0.5 = 0.28 + 0.35 = <strong>0.63</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Question 6 */}
        <div className="mt-5 flex items-start gap-3 border-t border-slate-200 pt-4 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">6</span>
          <div className="flex-1">
            <p>Given the equation 4 sin(<em>x</em> − 3)° = 3 + 2<em>y</em>,</p>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>find the value of <em>y</em> when <em>x</em> = 33°,</p>
                <WorkingSpace height="h-20" />
                <InlineAnswer prefix={<span><em>y</em> =</span>} marks={3} />
                {showAnswers && (
                  <AnswerBox title="6 (a)">
                    <p>4 sin(33 − 3)° = 3 + 2<em>y</em> ⇒ 4 sin 30° = 3 + 2<em>y</em></p>
                    <p>4(0.5) = 3 + 2<em>y</em> ⇒ 2 = 3 + 2<em>y</em> ⇒ 2<em>y</em> = −1 ⇒ <strong><em>y</em> = −0.5</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>make <em>x</em> the subject of the formula.</p>
                <WorkingSpace height="h-20" />
                <InlineAnswer marks={3} />
                {showAnswers && (
                  <AnswerBox title="6 (b)">
                    <p>sin(<em>x</em> − 3)° = <Frac num={<span>3 + 2<em>y</em></span>} den={4} /></p>
                    <p>
                      <strong><em>x</em> = sin<sup>−1</sup>(<Frac num={<span>3 + 2<em>y</em></span>} den={4} />) + 3</strong>
                    </p>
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
            <p>Teachers submitted certificates for the teaching post.</p>
            <p>They submitted degree (<em>D</em>), honours (<em>H</em>), masters (<em>M</em>) and others.</p>
            <p>9 teachers submitted degree and masters.</p>
            <p>18 teachers submitted degree.</p>
            <p>20 teachers submitted <strong>exactly one</strong> of the three certificates.</p>

            <div className="mt-2 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>The Venn diagram shows some of the information for the number of teachers.</p>

                <ThreeSetTeachersVenn showAnswers={showAnswers} />

                <div className="mt-1 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(i)</span>
                  <div className="flex-1 flex items-baseline justify-between gap-2">
                    <p>Complete the Venn diagram.</p>
                    <span>[3]</span>
                  </div>
                </div>

                <div className="mt-2 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(ii)</span>
                  <div className="flex-1">
                    <p>Find the number of teachers who submitted masters&apos; certificate <strong>only</strong>.</p>
                    <InlineAnswer marks={1} />
                  </div>
                </div>

                <div className="mt-2 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(iii)</span>
                  <div className="flex-1">
                    <p>Use set notation to represent the number of teachers who submitted honours certificates only.</p>
                    <InlineAnswer marks={2} />
                  </div>
                </div>

                <div className="mt-2 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(iv)</span>
                  <div className="flex-1">
                    <p>Find <em>n</em>(<em>H</em>′).</p>
                    <InlineAnswer marks={1} />
                  </div>
                </div>

                {showAnswers && (
                  <AnswerBox title="7 (a)(i)–(iv)">
                    <p><strong>(i)</strong> <em>D</em> ∩ <em>M</em> ∩ <em>H</em>′ = 9 − 3 = <strong>6</strong>; <em>D</em> only = 18 − (4 + 3 + 6) = <strong>5</strong>; <em>H</em> only = 20 − (5 + 7) = <strong>8</strong>.</p>
                    <p><strong>(ii)</strong> Masters only = <strong>7</strong></p>
                    <p><strong>(iii)</strong> <strong><em>n</em>(<em>D</em>′ ∩ <em>H</em> ∩ <em>M</em>′)</strong> (or <em>n</em>(<em>H</em> ∩ (<em>D</em> ∪ <em>M</em>)′))</p>
                    <p><strong>(iv)</strong> <em>n</em>(<em>H</em>′) = 5 + 6 + 7 + 8 = <strong>26</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>Shade (<em>D</em>′ ∪ <em>H</em>′ ∩ <em>M</em>) in the following Venn diagram.</p>
                <div className="flex items-end justify-between gap-2">
                  <ShadeVennDiagram showAnswers={showAnswers} />
                  <span className="shrink-0">[1]</span>
                </div>
                {showAnswers && (
                  <AnswerBox title="7 (b)">
                    <p>
                      Under standard precedence <em>D</em>′ ∪ (<em>H</em>′ ∩ <em>M</em>), shade everything outside <em>D</em> together with <em>D</em> ∩ <em>M</em> ∩ <em>H</em>′ (shown in green).{' '}
                      <em>(If read left-to-right as (<em>D</em>′ ∪ <em>H</em>′) ∩ <em>M</em>, shade <em>M</em> except <em>D</em> ∩ <em>H</em> ∩ <em>M</em>.)</em>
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
                  Work out. <Mat2 a={1.2} b={0} c={-2.7} d={2.1} /> − <Mat2 a={-3.3} b={-0.5} c={2.4} d={0} />
                </p>
                <WorkingSpace height="h-12" />
                <InlineAnswer marks={2} />
                {showAnswers && (
                  <AnswerBox title="8 (a)">
                    <p><Mat2 a={4.5} b={0.5} c={-5.1} d={2.1} /></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>The diagram shows triangles <em>A</em> and <em>B</em>.</p>

                <TrianglesABGrid showAnswers={showAnswers} />

                <div className="mt-2 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(i)</span>
                  <div className="flex-1 flex items-baseline justify-between gap-2">
                    <p>
                      Draw the image of triangle <em>A</em> after a translation using the vector <Vec top={-4} bottom={-6} />.
                    </p>
                    <span className="shrink-0">[2]</span>
                  </div>
                </div>

                <div className="mt-2 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(ii)</span>
                  <div className="flex-1">
                    <p>Find the magnitude of <Vec top={-4} bottom={-6} />.</p>
                    <InlineAnswer suffix="units" marks={2} />
                  </div>
                </div>

                {showAnswers && (
                  <AnswerBox title="8 (b)(i)–(ii)">
                    <p><strong>(i)</strong> Translated vertices: (1, 1) → (−3, −5), (1, 3) → (−3, −3), (2, 3) → (−2, −3) (shown in green).</p>
                    <p>
                      <strong>(ii)</strong> Magnitude = <Sqrt>(−4)² + (−6)²</Sqrt> = <Sqrt>16 + 36</Sqrt> = <Sqrt>52</Sqrt> ={' '}
                      <strong>2<Sqrt>13</Sqrt></strong> ≈ <strong>7.21 units</strong> (3 s.f.)
                    </p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(c)</span>
              <div className="flex-1">
                <p>Describe fully a single transformation that maps triangle <em>A</em> onto <em>B</em>.</p>
                <AnswerLines count={2} marks={3} />
                {showAnswers && (
                  <AnswerBox title="8 (c)">
                    <p>
                      <em>x</em>-coordinates multiply by 3 while <em>y</em>-coordinates stay fixed: (1, 1) → (3, 1), (1, 3) → (3, 3), (2, 3) → (6, 3).
                    </p>
                    <p><strong>Stretch, scale factor 3, with the <em>y</em>-axis (<em>x</em> = 0) invariant.</strong></p>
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
                <p>Given the sequence 2, ………, 18, 54, 162, ………</p>
                <p className="mt-1">find the 2<sup>nd</sup> term and the 6<sup>th</sup> term of the sequence.</p>
                <div className="mt-2 space-y-1">
                  <InlineAnswer prefix={<span>2<sup>nd</sup> term =</span>} />
                  <InlineAnswer prefix={<span>6<sup>th</sup> term =</span>} marks={2} />
                </div>
                {showAnswers && (
                  <AnswerBox title="9 (a)">
                    <p>2<sup>nd</sup> term = <strong>6</strong>; 6<sup>th</sup> term = <strong>486</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-5 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>Another sequence is given by −1, −1, 1, 5, 11, …</p>
                <p className="mt-1">Find the <em>n</em>th term of the sequence.</p>
                <WorkingSpace height="h-28" />
                <InlineAnswer marks={3} />
                {showAnswers && (
                  <AnswerBox title="9 (b)">
                    <p>2nd difference is 2 ⇒ <em>n</em><sup>2</sup>; subtracting <em>n</em><sup>2</sup> gives −2, −5, −8, −11 ⇒ −3<em>n</em> + 1.</p>
                    <p><em>n</em>th term = <strong><em>n</em><sup>2</sup> − 3<em>n</em> + 1</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-5 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(c)</span>
              <div className="flex-1">
                <p>The 1<sup>st</sup> term and the 5<sup>th</sup> term of the sequence are 4 and 16 respectively.</p>
                <p>The <em>n</em>th term of the sequence is given by T<sub><em>n</em></sub> = <em>a</em> + <em>d</em>(<em>n</em> − 1).</p>
                <p className="mt-2">Find</p>

                <div className="mt-2 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(i)</span>
                  <div className="flex-1">
                    <p>the common difference,</p>
                    <WorkingSpace height="h-24" />
                    <InlineAnswer marks={3} />
                    {showAnswers && (
                      <AnswerBox title="9 (c)(i)">
                        <p>4 + 4<em>d</em> = 16 ⇒ 4<em>d</em> = 12 ⇒ <strong><em>d</em> = 3</strong></p>
                      </AnswerBox>
                    )}
                  </div>
                </div>

                <div className="mt-3 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(ii)</span>
                  <div className="flex-1">
                    <p>the <em>n</em>th term.</p>
                    <WorkingSpace height="h-14" />
                    <InlineAnswer marks={1} />
                    {showAnswers && (
                      <AnswerBox title="9 (c)(ii)">
                        <p>T<sub><em>n</em></sub> = 4 + 3(<em>n</em> − 1) = <strong>3<em>n</em> + 1</strong></p>
                      </AnswerBox>
                    )}
                  </div>
                </div>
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
            <p>The diagram shows the river and the positions of three villages <em>A</em>, <em>B</em> and <em>C</em> on the map.</p>
            <p>The map is drawn to scale.</p>

            <RiverMapDiagram showAnswers={showAnswers} />

            <div className="mt-2 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>Measure and write the distance <em>BC</em>.</p>
                <InlineAnswer suffix="cm" marks={1} />
                {showAnswers && (
                  <AnswerBox title="10 (a)">
                    <p>Measure <em>BC</em> directly on a 100% A4 printout (<strong>5.8 cm</strong> on this diagram scale).</p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>The actual distance from <em>A</em> to <em>B</em> is 30 km.</p>
                <p>Find the scale, in cm to km, that was used to draw the map.</p>
                <WorkingSpace height="h-14" />
                <InlineAnswer prefix="1 cm is to" suffix="km" marks={3} />
                {showAnswers && (
                  <AnswerBox title="10 (b)">
                    <p><em>AB</em> = 6.0 cm represents 30 km ⇒ 1 cm is to <strong>5 km</strong>.</p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(c)</span>
              <div className="flex-1">
                <p>A bridge is to be constructed such that it is equidistant from <em>AB</em> and <em>AC</em>.</p>
                <div className="flex items-baseline justify-between gap-2">
                  <p>Construct and mark with <em>M</em> the position of the bridge.</p>
                  <span className="shrink-0">[3]</span>
                </div>
                {showAnswers && (
                  <AnswerBox title="10 (c)">
                    <p>Construct the <strong>angle bisector of ∠<em>BAC</em></strong> and mark <strong><em>M</em></strong> where it meets the river (shown in green).</p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(d)</span>
              <div className="flex-1">
                <p>A perpendicular bisector of line <em>AC</em> is to be drawn.</p>
                <p>Describe the locus of all points represented by the perpendicular bisector.</p>
                <AnswerLines count={2} marks={1} />
                {showAnswers && (
                  <AnswerBox title="10 (d)">
                    <p><strong>The locus of all points equidistant from <em>A</em> and <em>C</em>.</strong></p>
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
