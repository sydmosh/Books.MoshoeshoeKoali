'use client';

import {
  AnswerBox,
  AnswerLines,
  Frac,
  InlineAnswer,
  PageNumber,
  PageShell,
  WorkingSpace,
} from '@/components/maths/ExamPaperShared';
import {
  ConeFromSectorDiagram,
  LinearProgrammingGrid,
  SectorDiagram,
  SpeedHistogramGrid,
  WaterConeDiagram,
} from '@/components/maths/ExamDiagrams';

const CODE = '0178/04/M/J/26';

export function Paper4Part1({ showAnswers }: { showAnswers: boolean }) {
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
                <p>Teboho and Sebolelo share M72 000 in the ratio 3 : 5.</p>
                <p className="mt-1">Calculate</p>

                <div className="mt-2 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(i)</span>
                  <div className="flex-1">
                    <p>Teboho&apos;s share,</p>
                    <WorkingSpace height="h-16" />
                    <InlineAnswer prefix="M" marks={2} />
                    {showAnswers && (
                      <AnswerBox title="1 (a)(i)">
                        <p><Frac num={3} den={8} /> × 72 000 = <strong>M27 000</strong></p>
                      </AnswerBox>
                    )}
                  </div>
                </div>

                <div className="mt-2 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(ii)</span>
                  <div className="flex-1">
                    <p>the percentage of Sebolelo&apos;s share.</p>
                    <WorkingSpace height="h-14" />
                    <InlineAnswer suffix="%" marks={2} />
                    {showAnswers && (
                      <AnswerBox title="1 (a)(ii)">
                        <p><Frac num={5} den={8} /> × 100% = <strong>62.5%</strong></p>
                      </AnswerBox>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>
                  Lebeha invested part of M10 000 at 2.5% per annum simple interest and the remaining
                  amount at 1.9% per annum simple interest.
                </p>
                <p>He obtained a total interest of M678 after three years.</p>
                <p className="mt-1">Calculate the amount invested at 2.5%.</p>
                <WorkingSpace height="h-24" />
                <InlineAnswer prefix="M" marks={3} />
                {showAnswers && (
                  <AnswerBox title="1 (b)">
                    <p>3(0.025<em>x</em>) + 3(0.019)(10 000 − <em>x</em>) = 678</p>
                    <p>0.018<em>x</em> + 570 = 678 ⇒ 0.018<em>x</em> = 108 ⇒ <em>x</em> = <strong>M6 000</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(c)</span>
              <div className="flex-1">
                <p>The value of the car depreciates at the rate of 5% <strong>every</strong> year.</p>
                <p>The value of the car is now M83 800.48.</p>
                <p className="mt-1">Calculate the value of the car 7 years ago.</p>
                <WorkingSpace height="h-24" />
                <InlineAnswer prefix="M" marks={3} />
                {showAnswers && (
                  <AnswerBox title="1 (c)">
                    <p><em>V</em><sub>0</sub> × (1 − 0.05)<sup>7</sup> = 83 800.48</p>
                    <p>
                      <em>V</em><sub>0</sub> = <Frac num="83 800.48" den={<span>0.95<sup>7</sup></span>} /> ={' '}
                      <Frac num="83 800.48" den="0.6983373" /> = <strong>M120 000</strong>
                    </p>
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
            <p>The farmer sells beans in small packets each of mass 6 kg and large packets each of mass 10 kg.</p>
            <p>He sells <em>x</em> small packets and <em>y</em> large packets.</p>
            <p>Today, he sells more than 90 kg of beans.</p>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>Show that 3<em>x</em> + 5<em>y</em> &gt; 45.</p>
                <WorkingSpace height="h-14" />
                <div className="text-right">[1]</div>
                {showAnswers && (
                  <AnswerBox title="2 (a)">
                    <p>6<em>x</em> + 10<em>y</em> &gt; 90. Divide by 2: <strong>3<em>x</em> + 5<em>y</em> &gt; 45</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>He sells more large packets than small packets.</p>
                <p>He sells not more than 8 large packets.</p>
                <p className="mt-1">Write two inequalities to show this information.</p>
                <div className="ml-auto max-w-xs">
                  <AnswerLines count={2} marks={2} />
                </div>
                {showAnswers && (
                  <AnswerBox title="2 (b)">
                    <p><strong><em>y</em> &gt; <em>x</em></strong> (or <em>x</em> &lt; <em>y</em>) and <strong><em>y</em> ≤ 8</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(c)</span>
              <div className="flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <p>Use the inequalities to determine the feasible region.</p>
                  <span className="shrink-0">[3]</span>
                </div>
                <LinearProgrammingGrid showAnswers={showAnswers} />
                {showAnswers && (
                  <AnswerBox title="2 (c)">
                    <p>Draw dashed lines 3<em>x</em> + 5<em>y</em> = 45 and <em>y</em> = <em>x</em>, and solid line <em>y</em> = 8.</p>
                    <p>Feasible region <em>R</em> lies above 3<em>x</em> + 5<em>y</em> = 45, above <em>y</em> = <em>x</em>, and on or below <em>y</em> = 8 (shaded in green).</p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(d)</span>
              <div className="flex-1">
                <p>Find the smallest total mass of beans the farmer can sell.</p>
                <InlineAnswer suffix="kg" marks={2} />
                {showAnswers && (
                  <AnswerBox title="2 (d)">
                    <p>Since <em>x</em>, <em>y</em> are integers and 3<em>x</em> + 5<em>y</em> &gt; 45, the smallest integer value of 3<em>x</em> + 5<em>y</em> is 46.</p>
                    <p>At (<em>x</em>, <em>y</em>) = (2, 8) inside <em>R</em>: 6(2) + 10(8) = 12 + 80 = <strong>92 kg</strong></p>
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

        {/* Question 3 (a)-(d) */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">3</span>
          <div className="flex-1">
            <p>The table shows the speed, <em>s</em>, of the cars in kilometres per hour (km/h), passing a particular point.</p>

            <table className="my-4 w-full border-collapse border border-black text-center text-[12.5px]">
              <tbody>
                <tr>
                  <th className="border border-black px-2 py-1.5 text-left font-normal">speed (km/h)</th>
                  <td className="border border-black px-2 py-1.5">40 &lt; <em>s</em> ≤ 50</td>
                  <td className="border border-black px-2 py-1.5">50 &lt; <em>s</em> ≤ 60</td>
                  <td className="border border-black px-2 py-1.5">60 &lt; <em>s</em> ≤ 64</td>
                  <td className="border border-black px-2 py-1.5">64 &lt; <em>s</em> ≤ 70</td>
                  <td className="border border-black px-2 py-1.5">70 &lt; <em>s</em> ≤ 80</td>
                </tr>
                <tr>
                  <th className="border border-black px-2 py-1.5 text-left font-normal">frequency</th>
                  <td className="border border-black px-2 py-1.5">3</td>
                  <td className="border border-black px-2 py-1.5">14</td>
                  <td className="border border-black px-2 py-1.5">6</td>
                  <td className="border border-black px-2 py-1.5">12</td>
                  <td className="border border-black px-2 py-1.5">15</td>
                </tr>
              </tbody>
            </table>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>Calculate the sector angle for the speed 60 &lt; <em>s</em> ≤ 70.</p>
                <WorkingSpace height="h-14" />
                <InlineAnswer suffix="°" marks={2} />
                {showAnswers && (
                  <AnswerBox title="3 (a)">
                    <p>Total = 3 + 14 + 6 + 12 + 15 = 50; frequency for 60 &lt; <em>s</em> ≤ 70 is 6 + 12 = 18.</p>
                    <p>Angle = <Frac num={18} den={50} /> × 360° = <strong>129.6°</strong></p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>Estimate the number of cars whose speed was less than 68 km/h.</p>
                <WorkingSpace height="h-14" />
                <InlineAnswer marks={2} />
                {showAnswers && (
                  <AnswerBox title="3 (b)">
                    <p>
                      3 + 14 + 6 + <Frac num="68 − 64" den="70 − 64" /> × 12 = 23 + <Frac num={4} den={6} /> × 12 = 23 + 8 ={' '}
                      <strong>31</strong>
                    </p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(c)</span>
              <div className="flex-1">
                <p>Two cars are chosen at random.</p>
                <p>Calculate the probability that one car had a speed greater than 70 km/h and the other had the speed of 60 km/h or less.</p>
                <WorkingSpace height="h-20" />
                <InlineAnswer marks={2} />
                {showAnswers && (
                  <AnswerBox title="3 (c)">
                    <p>Speed &gt; 70: 15 cars; speed ≤ 60: 3 + 14 = 17 cars.</p>
                    <p>
                      <em>P</em> = 2 × <Frac num={15} den={50} /> × <Frac num={17} den={49} /> ={' '}
                      <strong><Frac num={51} den={245} /></strong> (≈ 0.208)
                    </p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(d)</span>
              <div className="flex-1">
                <p>Calculate an estimate of the mean speed.</p>
                <WorkingSpace height="h-20" />
                <InlineAnswer suffix="km/h" marks={4} />
                {showAnswers && (
                  <AnswerBox title="3 (d)">
                    <p>Midpoints: 45, 55, 62, 67, 75</p>
                    <p>Σ(<em>fx</em>) = 3(45) + 14(55) + 6(62) + 12(67) + 15(75) = 135 + 770 + 372 + 804 + 1125 = 3206</p>
                    <p>Mean = <Frac num={3206} den={50} /> = <strong>64.12 km/h</strong> (or <strong>64.1 km/h</strong> to 3 s.f.)</p>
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

        {/* Question 3 (e)-(f) */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold" />
          <div className="flex-1">
            <div className="flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(e)</span>
              <div className="flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <p>Use the information from the table to complete the histogram.</p>
                  <span className="shrink-0">[3]</span>
                </div>
                <SpeedHistogramGrid showAnswers={showAnswers} />
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(f)</span>
              <div className="flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <p>Hence, draw a frequency polygon.</p>
                  <span className="shrink-0">[2]</span>
                </div>
                {showAnswers && (
                  <AnswerBox title="3 (e) & (f)">
                    <p>Frequency densities (freq ÷ class width):</p>
                    <ul className="list-disc pl-5">
                      <li>40 &lt; <em>s</em> ≤ 50: 3 ÷ 10 = 0.3 (given)</li>
                      <li>50 &lt; <em>s</em> ≤ 60: 14 ÷ 10 = <strong>1.4</strong></li>
                      <li>60 &lt; <em>s</em> ≤ 64: 6 ÷ 4 = <strong>1.5</strong></li>
                      <li>64 &lt; <em>s</em> ≤ 70: 12 ÷ 6 = <strong>2.0</strong></li>
                      <li>70 &lt; <em>s</em> ≤ 80: 15 ÷ 10 = <strong>1.5</strong></li>
                    </ul>
                    <p>Frequency polygon (red) joins the top midpoints: (45, 0.3), (55, 1.4), (62, 1.5), (67, 2.0), (75, 1.5).</p>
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

        {/* Question 4(a) */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold">4</span>
          <div className="flex-1">
            <div className="flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(a)</span>
              <div className="flex-1">
                <p>The diagram shows a sector of a circle which has radius 14 cm and an angle of 120°.</p>

                <SectorDiagram />

                <div className="mt-2 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(i)</span>
                  <div className="flex-1">
                    <p>Calculate the area of the sector.</p>
                    <WorkingSpace height="h-14" />
                    <InlineAnswer suffix="cm²" marks={2} />
                    {showAnswers && (
                      <AnswerBox title="4 (a)(i)">
                        <p>
                          Area = <Frac num={120} den={360} /> × π × 14<sup>2</sup> = <Frac num={196} den={3} />π ≈{' '}
                          <strong>205 cm<sup>2</sup></strong> (205.25 cm<sup>2</sup>)
                        </p>
                      </AnswerBox>
                    )}
                  </div>
                </div>

                <div className="mt-3 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(ii)</span>
                  <div className="flex-1">
                    <p>Show that the arc length of the sector is 29.3 correct to 1 decimal place.</p>
                    <WorkingSpace height="h-16" />
                    <div className="text-right">[2]</div>
                    {showAnswers && (
                      <AnswerBox title="4 (a)(ii)">
                        <p>
                          Arc length = <Frac num={120} den={360} /> × 2π × 14 = <Frac num={28} den={3} />π = 29.3215… cm ={' '}
                          <strong>29.3 cm</strong> (1 d.p.)
                        </p>
                      </AnswerBox>
                    )}
                  </div>
                </div>

                <div className="mt-3 flex items-start gap-2">
                  <span className="w-8 shrink-0 font-bold">(iii)</span>
                  <div className="flex-1">
                    <p>The diagram shows a cone made from the sector.</p>
                    <ConeFromSectorDiagram />
                    <p>Calculate the radius of the cone.</p>
                    <WorkingSpace height="h-14" />
                    <InlineAnswer prefix={<span><em>r</em> =</span>} suffix="cm" marks={2} />
                    {showAnswers && (
                      <AnswerBox title="4 (a)(iii)">
                        <p>
                          2π<em>r</em> = <Frac num={28} den={3} />π ⇒ <em>r</em> = <Frac num={14} den={3} /> ≈{' '}
                          <strong>4.67 cm</strong> (or 4.66 cm using 29.3)
                        </p>
                      </AnswerBox>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageShell>

      {/* ============================ PAGE 7 ============================ */}
      <PageShell code={CODE} turnOver>
        <PageNumber n={7} />

        {/* Question 4(b)-(c) */}
        <div className="flex items-start gap-3 text-[13.5px] leading-snug">
          <span className="w-5 shrink-0 font-bold" />
          <div className="flex-1">
            <div className="flex items-start gap-2">
              <span className="w-7 shrink-0 font-bold">(b)</span>
              <div className="flex-1">
                <p>The diagram shows a cone with 33.5 cm<sup>3</sup> of water inside.</p>
                <p>The radius of the cone is 3 cm while the radius at the level of the water is 2 cm.</p>

                <WaterConeDiagram />

                <p className="mt-2">Calculate the volume of water needed to fill up the cone.</p>
                <WorkingSpace height="h-28" />
                <InlineAnswer suffix="cm³" marks={4} />
                {showAnswers && (
                  <AnswerBox title="4 (b)">
                    <p>Similar cones: scale factor of lengths = <Frac num={3} den={2} />, so volume ratio = (<Frac num={3} den={2} />)<sup>3</sup> = <Frac num={27} den={8} />.</p>
                    <p>Total volume of cone = 33.5 × <Frac num={27} den={8} /> = 113.0625 cm<sup>3</sup>.</p>
                    <p>Volume needed = 113.0625 − 33.5 = 79.5625 cm<sup>3</sup> ≈ <strong>79.6 cm<sup>3</sup></strong> (3 s.f.)</p>
                  </AnswerBox>
                )}
              </div>
            </div>

            <div className="mt-6 flex items-start gap-2 border-t border-slate-200 pt-4">
              <span className="w-7 shrink-0 font-bold">(c)</span>
              <div className="flex-1">
                <p>Calculate the volume of the cylinder of height 2.5 m and radius of 0.8 m.</p>
                <WorkingSpace height="h-24" />
                <InlineAnswer suffix="m³" marks={2} />
                {showAnswers && (
                  <AnswerBox title="4 (c)">
                    <p><em>V</em> = π<em>r</em><sup>2</sup><em>h</em> = π × (0.8)<sup>2</sup> × 2.5 = 1.6π ≈ <strong>5.03 m<sup>3</sup></strong> (3 s.f.)</p>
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
