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
  RiverMapDiagram,
  SetsPQVennDiagram,
  TrapeziumSemicircleDiagram,
} from '@/components/maths/ExamDiagrams';

const CODE = '0178/03/M/J/26';

export function Paper3Part1({ showAnswers }: { showAnswers: boolean }) {
  return (
    <>
      {/* ============================ PAGE 2 ============================ */}
      <PageShell code={CODE}>
        <PageNumber n={2} />

        {/* Question 1 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">1</span>
          <div className="flex-1">
            <div className="flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>The Venn diagram shows the elements of set <em>P</em> and <em>Q</em> in the universal set.</p>

                <SetsPQVennDiagram />

                <div className="mt-3 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(i)</span>
                  <div className="flex-1">
                    <p>Write the type of numbers given to the elements of (<em>P</em> ∪ <em>Q</em>)′.</p>
                    <InlineAnswer marks={1} />
                    {showAnswers && (
                      <AnswerBox title="1 (a)(i)">
                        <p>Elements of (<em>P</em> ∪ <em>Q</em>)′ are {'{2, 3, 5, 7, 11, 13, 17, 19}'}: <strong>Prime numbers</strong></p>
                      </AnswerBox>
                    )}
                  </div>
                </div>

                <div className="mt-2 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(ii)</span>
                  <div className="flex-1">
                    <p>Describe <em>P</em> ∩ <em>Q</em>.</p>
                    <InlineAnswer marks={1} />
                    {showAnswers && (
                      <AnswerBox title="1 (a)(ii)">
                        <p><strong>Empty set</strong> (null set, ∅ or {'{}'}) — <em>P</em> and <em>Q</em> are disjoint (have no common elements).</p>
                      </AnswerBox>
                    )}
                  </div>
                </div>

                <div className="mt-2 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(iii)</span>
                  <div className="flex-1">
                    <p>Find <em>n</em>(<em>Q</em>)′.</p>
                    <InlineAnswer marks={1} />
                    {showAnswers && (
                      <AnswerBox title="1 (a)(iii)">
                        <p>Elements not in <em>Q</em>: {'{6, 12, 18, 2, 3, 5, 7, 11, 13, 17, 19}'} ⇒ 3 + 8 = <strong>11</strong></p>
                      </AnswerBox>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>In a class of 102 students,</p>
                <p>70 joined Mathematics club,</p>
                <p>60 joined Debate club,</p>
                <p>15 joined neither of the clubs.</p>
                <p className="mt-2">
                  By means of a Venn diagram or otherwise, find the number of students who joined
                  Mathematics club only.
                </p>
                <WorkingSpace height="h-24" />
                <InlineAnswer marks={3} />
                {showAnswers && (
                  <AnswerBox title="1 (b)">
                    <p><em>n</em>(<em>M</em> ∪ <em>D</em>) = 102 − 15 = 87</p>
                    <p><em>n</em>(<em>M</em> ∩ <em>D</em>) = 70 + 60 − 87 = 43</p>
                    <p>Mathematics club only = 70 − 43 = <strong>27</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 3 ============================ */}
      <PageShell code={CODE} turnOver>
        <PageNumber n={3} />

        {/* Question 2 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">2</span>
          <div className="flex-1">
            <div className="flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>Given the sequence 2, ………, 18, 54, 162, ………, …</p>
                <p className="mt-1">find the 2<sup>nd</sup> term and the 6<sup>th</sup> term of the sequence.</p>
                <div className="mt-2 space-y-1">
                  <InlineAnswer prefix={<span>2<sup>nd</sup> term =</span>} />
                  <InlineAnswer prefix={<span>6<sup>th</sup> term =</span>} marks={2} />
                </div>
                {showAnswers && (
                  <AnswerBox title="2 (a)">
                    <p>Geometric sequence with common ratio <em>r</em> = 54 ÷ 18 = 3.</p>
                    <p>2<sup>nd</sup> term = 2 × 3 = <strong>6</strong>; 6<sup>th</sup> term = 162 × 3 = <strong>486</strong></p>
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
                  <AnswerBox title="2 (b)">
                    <p>1st differences: 0, 2, 4, 6; 2nd differences: 2, 2, 2 (constant = 2 ⇒ 1<em>n</em><sup>2</sup>).</p>
                    <p>Sequence minus <em>n</em><sup>2</sup>: −2, −5, −8, −11, … (linear term −3<em>n</em> + 1).</p>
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
                      <AnswerBox title="2 (c)(i)">
                        <p><em>a</em> = 4, T<sub>5</sub> = 4 + <em>d</em>(5 − 1) = 16 ⇒ 4<em>d</em> = 12 ⇒ <strong><em>d</em> = 3</strong></p>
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
                      <AnswerBox title="2 (c)(ii)">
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

      {/* ============================ PAGE 4 ============================ */}
      <PageShell code={CODE}>
        <PageNumber n={4} />

        {/* Question 3 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">3</span>
          <div className="flex-1">
            <div className="flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>Teboho and Sebolelo share M72 000 in the ratio 3 : 5.</p>
                <p className="mt-2">Calculate</p>

                <div className="mt-2 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(i)</span>
                  <div className="flex-1">
                    <p>Teboho&apos;s share,</p>
                    <WorkingSpace height="h-20" />
                    <InlineAnswer prefix="M" marks={2} />
                    {showAnswers && (
                      <AnswerBox title="3 (a)(i)">
                        <p>Total parts = 3 + 5 = 8</p>
                        <p>Teboho&apos;s share = <Frac num={3} den={8} /> × 72 000 = <strong>M27 000</strong></p>
                      </AnswerBox>
                    )}
                  </div>
                </div>

                <div className="mt-3 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(ii)</span>
                  <div className="flex-1">
                    <p>the percentage of Sebolelo&apos;s share.</p>
                    <WorkingSpace height="h-24" />
                    <InlineAnswer suffix="%" marks={2} />
                    {showAnswers && (
                      <AnswerBox title="3 (a)(ii)">
                        <p><Frac num={5} den={8} /> × 100% = <strong>62.5%</strong></p>
                      </AnswerBox>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>
                  Lebeha invested part of M10 000 at 2.5% per annum simple interest and the remaining
                  at 1.9% per annum simple interest.
                </p>
                <p>He obtained the total interest of M678 after three years.</p>
                <p className="mt-2">Calculate the amount invested at 2.5%.</p>
                <WorkingSpace height="h-36" />
                <InlineAnswer prefix="M" marks={3} />
                {showAnswers && (
                  <AnswerBox title="3 (b)">
                    <p>Let <em>x</em> be invested at 2.5% and (10 000 − <em>x</em>) at 1.9%.</p>
                    <p>3(0.025<em>x</em>) + 3(0.019)(10 000 − <em>x</em>) = 678</p>
                    <p>0.075<em>x</em> + 570 − 0.057<em>x</em> = 678 ⇒ 0.018<em>x</em> = 108 ⇒ <em>x</em> = <strong>M6 000</strong></p>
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

        {/* Question 4 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">4</span>
          <div className="flex-1">
            <div className="flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>
                  In a binding company, machine A completes the pile every 25 minutes while machine B
                  completes the same pile every 30 minutes.
                </p>
                <p>The machines start binding at 8.00 a.m.</p>
                <p className="mt-2">Find</p>

                <div className="mt-2 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(i)</span>
                  <div className="flex-1">
                    <p>the total number of piles completed by both machines when they first release the completed piles at the same time,</p>
                    <WorkingSpace height="h-24" />
                    <InlineAnswer marks={3} />
                    {showAnswers && (
                      <AnswerBox title="4 (a)(i)">
                        <p>LCM(25, 30) = 150 minutes.</p>
                        <p>Machine A: 150 ÷ 25 = 6 piles; Machine B: 150 ÷ 30 = 5 piles.</p>
                        <p>Total piles = 6 + 5 = <strong>11</strong></p>
                      </AnswerBox>
                    )}
                  </div>
                </div>

                <div className="mt-3 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(ii)</span>
                  <div className="flex-1">
                    <p>the time at which both machines first release the completed piles at the same time.</p>
                    <WorkingSpace height="h-16" />
                    <InlineAnswer marks={2} />
                    {showAnswers && (
                      <AnswerBox title="4 (a)(ii)">
                        <p>150 minutes = 2 hours 30 minutes.</p>
                        <p>8.00 a.m. + 2 h 30 min = <strong>10.30 a.m.</strong> (or <strong>10:30</strong>)</p>
                      </AnswerBox>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>Mxolisi pays M18 000 for 30 pairs of shoes.</p>
                <p>He sells 15 pairs for M750 each, 10 pairs for M700 each and the rest for M650 each pair.</p>
                <p className="mt-2">Calculate his percentage profit.</p>
                <WorkingSpace height="h-20" />
                <InlineAnswer suffix="%" marks={3} />
                {showAnswers && (
                  <AnswerBox title="4 (b)">
                    <p>Remaining pairs = 30 − 15 − 10 = 5.</p>
                    <p>Total revenue = (15 × 750) + (10 × 700) + (5 × 650) = 11 250 + 7000 + 3250 = M21 500.</p>
                    <p>Profit = 21 500 − 18 000 = M3 500.</p>
                    <p>
                      Percentage profit = <Frac num={3500} den={18000} /> × 100% = <strong>19.4%</strong> (3 s.f., or 19<Frac num={4} den={9} />%)
                    </p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(c)</span>
              <div className="flex-1">
                <p>Sempe has a flock of 3200 sheep and sells 19.5% of them.</p>
                <p className="mt-1">Find the number of the remaining sheep.</p>
                <WorkingSpace height="h-14" />
                <InlineAnswer marks={2} />
                {showAnswers && (
                  <AnswerBox title="4 (c)">
                    <p>3200 × (1 − 0.195) = 3200 × 0.805 = <strong>2576</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 6 ============================ */}
      <PageShell code={CODE}>
        <PageNumber n={6} />

        {/* Question 5 */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">5</span>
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
                  <AnswerBox title="5 (a)">
                    <p>Measure <em>BC</em> directly on a 100% A4 printed copy (on this diagram scale: <strong>5.8 cm</strong>, accept ±0.2 cm).</p>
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
                  <AnswerBox title="5 (b)">
                    <p>Map distance <em>AB</em> = 6.0 cm represents 30 km.</p>
                    <p>Scale: 1 cm represents 30 ÷ 6 = <strong>5 km</strong>.</p>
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
                  <AnswerBox title="5 (c)">
                    <p>Construct the <strong>angle bisector of ∠<em>BAC</em></strong>. Mark <strong><em>M</em></strong> where it crosses the river (shown in green above).</p>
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
                  <AnswerBox title="5 (d)">
                    <p><strong>The locus of all points equidistant from village <em>A</em> and village <em>C</em>.</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 7 ============================ */}
      <PageShell code={CODE} turnOver>
        <PageNumber n={7} />

        {/* Question 6(a) */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">6</span>
          <div className="flex-1">
            <div className="flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>The diagram shows part of the trapezium after the semi-circle was cut.</p>
                <p><em>AB</em> = 26.8 cm, <em>BC</em> = 14.4 cm and diameter <em>DC</em> = 16 cm.</p>

                <TrapeziumSemicircleDiagram />

                <div className="mt-3 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(i)</span>
                  <div className="flex-1">
                    <p>Show that <em>AD</em> = 18 cm.</p>
                    <WorkingSpace height="h-28" />
                    <div className="text-right">[3]</div>
                    {showAnswers && (
                      <AnswerBox title="6 (a)(i)">
                        <p>Drop a perpendicular from <em>D</em> to <em>AB</em> at <em>E</em>: <em>DE</em> = 14.4 cm, <em>AE</em> = 26.8 − 16 = 10.8 cm.</p>
                        <p>
                          By Pythagoras&apos; theorem: <em>AD</em> = <Sqrt>10.8² + 14.4²</Sqrt> = <Sqrt>116.64 + 207.36</Sqrt> ={' '}
                          <Sqrt>324</Sqrt> = <strong>18 cm</strong>
                        </p>
                      </AnswerBox>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(ii)</span>
                  <div className="flex-1">
                    <p>Calculate the perimeter of the shaded region.</p>
                    <WorkingSpace height="h-28" />
                    <InlineAnswer suffix="cm" marks={3} />
                    {showAnswers && (
                      <AnswerBox title="6 (a)(ii)">
                        <p>Semicircular arc <em>DC</em> = <Frac num={1} den={2} /> × π × 16 = 8π ≈ 25.133 cm (or 25.136 cm using 3.142)</p>
                        <p>Perimeter = 26.8 + 14.4 + 25.133 + 18 = 84.333 cm ≈ <strong>84.3 cm</strong> (3 s.f.)</p>
                      </AnswerBox>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageShell>
    </>
  );
}
