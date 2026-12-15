'use client';

/* ------------------------------------------------------------------ */
/*  Clean SVG Diagrams for ECoL 0178 May/June 2026 Maths Papers       */
/* ------------------------------------------------------------------ */

export function ThreeCirclesDiagram() {
  // Centres: X=(80,145), Y=(80,65), Z=(160,145), radius r=40
  // YZ direction = (1,1)/sqrt(2) => P = Y + 40*(1,1)/sqrt(2) = (108.28, 93.28), Q = Z - 40*(1,1)/sqrt(2) = (131.72, 116.72)
  return (
    <svg viewBox="0 0 240 215" className="mx-auto my-3 w-[230px] select-none" aria-label="Three tangent circles">
      <circle cx="80" cy="65" r="40" fill="none" stroke="#111" strokeWidth="1.4" />
      <circle cx="80" cy="145" r="40" fill="none" stroke="#111" strokeWidth="1.4" />
      <circle cx="160" cy="145" r="40" fill="none" stroke="#111" strokeWidth="1.4" />

      {/* Right-angle triangle XYZ */}
      <polyline points="80,65 80,145 160,145 80,65" fill="none" stroke="#111" strokeWidth="1.3" />
      {/* Right angle symbol at X */}
      <polyline points="80,133 92,133 92,145" fill="none" stroke="#111" strokeWidth="1.2" />

      {/* Points */}
      <circle cx="80" cy="65" r="2.2" fill="#111" />
      <circle cx="80" cy="145" r="2.2" fill="#111" />
      <circle cx="160" cy="145" r="2.2" fill="#111" />
      <circle cx="108.3" cy="93.3" r="2.2" fill="#111" />
      <circle cx="131.7" cy="116.7" r="2.2" fill="#111" />

      <text x="64" y="64" fontSize="13" fontStyle="italic" fill="#111">Y</text>
      <text x="63" y="152" fontSize="13" fontStyle="italic" fill="#111">X</text>
      <text x="167" y="152" fontSize="13" fontStyle="italic" fill="#111">Z</text>
      <text x="112" y="90" fontSize="13" fontStyle="italic" fill="#111">P</text>
      <text x="133" y="114" fontSize="13" fontStyle="italic" fill="#111">Q</text>
    </svg>
  );
}

export function FootballVolleyballVenn({ showAnswers = false }: { showAnswers?: boolean }) {
  return (
    <svg viewBox="0 0 320 155" className="mx-auto my-3 w-[300px] border border-black bg-white select-none" aria-label="Venn diagram for football and volleyball">
      <ellipse cx="118" cy="74" rx="82" ry="48" fill="none" stroke="#111" strokeWidth="1.4" />
      <ellipse cx="202" cy="74" rx="82" ry="48" fill="none" stroke="#111" strokeWidth="1.4" />
      <text x="48" y="34" fontSize="13" fontStyle="italic" fill="#111">F</text>
      <text x="264" y="34" fontSize="13" fontStyle="italic" fill="#111">V</text>
      <text x="72" y="79" fontSize="13" fill="#111">0.2</text>
      <text x="155" y="79" fontSize="13" fontStyle="italic" fill={showAnswers ? '#047857' : '#111'}>
        {showAnswers ? '0.25' : 'm'}
      </text>
      <text x="234" y="79" fontSize="13" fontStyle="italic" fill={showAnswers ? '#047857' : '#111'}>
        {showAnswers ? '0.45' : 'n'}
      </text>
      <text x="151" y="142" fontSize="13" fill="#111">0.1</text>
    </svg>
  );
}

export function RectSemicircleDiagram() {
  return (
    <svg viewBox="0 0 300 170" className="mx-auto my-3 w-[270px] select-none" aria-label="Rectangle with semicircle">
      {/* Dashed top diameter */}
      <line x1="40" y1="30" x2="240" y2="30" stroke="#111" strokeWidth="1.1" strokeDasharray="4 4" />
      {/* Center tick & radius arrow */}
      <line x1="140" y1="26" x2="140" y2="34" stroke="#111" strokeWidth="1.2" />
      <line x1="140" y1="30" x2="240" y2="30" stroke="#111" strokeWidth="1.1" />
      <polygon points="140,30 147,27 147,33" fill="#111" />
      <text x="188" y="21" fontSize="13" fontStyle="italic" fill="#111">r</text>

      {/* Left, bottom, right rectangle edges */}
      <polyline points="40,30 40,140 240,140 240,30" fill="none" stroke="#111" strokeWidth="1.5" />
      {/* Semicircle curving downwards from (40,30) to (240,30), radius 100 */}
      <path d="M 40 30 A 100 100 0 0 0 240 30" fill="none" stroke="#111" strokeWidth="1.5" />

      <text x="250" y="90" fontSize="13" fontStyle="italic" fill="#111">l</text>
    </svg>
  );
}

export function LinePQGraphDiagram() {
  return (
    <svg viewBox="0 0 320 240" className="mx-auto my-3 w-[290px] select-none" aria-label="Graph of line y = 2x - 3">
      {/* y-axis */}
      <line x1="55" y1="228" x2="55" y2="14" stroke="#111" strokeWidth="1.4" />
      <polygon points="55,10 51,18 59,18" fill="#111" />
      <text x="41" y="20" fontSize="13" fontStyle="italic" fill="#111">y</text>

      {/* x-axis */}
      <line x1="30" y1="175" x2="295" y2="175" stroke="#111" strokeWidth="1.4" />
      <polygon points="300,175 292,171 292,179" fill="#111" />
      <text x="294" y="191" fontSize="13" fontStyle="italic" fill="#111">x</text>

      {/* Line y = 2x - 3: at x=0 -> P(55, 205), at x=1.5 -> R(85, 175), up to (210, 50) */}
      <line x1="42" y1="218" x2="215" y2="45" stroke="#111" strokeWidth="1.5" />
      <text x="220" y="54" fontSize="13" fontStyle="italic" fill="#111">y = 2x − 3</text>

      {/* Points P, Q, R */}
      <circle cx="55" cy="205" r="2.8" fill="#111" />
      <text x="41" y="210" fontSize="13" fontStyle="italic" fill="#111">P</text>

      <circle cx="85" cy="175" r="2.8" fill="#111" />
      <text x="86" y="191" fontSize="13" fontStyle="italic" fill="#111">R</text>

      <circle cx="55" cy="60" r="2.8" fill="#111" />
      <text x="40" y="64" fontSize="13" fontStyle="italic" fill="#111">Q</text>
    </svg>
  );
}

export function ParallelLinesReflexDiagram() {
  // Exact intersections: B=(165, 82), C=(230, 160), D=(50, 155)
  // FB: (55, 54.5) -> (165, 82) [slope 0.25]
  // DE: (50, 155) -> (225, 198.75) [slope 0.25]
  // ABC: (115, 22) -> (165, 82) -> (230, 160) [slope 1.2]
  return (
    <svg viewBox="0 0 320 215" className="mx-auto my-3 w-[290px] select-none" aria-label="Parallel lines FB and DE with reflex angle EDC">
      {/* Line FB */}
      <line x1="55" y1="54.5" x2="165" y2="82" stroke="#111" strokeWidth="1.4" />
      <polygon points="118,70.2 108,63.5 110,72.5" fill="#111" />

      {/* Line DE */}
      <line x1="50" y1="155" x2="225" y2="198.75" stroke="#111" strokeWidth="1.4" />
      <polygon points="155,181.2 145,174.5 147,183.5" fill="#111" />

      {/* Straight line ABC */}
      <line x1="115" y1="22" x2="230" y2="160" stroke="#111" strokeWidth="1.4" />
      {/* Segment CD */}
      <line x1="230" y1="160" x2="50" y2="155" stroke="#111" strokeWidth="1.4" />

      <text x="103" y="20" fontSize="13" fontStyle="italic" fill="#111">A</text>
      <text x="41" y="55" fontSize="13" fontStyle="italic" fill="#111">F</text>
      <text x="174" y="81" fontSize="13" fontStyle="italic" fill="#111">B</text>
      <text x="236" y="165" fontSize="13" fontStyle="italic" fill="#111">C</text>
      <text x="35" y="160" fontSize="13" fontStyle="italic" fill="#111">D</text>
      <text x="229" y="203" fontSize="13" fontStyle="italic" fill="#111">E</text>

      {/* Angle 30 at B */}
      <path d="M 140.8 76 A 25 25 0 0 1 149 62.8" fill="none" stroke="#111" strokeWidth="1.1" />
      <text x="120" y="65" fontSize="12" fill="#111">30°</text>

      {/* Angle 55 at C */}
      <path d="M 212 138.4 A 28 28 0 0 0 202 159.2" fill="none" stroke="#111" strokeWidth="1.1" />
      <text x="180" y="150" fontSize="12" fill="#111">55°</text>

      {/* Reflex angle arc at D */}
      <path d="M 73.3 160.8 A 24 24 0 1 1 74 155.7" fill="none" stroke="#111" strokeWidth="1.1" />

      <text x="242" y="50" fontSize="11" fill="#111">NOT TO</text>
      <text x="242" y="63" fontSize="11" fill="#111">SCALE</text>
    </svg>
  );
}

export function TBlockCuboidsDiagram() {
  // T-shaped prism: front face shaded, length 20cm going back-right
  return (
    <svg viewBox="0 0 420 220" className="mx-auto my-3 w-[380px] select-none" aria-label="T-shaped block made of cuboids">
      {/* Shaded front T face */}
      <polygon
        points="65,65 205,65 205,95 148,95 148,185 108,185 108,95 65,95"
        fill="#d1d5db"
        stroke="#111"
        strokeWidth="1.4"
      />
      {/* Top 3D extrusion (dx=125, dy=-40) */}
      <polyline points="65,65 190,25 330,25 205,65" fill="none" stroke="#111" strokeWidth="1.4" />
      <polyline points="330,25 330,55 205,95" fill="none" stroke="#111" strokeWidth="1.4" />
      <line x1="273" y1="73" x2="273" y2="145" stroke="#111" strokeWidth="1.3" />
      <line x1="273" y1="145" x2="148" y2="185" stroke="#111" strokeWidth="1.4" />
      {/* Hidden dashed edges */}
      <line x1="108" y1="95" x2="233" y2="55" stroke="#111" strokeWidth="1.1" strokeDasharray="4 4" />
      <line x1="233" y1="55" x2="330" y2="55" stroke="#111" strokeWidth="1.1" strokeDasharray="4 4" />
      <line x1="233" y1="55" x2="233" y2="145" stroke="#111" strokeWidth="1.1" strokeDasharray="4 4" />
      <line x1="233" y1="145" x2="273" y2="145" stroke="#111" strokeWidth="1.1" strokeDasharray="4 4" />
      <line x1="233" y1="145" x2="108" y2="185" stroke="#111" strokeWidth="1.1" strokeDasharray="4 4" />
      <line x1="148" y1="95" x2="273" y2="55" stroke="#111" strokeWidth="1.1" strokeDasharray="4 4" />

      {/* Dimension lines & labels */}
      <line x1="42" y1="65" x2="42" y2="185" stroke="#111" strokeWidth="1.3" />
      <text x="5" y="128" fontSize="12" fill="#111">10 cm</text>

      <text x="122" y="59" fontSize="12" fill="#111">11 cm</text>
      <text x="210" y="88" fontSize="12" fill="#111">3 cm</text>
      <text x="116" y="201" fontSize="12" fill="#111">3 cm</text>

      <line x1="165" y1="196" x2="290" y2="155" stroke="#111" strokeWidth="1.3" />
      <text x="235" y="188" fontSize="12" fill="#111">20 cm</text>

      <text x="342" y="102" fontSize="11" fill="#111">NOT TO</text>
      <text x="342" y="115" fontSize="11" fill="#111">SCALE</text>
    </svg>
  );
}

export function TriangleARotationGrid({ showAnswers = false }: { showAnswers?: boolean }) {
  // x: -6..6 (12 cols), y: -2..6 (8 rows), step = 28
  const step = 28;
  const ox = 20 + 6 * step; // x=0
  const oy = 18 + 6 * step; // y=0
  const px = (x: number) => ox + x * step;
  const py = (y: number) => oy - y * step;

  return (
    <svg viewBox="0 0 385 268" className="mx-auto my-3 w-[370px] select-none" aria-label="Grid with triangle A">
      {/* Grid lines */}
      {Array.from({ length: 13 }).map((_, i) => {
        const x = i - 6;
        return (
          <line
            key={`vx-${x}`}
            x1={px(x)}
            y1={py(6)}
            x2={px(x)}
            y2={py(-2)}
            stroke={x === 0 ? '#111' : '#9ca3af'}
            strokeWidth={x === 0 ? 1.5 : 0.8}
            strokeDasharray={x === 0 ? undefined : '3 3'}
          />
        );
      })}
      {Array.from({ length: 9 }).map((_, i) => {
        const y = i - 2;
        return (
          <line
            key={`hy-${y}`}
            x1={px(-6)}
            y1={py(y)}
            x2={px(6)}
            y2={py(y)}
            stroke={y === 0 ? '#111' : '#9ca3af'}
            strokeWidth={y === 0 ? 1.5 : 0.8}
            strokeDasharray={y === 0 ? undefined : '3 3'}
          />
        );
      })}

      {/* Arrows */}
      <polygon points={`${ox},8 ${ox - 4},16 ${ox + 4},16`} fill="#111" />
      <text x={ox - 12} y="16" fontSize="12" fontStyle="italic" fill="#111">y</text>
      <polygon points={`${px(6) + 12},${oy} ${px(6) + 4},${oy - 4} ${px(6) + 4},${oy + 4}`} fill="#111" />
      <text x={px(6) + 14} y={oy + 4} fontSize="12" fontStyle="italic" fill="#111">x</text>

      {/* Axis labels */}
      {[-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6].map((x) => (
        <text key={`lx-${x}`} x={px(x)} y={oy + 13} textAnchor="middle" fontSize="10" fill="#111">
          {x}
        </text>
      ))}
      {[-2, -1, 1, 2, 3, 4, 5, 6].map((y) => (
        <text key={`ly-${y}`} x={ox - 9} y={py(y) + 3} textAnchor="end" fontSize="10" fill="#111">
          {y}
        </text>
      ))}
      <text x={ox - 7} y={oy + 13} textAnchor="end" fontSize="10" fill="#111">0</text>

      {/* Triangle A: (3,2), (3,4), (6,1) */}
      <polygon
        points={`${px(3)},${py(2)} ${px(3)},${py(4)} ${px(6)},${py(1)}`}
        fill="rgba(0,0,0,0.03)"
        stroke="#111"
        strokeWidth="1.6"
      />
      <text x={px(3.9)} y={py(2.2)} fontSize="12" fontStyle="italic" fontWeight="bold" fill="#111">A</text>

      {/* Answer overlay: Centre (2,0) & rotated triangle (0,1), (-2,1), (1,4) */}
      {showAnswers && (
        <g>
          <circle cx={px(2)} cy={py(0)} r="3.5" fill="#059669" />
          <polygon
            points={`${px(0)},${py(1)} ${px(-2)},${py(1)} ${px(1)},${py(4)}`}
            fill="rgba(5,150,105,0.18)"
            stroke="#059669"
            strokeWidth="2"
          />
          <text x={px(-0.4)} y={py(1.7)} fontSize="12" fontWeight="bold" fill="#047857">A&apos;</text>
        </g>
      )}
    </svg>
  );
}

export function LineOPAngleDiagram() {
  return (
    <svg viewBox="0 0 220 175" className="mx-auto my-2 w-[200px] select-none" aria-label="Line OP with point (8, 15)">
      <line x1="40" y1="150" x2="40" y2="18" stroke="#111" strokeWidth="1.3" />
      <polygon points="40,12 36,20 44,20" fill="#111" />
      <line x1="40" y1="150" x2="175" y2="150" stroke="#111" strokeWidth="1.3" />
      <polygon points="180,150 172,146 172,154" fill="#111" />
      <line x1="40" y1="150" x2="132" y2="28" stroke="#111" strokeWidth="1.4" />
      <path d="M 64 150 A 24 24 0 0 0 54 131" fill="none" stroke="#111" strokeWidth="1.1" />
      <text x="64" y="143" fontSize="12" fontStyle="italic" fill="#111">θ</text>
      <text x="27" y="162" fontSize="12" fill="#111">0</text>
      <text x="137" y="28" fontSize="12" fontStyle="italic" fill="#111">P(8,15)</text>
    </svg>
  );
}

export function BarChartCardsDiagram() {
  // frequencies: A=5, B=7, C=3
  const stepY = 24;
  const baseY = 225;
  return (
    <svg viewBox="0 0 320 265" className="mx-auto my-3 w-[290px] select-none" aria-label="Bar chart of cards A, B, and C">
      <line x1="75" y1={baseY} x2="75" y2="15" stroke="#111" strokeWidth="1.3" />
      <polygon points="75,10 71,18 79,18" fill="#111" />
      <line x1="75" y1={baseY} x2="290" y2={baseY} stroke="#111" strokeWidth="1.3" />
      <polygon points="295,225 287,221 287,229" fill="#111" />

      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((f) => {
        const y = baseY - f * stepY;
        return (
          <g key={f}>
            <line x1="71" y1={y} x2="75" y2={y} stroke="#111" strokeWidth="1.2" />
            <text x="68" y={y + 4} textAnchor="end" fontSize="11" fill="#111">{f}</text>
          </g>
        );
      })}

      {/* Bars */}
      <rect x="95" y={baseY - 5 * stepY} width="32" height={5 * stepY} fill="#fff" stroke="#111" strokeWidth="1.3" />
      <rect x="165" y={baseY - 7 * stepY} width="32" height={7 * stepY} fill="#fff" stroke="#111" strokeWidth="1.3" />
      <rect x="235" y={baseY - 3 * stepY} width="32" height={3 * stepY} fill="#fff" stroke="#111" strokeWidth="1.3" />

      <text x="111" y="241" textAnchor="middle" fontSize="12" fontStyle="italic" fill="#111">A</text>
      <text x="181" y="241" textAnchor="middle" fontSize="12" fontStyle="italic" fill="#111">B</text>
      <text x="251" y="241" textAnchor="middle" fontSize="12" fontStyle="italic" fill="#111">C</text>

      <text x="181" y="258" textAnchor="middle" fontSize="12" fill="#111">cards</text>
      <text x="10" y="135" fontSize="12" fill="#111">frequency</text>
    </svg>
  );
}

export function RightTriangleDCADiagram() {
  return (
    <svg viewBox="0 0 260 120" className="mx-auto my-2 w-[240px] select-none" aria-label="Right-angled triangle ABC and straight line BCD">
      <line x1="25" y1="90" x2="225" y2="90" stroke="#111" strokeWidth="1.4" />
      <line x1="225" y1="90" x2="225" y2="20" stroke="#111" strokeWidth="1.4" />
      <line x1="115" y1="90" x2="225" y2="20" stroke="#111" strokeWidth="1.4" />
      <text x="22" y="106" fontSize="12" fontStyle="italic" fill="#111">D</text>
      <text x="112" y="106" fontSize="12" fontStyle="italic" fill="#111">C</text>
      <text x="220" y="106" fontSize="12" fontStyle="italic" fill="#111">B</text>
      <text x="222" y="15" fontSize="12" fontStyle="italic" fill="#111">A</text>
    </svg>
  );
}

export function CircleDiameterKMDiagram() {
  // Circle centre O=(140, 120), r=92
  // K at 208 deg -> (54.7, 85.6), M at 28 deg -> (221.2, 163.2) -> diameter passes through O
  // L at -82 deg -> (152.8, 28.9)
  // J at 168 deg -> (50.0, 139.1)
  // N at 105 deg -> (116.2, 208.9)
  const K = [59, 75];
  const M = [221, 165];
  const L = [152, 29];
  const J = [49, 135];
  const N = [115, 208];
  return (
    <svg viewBox="0 0 320 235" className="mx-auto my-3 w-[300px] select-none" aria-label="Circle with diameter KM">
      <circle cx="140" cy="120" r="92" fill="none" stroke="#111" strokeWidth="1.4" />
      <circle cx="140" cy="120" r="2.2" fill="#111" />
      <text x="139" y="112" fontSize="12" fontStyle="italic" fill="#111">O</text>

      {/* Diameter KM */}
      <line x1={K[0]} y1={K[1]} x2={M[0]} y2={M[1]} stroke="#111" strokeWidth="1.3" />
      {/* Chords */}
      <polyline points={`${K[0]},${K[1]} ${L[0]},${L[1]} ${M[0]},${M[1]} ${N[0]},${N[1]} ${J[0]},${J[1]} ${L[0]},${L[1]}`} fill="none" stroke="#111" strokeWidth="1.3" />
      <line x1={K[0]} y1={K[1]} x2={J[0]} y2={J[1]} stroke="#111" strokeWidth="1.2" />

      {/* Angle 65 at L */}
      <path d="M 134 48 A 24 24 0 0 0 161 51" fill="none" stroke="#111" strokeWidth="1.1" />
      <text x="138" y="65" fontSize="11.5" fill="#111">65°</text>

      <text x="43" y="75" fontSize="12" fontStyle="italic" fill="#111">K</text>
      <text x="150" y="21" fontSize="12" fontStyle="italic" fill="#111">L</text>
      <text x="227" y="172" fontSize="12" fontStyle="italic" fill="#111">M</text>
      <text x="111" y="224" fontSize="12" fontStyle="italic" fill="#111">N</text>
      <text x="34" y="140" fontSize="12" fontStyle="italic" fill="#111">J</text>

      <text x="252" y="55" fontSize="11" fill="#111">NOT TO</text>
      <text x="252" y="68" fontSize="11" fill="#111">SCALE</text>
    </svg>
  );
}

export function ParallelogramABCDDiagram() {
  // A=(45,170), D=(265,170), E=(325,170)
  // B=(115,35), C=(335,35)
  // Diagonal AC: (45,170) to (335,35)
  // Diagonal BD: (115,35) to (265,170) -> X = intersection of AC and BD = (190, 102.5)
  // F on BC = (195, 35) -> FYE from (195,35) to (325,170): Y on AC is approx (245.5, 76.7)
  return (
    <svg viewBox="0 0 410 195" className="mx-auto my-3 w-[380px] select-none" aria-label="Parallelogram ABCD">
      {/* Parallelogram & extension */}
      <polygon points="45,170 265,170 335,35 115,35" fill="none" stroke="#111" strokeWidth="1.4" />
      <line x1="265" y1="170" x2="325" y2="170" stroke="#111" strokeWidth="1.4" />

      {/* Diagonals AC, BD and line FYE */}
      <line x1="45" y1="170" x2="335" y2="35" stroke="#111" strokeWidth="1.3" />
      <line x1="115" y1="35" x2="265" y2="170" stroke="#111" strokeWidth="1.3" />
      <line x1="195" y1="35" x2="325" y2="170" stroke="#111" strokeWidth="1.3" />

      {/* Dashed measurement lines */}
      <line x1="49" y1="160" x2="328" y2="30" stroke="#111" strokeWidth="1" strokeDasharray="4 3" />
      <line x1="242" y1="84" x2="338" y2="41" stroke="#111" strokeWidth="1" strokeDasharray="4 3" />

      {/* Parallel arrows */}
      <polygon points="220,35 213,32 213,38" fill="#111" />
      <polygon points="170,170 163,167 163,173" fill="#111" />
      <polygon points="82,98 76,104 82,106" fill="#111" />
      <polygon points="78,105 72,111 78,113" fill="#111" />
      <polygon points="302,98 296,104 302,106" fill="#111" />
      <polygon points="298,105 292,111 298,113" fill="#111" />

      <text x="41" y="185" fontSize="12" fontStyle="italic" fill="#111">A</text>
      <text x="110" y="28" fontSize="12" fontStyle="italic" fill="#111">B</text>
      <text x="192" y="28" fontSize="12" fontStyle="italic" fill="#111">F</text>
      <text x="338" y="32" fontSize="12" fontStyle="italic" fill="#111">C</text>
      <text x="262" y="185" fontSize="12" fontStyle="italic" fill="#111">D</text>
      <text x="327" y="185" fontSize="12" fontStyle="italic" fill="#111">E</text>
      <text x="184" y="117" fontSize="12" fontStyle="italic" fill="#111">X</text>
      <text x="236" y="96" fontSize="12" fontStyle="italic" fill="#111">Y</text>

      <text x="148" y="88" fontSize="11.5" fill="#111">16 cm</text>
      <text x="278" y="75" fontSize="11.5" fill="#111">6 cm</text>

      <text x="348" y="85" fontSize="11" fill="#111">NOT TO</text>
      <text x="348" y="98" fontSize="11" fill="#111">SCALE</text>
    </svg>
  );
}

export function ThreeLinesRegionRDiagram() {
  // Origin O at (105, 225), scale x: 22px per unit, y: 15px per unit
  const ox = 105;
  const oy = 225;
  const sx = 22;
  const sy = 15;
  const px = (x: number) => ox + x * sx;
  const py = (y: number) => oy - y * sy;
  // Triangle vertices: (0,4), (2,8), (16/3, 4/3) = (5.333, 1.333)
  return (
    <svg viewBox="0 0 360 270" className="mx-auto my-3 w-[340px] select-none" aria-label="Shaded region R enclosed by three lines">
      {/* Shaded Region R */}
      <polygon
        points={`${px(0)},${py(4)} ${px(2)},${py(8)} ${px(16 / 3)},${py(4 / 3)}`}
        fill="#6b7280"
        opacity="0.7"
      />
      <text x={px(2.1)} y={py(4.7)} fontSize="14" fontWeight="bold" fill="#111">R</text>

      {/* Axes */}
      <line x1={ox} y1={py(-2.8)} x2={ox} y2={py(13.5)} stroke="#111" strokeWidth="1.4" />
      <polygon points={`${ox},${py(13.8)} ${ox - 4},${py(13.2)} ${ox + 4},${py(13.2)}`} fill="#111" />
      <text x={ox - 12} y={py(13.2)} fontSize="12" fontStyle="italic" fill="#111">y</text>

      <line x1={px(-3.2)} y1={oy} x2={px(9.8)} y2={oy} stroke="#111" strokeWidth="1.4" />
      <polygon points={`${px(10.2)},${oy} ${px(9.6)},${oy - 4} ${px(9.6)},${oy + 4}`} fill="#111" />
      <text x={px(10.3)} y={oy + 4} fontSize="12" fontStyle="italic" fill="#111">x</text>

      {/* Ticks */}
      {[-2, 2, 4, 6, 8].map((x) => (
        <g key={`tx-${x}`}>
          <line x1={px(x)} y1={oy - 3} x2={px(x)} y2={oy + 3} stroke="#111" strokeWidth="1.1" />
          <text x={px(x)} y={oy + 14} textAnchor="middle" fontSize="10" fill="#111">{x}</text>
        </g>
      ))}
      {[-2, 2, 4, 6, 8, 10, 12].map((y) => (
        <g key={`ty-${y}`}>
          <line x1={ox - 3} y1={py(y)} x2={ox + 3} y2={py(y)} stroke="#111" strokeWidth="1.1" />
          <text x={ox - 7} y={py(y) + 3} textAnchor="end" fontSize="10" fill="#111">{y}</text>
        </g>
      ))}
      <text x={ox - 7} y={oy + 13} textAnchor="end" fontSize="10" fill="#111">0</text>

      {/* Line y = -2x + 12: (-0.8, 13.6) to (6.5, -1) */}
      <line x1={px(-0.8)} y1={py(13.6)} x2={px(6.5)} y2={py(-1)} stroke="#111" strokeWidth="1.3" />
      <text x="15" y="20" fontSize="12" fontStyle="italic" fill="#111">y = −2x + 12</text>

      {/* Line y = 2x + 4: (-2.8, -1.6) to (4.5, 13) */}
      <line x1={px(-2.8)} y1={py(-1.6)} x2={px(4.5)} y2={py(13)} stroke="#111" strokeWidth="1.3" />
      <text x="195" y="20" fontSize="12" fontStyle="italic" fill="#111">y = 2x + 4</text>

      {/* Line y = -0.5x + 4: (-1.5, 4.75) to (9.5, -0.75) */}
      <line x1={px(-1.5)} y1={py(4.75)} x2={px(9.5)} y2={py(-0.75)} stroke="#111" strokeWidth="1.3" />
      <text x="242" y="255" fontSize="12" fontStyle="italic" fill="#111">y = −0.5x + 4</text>
    </svg>
  );
}

export function PointATransformationGrid({ showAnswers = false }: { showAnswers?: boolean }) {
  const step = 28;
  const ox = 20 + 6 * step;
  const oy = 18 + 6 * step;
  const px = (x: number) => ox + x * step;
  const py = (y: number) => oy - y * step;

  return (
    <svg viewBox="0 0 385 268" className="mx-auto my-3 w-[370px] select-none" aria-label="Grid showing point A(5, 2)">
      {Array.from({ length: 13 }).map((_, i) => {
        const x = i - 6;
        return (
          <line
            key={`vx-${x}`}
            x1={px(x)}
            y1={py(6)}
            x2={px(x)}
            y2={py(-2)}
            stroke={x === 0 ? '#111' : '#9ca3af'}
            strokeWidth={x === 0 ? 1.5 : 0.8}
            strokeDasharray={x === 0 ? undefined : '3 3'}
          />
        );
      })}
      {Array.from({ length: 9 }).map((_, i) => {
        const y = i - 2;
        return (
          <line
            key={`hy-${y}`}
            x1={px(-6)}
            y1={py(y)}
            x2={px(6)}
            y2={py(y)}
            stroke={y === 0 ? '#111' : '#9ca3af'}
            strokeWidth={y === 0 ? 1.5 : 0.8}
            strokeDasharray={y === 0 ? undefined : '3 3'}
          />
        );
      })}

      <polygon points={`${ox},8 ${ox - 4},16 ${ox + 4},16`} fill="#111" />
      <text x={ox - 12} y="16" fontSize="12" fontStyle="italic" fill="#111">y</text>
      <polygon points={`${px(6) + 12},${oy} ${px(6) + 4},${oy - 4} ${px(6) + 4},${oy + 4}`} fill="#111" />
      <text x={px(6) + 14} y={oy + 4} fontSize="12" fontStyle="italic" fill="#111">x</text>

      {[-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6].map((x) => (
        <text key={`lx-${x}`} x={px(x)} y={oy + 13} textAnchor="middle" fontSize="10" fill="#111">{x}</text>
      ))}
      {[-2, -1, 1, 2, 3, 4, 5, 6].map((y) => (
        <text key={`ly-${y}`} x={ox - 9} y={py(y) + 3} textAnchor="end" fontSize="10" fill="#111">{y}</text>
      ))}
      <text x={ox - 7} y={oy + 13} textAnchor="end" fontSize="10" fill="#111">0</text>

      {/* Point A(5, 2) */}
      <circle cx={px(5)} cy={py(2)} r="4" fill="#111" />
      <text x={px(5)} y={py(2) - 8} textAnchor="middle" fontSize="12" fontStyle="italic" fill="#111">A</text>

      {showAnswers && (
        <g>
          {/* Intermediate (2, 5) */}
          <line x1={px(5)} y1={py(2)} x2={px(2)} y2={py(5)} stroke="#059669" strokeWidth="1.2" strokeDasharray="4 3" />
          <circle cx={px(2)} cy={py(5)} r="3.5" fill="#059669" opacity="0.7" />
          <text x={px(2) + 8} y={py(5) - 5} fontSize="11" fill="#047857">(2, 5)</text>
          {/* Final image (-5, 2) */}
          <line x1={px(2)} y1={py(5)} x2={px(-5)} y2={py(2)} stroke="#059669" strokeWidth="1.2" strokeDasharray="4 3" />
          <circle cx={px(-5)} cy={py(2)} r="4.2" fill="#059669" />
          <text x={px(-5)} y={py(2) - 8} textAnchor="middle" fontSize="12" fontWeight="bold" fill="#047857">A&apos;(-5, 2)</text>
        </g>
      )}
    </svg>
  );
}

export function SetsPQVennDiagram() {
  return (
    <svg viewBox="0 0 360 190" className="mx-auto my-3 w-[340px] select-none" aria-label="Venn diagram of sets P and Q">
      <text x="12" y="25" fontSize="15" fontStyle="italic" fontFamily="serif" fill="#111">ℰ</text>
      <rect x="34" y="10" width="295" height="170" rx="18" ry="18" fill="none" stroke="#111" strokeWidth="1.4" />
      <circle cx="135" cy="95" r="56" fill="none" stroke="#111" strokeWidth="1.3" />
      <circle cx="220" cy="95" r="56" fill="none" stroke="#111" strokeWidth="1.3" />

      <text x="72" y="68" fontSize="13" fontStyle="italic" fill="#111">P</text>
      <text x="275" y="68" fontSize="13" fontStyle="italic" fill="#111">Q</text>

      {/* Inside P only */}
      <text x="135" y="64" fontSize="12.5" fill="#111">6</text>
      <text x="104" y="92" fontSize="12.5" fill="#111">12</text>
      <text x="128" y="122" fontSize="12.5" fill="#111">18</text>

      {/* Inside Q only */}
      <text x="218" y="78" fontSize="12.5" fill="#111">1</text>
      <text x="242" y="102" fontSize="12.5" fill="#111">4</text>
      <text x="208" y="128" fontSize="12.5" fill="#111">8</text>

      {/* Outside */}
      <text x="64" y="34" fontSize="12.5" fill="#111">2</text>
      <text x="138" y="31" fontSize="12.5" fill="#111">3</text>
      <text x="200" y="32" fontSize="12.5" fill="#111">7</text>
      <text x="250" y="34" fontSize="12.5" fill="#111">11</text>
      <text x="288" y="34" fontSize="12.5" fill="#111">19</text>
      <text x="64" y="156" fontSize="12.5" fill="#111">17</text>
      <text x="122" y="170" fontSize="12.5" fill="#111">5</text>
      <text x="280" y="164" fontSize="12.5" fill="#111">13</text>
    </svg>
  );
}

export function RiverMapDiagram({ showAnswers = false }: { showAnswers?: boolean }) {
  // Designed to exact 1 cm = 37.795px when printed at 16cm width (viewBox 605 x 300):
  // Let scale: 1 cm = 38 units in viewBox -> 6 cm = 228 units.
  // A = (160, 48), B = (388, 36) -> AB = sqrt(228^2 + 12^2) = 228.3 units ≈ 6.0 cm (30 km -> 1 cm = 5 km)
  // C = (378, 256) -> BC = sqrt(10^2 + 220^2) = 220.2 units ≈ 5.8 cm
  // River line: (20, 118) to (580, 102)
  // Angle bisector of BAC:
  // uAB = (228, -12)/228.316 = (0.9986, -0.0526)
  // uAC = (218, 208)/301.30 = (0.7235, 0.6903)
  // bisector dir = (1.7221, 0.6377) -> meets river y ≈ 118 - 16/560*(x-20)
  // Let's compute M on river: A + t*(1.7221, 0.6377) => y = 48 + 0.6377t = 113 => t ≈ 101.9 => M ≈ (335, 113)
  return (
    <svg
      viewBox="0 0 605 285"
      className="mx-auto my-3 w-full max-w-[605px] select-none"
      aria-label="Scale map showing river and villages A, B, and C"
    >
      {/* River */}
      <line x1="25" y1="118" x2="575" y2="102" stroke="#111" strokeWidth="1.6" />
      <text x="465" y="96" fontSize="13" fontStyle="italic" fill="#111">river</text>

      {/* Villages */}
      <circle cx="160" cy="48" r="2.8" fill="#111" />
      <text x="145" y="45" fontSize="13" fontStyle="italic" fill="#111">A</text>

      <circle cx="388" cy="36" r="2.8" fill="#111" />
      <text x="377" y="28" fontSize="13" fontStyle="italic" fill="#111">B</text>

      <circle cx="378" cy="256" r="2.8" fill="#111" />
      <text x="386" y="264" fontSize="13" fontStyle="italic" fill="#111">C</text>

      {showAnswers && (
        <g>
          {/* Reference segments AB and AC */}
          <line x1="160" y1="48" x2="388" y2="36" stroke="#9ca3af" strokeWidth="1.1" strokeDasharray="4 4" />
          <line x1="160" y1="48" x2="378" y2="256" stroke="#9ca3af" strokeWidth="1.1" strokeDasharray="4 4" />
          {/* Angle bisector of BAC */}
          <line x1="160" y1="48" x2="430" y2="148" stroke="#059669" strokeWidth="1.7" />
          {/* Construction arcs for angle bisector */}
          <path d="M 218 45 A 58 58 0 0 1 202 88" fill="none" stroke="#059669" strokeWidth="1" strokeDasharray="3 2" />
          {/* Intersection M on river */}
          <circle cx="322" cy="109" r="4" fill="#059669" />
          <text x="326" y="128" fontSize="13" fontWeight="bold" fontStyle="italic" fill="#047857">M</text>
        </g>
      )}
    </svg>
  );
}

export function TrapeziumSemicircleDiagram() {
  // A=(35, 35), B=(265, 35), C=(265, 155), D=(130, 155)
  // Semicircle cutout on DC (diameter 135, radius 67.5, center=(197.5, 155))
  return (
    <svg viewBox="0 0 360 185" className="mx-auto my-3 w-[330px] select-none" aria-label="Trapezium with semicircular cutout">
      <path
        d="M 35 35 L 265 35 L 265 155 A 67.5 67.5 0 0 0 130 155 Z"
        fill="#d1d5db"
        stroke="#111"
        strokeWidth="1.4"
      />
      <line x1="130" y1="155" x2="265" y2="155" stroke="#111" strokeWidth="1" strokeDasharray="4 4" />
      <polyline points="253,35 253,47 265,47" fill="none" stroke="#111" strokeWidth="1.1" />

      <text x="23" y="35" fontSize="12.5" fontStyle="italic" fill="#111">A</text>
      <text x="271" y="35" fontSize="12.5" fontStyle="italic" fill="#111">B</text>
      <text x="272" y="164" fontSize="12.5" fontStyle="italic" fill="#111">C</text>
      <text x="118" y="165" fontSize="12.5" fontStyle="italic" fill="#111">D</text>

      <text x="148" y="27" textAnchor="middle" fontSize="12" fill="#111">26.8 cm</text>
      <text x="273" y="98" fontSize="12" fill="#111">14.4 cm</text>
      <text x="197" y="172" textAnchor="middle" fontSize="12" fill="#111">16 cm</text>

      <text x="315" y="45" fontSize="11" fill="#111">NOT TO</text>
      <text x="315" y="58" fontSize="11" fill="#111">SCALE</text>
    </svg>
  );
}

export function CubeCuboidDiagram() {
  return (
    <svg viewBox="0 0 470 190" className="mx-auto my-3 w-[440px] select-none" aria-label="Cube and cuboid diagrams">
      {/* Cube */}
      <text x="68" y="24" textAnchor="middle" fontSize="12" fill="#111">cube</text>
      <rect x="28" y="60" width="55" height="55" fill="none" stroke="#111" strokeWidth="1.3" />
      <polyline points="28,60 52,40 107,40 107,95 83,115" fill="none" stroke="#111" strokeWidth="1.3" />
      <line x1="83" y1="60" x2="107" y2="40" stroke="#111" strokeWidth="1.3" />
      <line x1="52" y1="40" x2="52" y2="95" stroke="#111" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="52" y1="95" x2="107" y2="95" stroke="#111" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="52" y1="95" x2="28" y2="115" stroke="#111" strokeWidth="1" strokeDasharray="3 3" />
      <text x="55" y="132" textAnchor="middle" fontSize="12" fontStyle="italic" fill="#111">a cm</text>
      <text x="103" y="114" fontSize="12" fontStyle="italic" fill="#111">a cm</text>
      <text x="113" y="72" fontSize="12" fontStyle="italic" fill="#111">a cm</text>

      {/* Cuboid */}
      <rect x="180" y="65" width="165" height="90" fill="none" stroke="#111" strokeWidth="1.3" />
      <polyline points="180,65 225,28 390,28 390,118 345,155" fill="none" stroke="#111" strokeWidth="1.3" />
      <line x1="345" y1="65" x2="390" y2="28" stroke="#111" strokeWidth="1.3" />
      <line x1="225" y1="28" x2="225" y2="118" stroke="#111" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="225" y1="118" x2="390" y2="118" stroke="#111" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="225" y1="118" x2="180" y2="155" stroke="#111" strokeWidth="1" strokeDasharray="3 3" />

      <text x="262" y="174" textAnchor="middle" fontSize="12" fill="#111">(5<tspan fontStyle="italic">a</tspan> + 8) cm</text>
      <text x="373" y="146" fontSize="12" fill="#111">2<tspan fontStyle="italic">a</tspan> cm</text>
      <text x="398" y="78" fontSize="12" fill="#111">(5<tspan fontStyle="italic">a</tspan> − 8) cm</text>
    </svg>
  );
}

export function DataBundlesGraphDiagram() {
  return (
    <svg viewBox="0 0 380 205" className="mx-auto my-3 w-[350px] select-none" aria-label="Graph of payment M against number of bundles n">
      {/* y-axis */}
      <line x1="100" y1="168" x2="100" y2="18" stroke="#111" strokeWidth="1.4" />
      <polygon points="100,12 96,20 104,20" fill="#111" />
      <text x="15" y="25" fontSize="12" fill="#111">payment (M)</text>

      {/* axis break on y-axis */}
      <line x1="94" y1="154" x2="106" y2="154" stroke="#111" strokeWidth="1.2" />
      <line x1="94" y1="159" x2="106" y2="159" stroke="#111" strokeWidth="1.2" />

      {/* x-axis */}
      <line x1="100" y1="168" x2="310" y2="168" stroke="#111" strokeWidth="1.4" />
      <polygon points="315,168 307,164 307,172" fill="#111" />
      <text x="315" y="168" fontSize="11.5" fill="#111">number of</text>
      <text x="315" y="182" fontSize="11.5" fill="#111">bundles (<tspan fontStyle="italic">n</tspan>)</text>

      {/* Labels */}
      <text x="93" y="102" textAnchor="end" fontSize="11.5" fill="#111">150</text>
      <text x="93" y="138" textAnchor="end" fontSize="11.5" fill="#111">120</text>
      <text x="93" y="180" textAnchor="end" fontSize="11.5" fill="#111">0</text>

      {/* Lines: intersection at (240, 48) */}
      <line x1="100" y1="98" x2="295" y2="29" stroke="#111" strokeWidth="1.3" />
      <line x1="100" y1="134" x2="288" y2="18" stroke="#111" strokeWidth="1.3" />

      {/* Dashed intersection lines */}
      <line x1="100" y1="48" x2="240" y2="48" stroke="#111" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="240" y1="48" x2="240" y2="168" stroke="#111" strokeWidth="1" strokeDasharray="4 4" />

      <text x="292" y="18" fontSize="11.5" fill="#111">Re-User</text>
      <text x="299" y="34" fontSize="11.5" fill="#111">Re-Connector</text>
    </svg>
  );
}

export function LinearProgrammingGrid({ showAnswers = false }: { showAnswers?: boolean }) {
  // x: 0..27 (ticks at 0, 5, 10, 15, 20, 25; minor grid every 2.5), y: 0..9.5 (grid every 1)
  const ox = 36;
  const oy = 225;
  const sx = 16; // 5 units = 80px, 2.5 units = 40px
  const sy = 22; // 1 unit = 22px
  const px = (x: number) => ox + x * sx;
  const py = (y: number) => oy - y * sy;

  return (
    <svg viewBox="0 0 495 258" className="mx-auto my-3 w-full max-w-[490px] select-none" aria-label="Linear programming coordinate grid">
      {/* Vertical grid every 2.5 */}
      {Array.from({ length: 11 }).map((_, i) => {
        const x = i * 2.5;
        return (
          <line
            key={`gx-${x}`}
            x1={px(x)}
            y1={py(0)}
            x2={px(x)}
            y2={py(9.2)}
            stroke="#9ca3af"
            strokeWidth="0.8"
            strokeDasharray="3 3"
          />
        );
      })}
      {/* Horizontal grid every 1 */}
      {Array.from({ length: 10 }).map((_, y) => (
        <line
          key={`gy-${y}`}
          x1={px(0)}
          y1={py(y)}
          x2={px(26)}
          y2={py(y)}
          stroke="#9ca3af"
          strokeWidth="0.8"
          strokeDasharray="3 3"
        />
      ))}

      {/* Axes */}
      <line x1={ox} y1={oy} x2={ox} y2="10" stroke="#111" strokeWidth="1.4" />
      <polygon points={`${ox},6 ${ox - 4},14 ${ox + 4},14`} fill="#111" />
      <line x1={ox} y1={oy} x2={px(27)} y2={oy} stroke="#111" strokeWidth="1.4" />
      <polygon points={`${px(27.4)},${oy} ${px(26.9)},${oy - 4} ${px(26.9)},${oy + 4}`} fill="#111" />

      {[0, 5, 10, 15, 20, 25].map((x) => (
        <g key={`lx-${x}`}>
          <line x1={px(x)} y1={oy} x2={px(x)} y2={oy + 4} stroke="#111" strokeWidth="1.1" />
          <text x={px(x)} y={oy + 16} textAnchor="middle" fontSize="11" fill="#111">{x}</text>
        </g>
      ))}
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((y) => (
        <g key={`ly-${y}`}>
          <line x1={ox - 4} y1={py(y)} x2={ox} y2={py(y)} stroke="#111" strokeWidth="1.1" />
          <text x={ox - 7} y={py(y) + 4} textAnchor="end" fontSize="11" fill="#111">{y}</text>
        </g>
      ))}

      {showAnswers && (
        <g>
          {/* Feasible region triangle: (5/3, 8), (8, 8), (5.625, 5.625) */}
          <polygon
            points={`${px(5 / 3)},${py(8)} ${px(8)},${py(8)} ${px(5.625)},${py(5.625)}`}
            fill="rgba(5,150,105,0.28)"
            stroke="none"
          />
          {/* 3x + 5y = 45: (0,9) to (15,0) dashed */}
          <line x1={px(0)} y1={py(9)} x2={px(15)} y2={py(0)} stroke="#059669" strokeWidth="1.8" strokeDasharray="5 4" />
          {/* y = x: (0,0) to (9,9) dashed */}
          <line x1={px(0)} y1={py(0)} x2={px(9)} y2={py(9)} stroke="#0284c7" strokeWidth="1.8" strokeDasharray="5 4" />
          {/* y = 8: (0,8) to (25,8) solid */}
          <line x1={px(0)} y1={py(8)} x2={px(25)} y2={py(8)} stroke="#059669" strokeWidth="1.8" />
          {/* Optimal integer point (2, 8) */}
          <circle cx={px(2)} cy={py(8)} r="4" fill="#047857" />
          <text x={px(5.2)} y={py(7.2)} fontSize="12" fontWeight="bold" fill="#047857">R</text>
          <text x={px(12.2)} y={py(2.2)} fontSize="10.5" fontWeight="bold" fill="#047857">3x+5y=45</text>
          <text x={px(9.2)} y={py(8.8)} fontSize="10.5" fontWeight="bold" fill="#0369a1">y=x</text>
          <text x={px(22)} y={py(8.3)} fontSize="10.5" fontWeight="bold" fill="#047857">y=8</text>
        </g>
      )}
    </svg>
  );
}

export function SpeedHistogramGrid({ showAnswers = false }: { showAnswers?: boolean }) {
  // x: break then 40, 50, 60, 70, 80, 90 (step 7px per unit -> 10 units = 70px)
  // y: 0..2.0 (step 110px per 1.0 unit -> 0.5 = 55px)
  const ox = 85;
  const oy = 250;
  const px = (s: number) => ox + 28 + (s - 40) * 7;
  const py = (fd: number) => oy - fd * 110;

  return (
    <svg viewBox="0 0 500 285" className="mx-auto my-3 w-full max-w-[490px] select-none" aria-label="Histogram grid for car speeds">
      {/* Fine grid */}
      {Array.from({ length: 56 }).map((_, i) => {
        const x = ox + i * 7;
        return (
          <line
            key={`vx-${i}`}
            x1={x}
            y1={py(2.05)}
            x2={x}
            y2={oy}
            stroke={i % 5 === 4 ? '#6b7280' : '#d1d5db'}
            strokeWidth={i % 5 === 4 ? 0.8 : 0.5}
          />
        );
      })}
      {Array.from({ length: 21 }).map((_, i) => {
        const fd = i * 0.1;
        return (
          <line
            key={`hy-${i}`}
            x1={ox}
            y1={py(fd)}
            x2={px(95)}
            y2={py(fd)}
            stroke={i % 5 === 0 ? '#6b7280' : '#d1d5db'}
            strokeWidth={i % 5 === 0 ? 0.9 : 0.5}
          />
        );
      })}

      {/* Axes */}
      <line x1={ox} y1={oy} x2={ox} y2="14" stroke="#111" strokeWidth="1.5" />
      <polygon points={`${ox},10 ${ox - 4},18 ${ox + 4},18`} fill="#111" />
      <line x1={ox} y1={oy} x2={ox + 10} y2={oy} stroke="#111" strokeWidth="1.5" />
      <polyline points={`${ox + 10},${oy} ${ox + 15},${oy - 10} ${ox + 21},${oy + 8} ${ox + 25},${oy}`} fill="none" stroke="#111" strokeWidth="1.3" />
      <line x1={ox + 25} y1={oy} x2={px(97)} y2={oy} stroke="#111" strokeWidth="1.5" />
      <polygon points={`${px(98)},${oy} ${px(97) - 4},${oy - 4} ${px(97) - 4},${oy + 4}`} fill="#111" />

      {/* Labels */}
      {[40, 50, 60, 70, 80, 90].map((s) => (
        <text key={s} x={px(s)} y={oy + 15} textAnchor="middle" fontSize="11" fill="#111">{s}</text>
      ))}
      {[0, 0.5, 1, 1.5, 2].map((fd) => (
        <text key={fd} x={ox - 7} y={py(fd) + 4} textAnchor="end" fontSize="11" fill="#111">{fd}</text>
      ))}
      <text x="12" y="128" fontSize="11.5" fill="#111">frequency</text>
      <text x="18" y="142" fontSize="11.5" fill="#111">density</text>
      <text x="275" y={oy + 30} textAnchor="middle" fontSize="11.5" fill="#111">speed</text>

      {/* Given first bar: 40..50 at fd = 0.3 */}
      <rect x={px(40)} y={py(0.3)} width={px(50) - px(40)} height={oy - py(0.3)} fill="#6b7280" stroke="#111" strokeWidth="1.2" />

      {showAnswers && (
        <g>
          {/* Remaining bars */}
          <rect x={px(50)} y={py(1.4)} width={px(60) - px(50)} height={oy - py(1.4)} fill="rgba(5,150,105,0.22)" stroke="#059669" strokeWidth="1.6" />
          <rect x={px(60)} y={py(1.5)} width={px(64) - px(60)} height={oy - py(1.5)} fill="rgba(5,150,105,0.22)" stroke="#059669" strokeWidth="1.6" />
          <rect x={px(64)} y={py(2.0)} width={px(70) - px(64)} height={oy - py(2.0)} fill="rgba(5,150,105,0.22)" stroke="#059669" strokeWidth="1.6" />
          <rect x={px(70)} y={py(1.5)} width={px(80) - px(70)} height={oy - py(1.5)} fill="rgba(5,150,105,0.22)" stroke="#059669" strokeWidth="1.6" />

          {/* Frequency polygon joining bar top midpoints */}
          <polyline
            points={`${px(45)},${py(0.3)} ${px(55)},${py(1.4)} ${px(62)},${py(1.5)} ${px(67)},${py(2.0)} ${px(75)},${py(1.5)}`}
            fill="none"
            stroke="#dc2626"
            strokeWidth="2"
          />
          {[
            [45, 0.3],
            [55, 1.4],
            [62, 1.5],
            [67, 2.0],
            [75, 1.5],
          ].map(([s, fd]) => (
            <circle key={s} cx={px(s)} cy={py(fd)} r="3.2" fill="#dc2626" />
          ))}
        </g>
      )}
    </svg>
  );
}

export function SectorDiagram() {
  // 120 deg sector centered pointing up, radius 95
  // Angles: -150 deg to -30 deg in SVG coords
  return (
    <svg viewBox="0 0 320 135" className="mx-auto my-3 w-[300px] select-none" aria-label="Sector of circle radius 14 cm and angle 120 degrees">
      <path d="M 140 115 L 58 67.5 A 95 95 0 0 1 222 67.5 Z" fill="none" stroke="#111" strokeWidth="1.4" />
      <path d="M 118 102 A 25 25 0 0 1 162 102" fill="none" stroke="#111" strokeWidth="1.1" />
      <text x="140" y="95" textAnchor="middle" fontSize="12" fill="#111">120°</text>
      <text x="194" y="106" fontSize="12" fill="#111">14 cm</text>
      <text x="255" y="45" fontSize="11" fill="#111">NOT TO</text>
      <text x="255" y="58" fontSize="11" fill="#111">SCALE</text>
    </svg>
  );
}

export function ConeFromSectorDiagram() {
  return (
    <svg viewBox="0 0 320 155" className="mx-auto my-3 w-[300px] select-none" aria-label="Cone made from sector">
      <line x1="140" y1="18" x2="72" y2="122" stroke="#111" strokeWidth="1.4" />
      <line x1="140" y1="18" x2="208" y2="122" stroke="#111" strokeWidth="1.4" />
      <ellipse cx="140" cy="122" rx="68" ry="18" fill="none" stroke="#111" strokeWidth="1.4" />
      <line x1="140" y1="18" x2="140" y2="122" stroke="#111" strokeWidth="1.1" strokeDasharray="3 3" />
      <line x1="140" y1="122" x2="208" y2="122" stroke="#111" strokeWidth="1.1" strokeDasharray="3 3" />
      <polyline points="140,113 149,113 149,122" fill="none" stroke="#111" strokeWidth="1" />
      <text x="128" y="82" fontSize="12" fontStyle="italic" fill="#111">h</text>
      <text x="174" y="117" fontSize="12" fontStyle="italic" fill="#111">r</text>
      <text x="182" y="68" fontSize="12" fill="#111">14 cm</text>
      <text x="250" y="45" fontSize="11" fill="#111">NOT TO</text>
      <text x="250" y="58" fontSize="11" fill="#111">SCALE</text>
    </svg>
  );
}

export function WaterConeDiagram() {
  return (
    <svg viewBox="0 0 340 215" className="mx-auto my-3 w-[320px] select-none" aria-label="Inverted cone partly filled with water">
      {/* Water cone */}
      <polygon points="108,108 192,108 150,202" fill="#4b5563" />
      <ellipse cx="150" cy="108" rx="42" ry="11" fill="#6b7280" stroke="#111" strokeWidth="1.1" />
      {/* Outer cone */}
      <line x1="87" y1="36" x2="150" y2="202" stroke="#111" strokeWidth="1.4" />
      <line x1="213" y1="36" x2="150" y2="202" stroke="#111" strokeWidth="1.4" />
      <ellipse cx="150" cy="36" rx="63" ry="18" fill="none" stroke="#111" strokeWidth="1.4" />
      {/* Radius dashed lines */}
      <line x1="150" y1="36" x2="213" y2="36" stroke="#111" strokeWidth="1.1" strokeDasharray="4 4" />
      <line x1="150" y1="36" x2="150" y2="108" stroke="#111" strokeWidth="1.1" strokeDasharray="4 4" />
      <text x="172" y="31" fontSize="12" fill="#111">3 cm</text>
      <text x="163" y="106" fontSize="11.5" fill="#fff" fontWeight="bold">2 cm</text>

      {/* Pointer to water */}
      <line x1="90" y1="158" x2="138" y2="158" stroke="#111" strokeWidth="1.1" />
      <text x="52" y="162" fontSize="12" fill="#111">water</text>

      <text x="260" y="55" fontSize="11" fill="#111">NOT TO</text>
      <text x="260" y="68" fontSize="11" fill="#111">SCALE</text>
    </svg>
  );
}

export function ThreeSetTeachersVenn({ showAnswers = false }: { showAnswers?: boolean }) {
  return (
    <svg viewBox="0 0 320 205" className="mx-auto my-3 w-[290px] select-none" aria-label="Three-set Venn diagram for teachers certificates">
      <text x="12" y="25" fontSize="15" fontStyle="italic" fontFamily="serif" fill="#111">ℰ</text>
      <rect x="34" y="10" width="265" height="185" fill="none" stroke="#111" strokeWidth="1.4" />
      <circle cx="132" cy="82" r="52" fill="none" stroke="#111" strokeWidth="1.3" />
      <circle cx="202" cy="82" r="52" fill="none" stroke="#111" strokeWidth="1.3" />
      <circle cx="167" cy="134" r="52" fill="none" stroke="#111" strokeWidth="1.3" />

      <text x="72" y="48" fontSize="13" fontStyle="italic" fill="#111">D</text>
      <text x="252" y="48" fontSize="13" fontStyle="italic" fill="#111">H</text>
      <text x="215" y="177" fontSize="13" fontStyle="italic" fill="#111">M</text>

      {/* Given values */}
      <text x="167" y="65" textAnchor="middle" fontSize="13" fill="#111">4</text>
      <text x="167" y="102" textAnchor="middle" fontSize="13" fill="#111">3</text>
      <text x="190" y="122" textAnchor="middle" fontSize="13" fill="#111">2</text>
      <text x="167" y="164" textAnchor="middle" fontSize="13" fill="#111">7</text>
      <text x="82" y="164" textAnchor="middle" fontSize="13" fill="#111">8</text>

      {/* Blanks: D only, H only, D∩M∩H' */}
      {showAnswers ? (
        <>
          <text x="112" y="84" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#047857">5</text>
          <text x="222" y="84" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#047857">8</text>
          <text x="142" y="122" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#047857">6</text>
        </>
      ) : (
        <>
          <text x="112" y="84" textAnchor="middle" fontSize="12" fill="#6b7280">………</text>
          <text x="222" y="84" textAnchor="middle" fontSize="12" fill="#6b7280">………</text>
          <text x="142" y="122" textAnchor="middle" fontSize="12" fill="#6b7280">………</text>
        </>
      )}
    </svg>
  );
}

export function ShadeVennDiagram({ showAnswers = false }: { showAnswers?: boolean }) {
  // Shading D' ∪ (H' ∩ M): everything outside D, PLUS (D ∩ M ∩ H')!
  // Using SVG clip/mask: white background, fill entire rect green, punch circle D, then add (D ∩ M) minus H!
  return (
    <svg viewBox="0 0 320 205" className="mx-auto my-3 w-[290px] select-none" aria-label="Venn diagram to shade D prime union H prime intersect M">
      <defs>
        <mask id="mask-d-prime-union-hprime-m">
          <rect x="34" y="10" width="265" height="185" fill="white" />
          <circle cx="132" cy="82" r="52" fill="black" />
        </mask>
        <clipPath id="clip-d">
          <circle cx="132" cy="82" r="52" />
        </clipPath>
        <mask id="mask-m-minus-h">
          <rect x="34" y="10" width="265" height="185" fill="black" />
          <circle cx="167" cy="134" r="52" fill="white" />
          <circle cx="202" cy="82" r="52" fill="black" />
        </mask>
      </defs>

      <text x="12" y="25" fontSize="15" fontStyle="italic" fontFamily="serif" fill="#111">ℰ</text>

      {showAnswers && (
        <g>
          {/* D' */}
          <rect x="34" y="10" width="265" height="185" fill="rgba(5,150,105,0.28)" mask="url(#mask-d-prime-union-hprime-m)" />
          {/* D ∩ M ∩ H' */}
          <rect x="34" y="10" width="265" height="185" fill="rgba(5,150,105,0.28)" clipPath="url(#clip-d)" mask="url(#mask-m-minus-h)" />
        </g>
      )}

      <rect x="34" y="10" width="265" height="185" fill="none" stroke="#111" strokeWidth="1.4" />
      <circle cx="132" cy="82" r="52" fill="none" stroke="#111" strokeWidth="1.3" />
      <circle cx="202" cy="82" r="52" fill="none" stroke="#111" strokeWidth="1.3" />
      <circle cx="167" cy="134" r="52" fill="none" stroke="#111" strokeWidth="1.3" />

      <text x="72" y="48" fontSize="13" fontStyle="italic" fill="#111">D</text>
      <text x="252" y="48" fontSize="13" fontStyle="italic" fill="#111">H</text>
      <text x="215" y="177" fontSize="13" fontStyle="italic" fill="#111">M</text>
    </svg>
  );
}

export function TrianglesABGrid({ showAnswers = false }: { showAnswers?: boolean }) {
  // x: -6..7 (13 cols), y: -6..4 (10 rows), step = 28
  const step = 28;
  const ox = 20 + 6 * step;
  const oy = 18 + 4 * step;
  const px = (x: number) => ox + x * step;
  const py = (y: number) => oy - y * step;

  return (
    <svg viewBox="0 0 415 320" className="mx-auto my-3 w-[400px] select-none" aria-label="Grid showing triangles A and B">
      {Array.from({ length: 14 }).map((_, i) => {
        const x = i - 6;
        return (
          <line
            key={`vx-${x}`}
            x1={px(x)}
            y1={py(4)}
            x2={px(x)}
            y2={py(-6)}
            stroke={x === 0 ? '#111' : '#9ca3af'}
            strokeWidth={x === 0 ? 1.5 : 0.8}
            strokeDasharray={x === 0 ? undefined : '3 3'}
          />
        );
      })}
      {Array.from({ length: 11 }).map((_, i) => {
        const y = i - 6;
        return (
          <line
            key={`hy-${y}`}
            x1={px(-6)}
            y1={py(y)}
            x2={px(7)}
            y2={py(y)}
            stroke={y === 0 ? '#111' : '#9ca3af'}
            strokeWidth={y === 0 ? 1.5 : 0.8}
            strokeDasharray={y === 0 ? undefined : '3 3'}
          />
        );
      })}

      <polygon points={`${ox},8 ${ox - 4},16 ${ox + 4},16`} fill="#111" />
      <text x={ox - 12} y="16" fontSize="12" fontStyle="italic" fill="#111">y</text>
      <polygon points={`${px(7) + 12},${oy} ${px(7) + 4},${oy - 4} ${px(7) + 4},${oy + 4}`} fill="#111" />
      <text x={px(7) + 14} y={oy + 4} fontSize="12" fontStyle="italic" fill="#111">x</text>

      {[-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7].map((x) => (
        <text key={`lx-${x}`} x={px(x)} y={oy + 13} textAnchor="middle" fontSize="10" fill="#111">{x}</text>
      ))}
      {[-6, -5, -4, -3, -2, -1, 1, 2, 3, 4].map((y) => (
        <text key={`ly-${y}`} x={ox - 7} y={py(y) + 3} textAnchor="end" fontSize="10" fill="#111">{y}</text>
      ))}
      <text x={ox - 7} y={oy + 13} textAnchor="end" fontSize="10" fill="#111">0</text>

      {/* Triangle A: (1,1), (1,3), (2,3) */}
      <polygon points={`${px(1)},${py(1)} ${px(1)},${py(3)} ${px(2)},${py(3)}`} fill="none" stroke="#111" strokeWidth="1.6" />
      <text x={px(1.38)} y={py(2.25)} fontSize="12" fontStyle="italic" fill="#111">A</text>

      {/* Triangle B: (3,1), (3,3), (6,3) */}
      <polygon points={`${px(3)},${py(1)} ${px(3)},${py(3)} ${px(6)},${py(3)}`} fill="none" stroke="#111" strokeWidth="1.6" />
      <text x={px(3.6)} y={py(2.25)} fontSize="12" fontStyle="italic" fill="#111">B</text>

      {/* Translated image (-3,-5), (-3,-3), (-2,-3) */}
      {showAnswers && (
        <g>
          <polygon
            points={`${px(-3)},${py(-5)} ${px(-3)},${py(-3)} ${px(-2)},${py(-3)}`}
            fill="rgba(5,150,105,0.22)"
            stroke="#059669"
            strokeWidth="2"
          />
          <text x={px(-2.6)} y={py(-3.75)} fontSize="11" fontWeight="bold" fill="#047857">A&apos;</text>
        </g>
      )}
    </svg>
  );
}

export function QuadABCDTrigDiagram() {
  return (
    <svg viewBox="0 0 420 170" className="mx-auto my-3 w-[390px] select-none" aria-label="Quadrilateral ABCD with diagonal BD">
      {/* A=(45,25), D=(165,142), B=(232,52), C=(375,142) */}
      <polygon points="45,25 232,52 375,142 165,142" fill="none" stroke="#111" strokeWidth="1.4" />
      <line x1="165" y1="142" x2="232" y2="52" stroke="#111" strokeWidth="1.3" />

      {/* Right angle at ADB: vector DA=(-120,-117), vector DB=(67,-90) */}
      <polyline points="155,132 165,121 175,130" fill="none" stroke="#111" strokeWidth="1.2" />
      {/* 46 deg arc at BDC */}
      <path d="M 183 118 A 28 28 0 0 1 193 142" fill="none" stroke="#111" strokeWidth="1.1" />
      <text x="176" y="137" fontSize="11" fill="#111">46°</text>

      <text x="32" y="23" fontSize="12" fontStyle="italic" fill="#111">A</text>
      <text x="234" y="44" fontSize="12" fontStyle="italic" fill="#111">B</text>
      <text x="380" y="148" fontSize="12" fontStyle="italic" fill="#111">C</text>
      <text x="155" y="156" fontSize="12" fontStyle="italic" fill="#111">D</text>

      <text x="82" y="102" fontSize="11.5" fill="#111">75 m</text>
      <text x="180" y="92" fontSize="11.5" fill="#111">56 m</text>
      <text x="302" y="88" fontSize="11.5" fill="#111">62 m</text>

      <text x="348" y="34" fontSize="11" fill="#111">NOT TO</text>
      <text x="348" y="47" fontSize="11" fill="#111">SCALE</text>
    </svg>
  );
}

export function ParabolaGridDiagram({ showAnswers = false }: { showAnswers?: boolean }) {
  // x: -2..3 (5 units, 10 small squares per unit => 50 small cols), y: -1..11 (12 units, 5 small squares per unit => 60 small rows)
  // Using pxPerX = 80 (8px per 0.1), pxPerY = 30 (6px per 0.2)
  const ox = 22 + 2 * 80; // x = 0 at 182
  const oy = 20 + 11 * 30; // y = 0 at 350
  const px = (x: number) => ox + x * 80;
  const py = (y: number) => oy - y * 30;

  // Curve points for y = x^2 - 2x + 3 on [-2, 3]
  const curvePts = Array.from({ length: 51 }, (_, i) => {
    const x = -2 + i * 0.1;
    const y = x * x - 2 * x + 3;
    return `${px(x).toFixed(1)},${py(y).toFixed(1)}`;
  }).join(' ');

  return (
    <svg viewBox="0 0 460 405" className="mx-auto my-3 w-full max-w-[440px] select-none" aria-label="Graph grid for y = x squared minus 2x plus 3">
      {/* Minor vertical lines every 0.1 */}
      {Array.from({ length: 51 }).map((_, i) => {
        const x = -2 + i * 0.1;
        const major = i % 10 === 0;
        const half = i % 5 === 0;
        return (
          <line
            key={`gx-${i}`}
            x1={px(x)}
            y1={py(11)}
            x2={px(x)}
            y2={py(-1)}
            stroke={major ? '#4b5563' : half ? '#9ca3af' : '#d1d5db'}
            strokeWidth={major ? 1 : half ? 0.75 : 0.45}
          />
        );
      })}
      {/* Minor horizontal lines every 0.2 */}
      {Array.from({ length: 61 }).map((_, i) => {
        const y = -1 + i * 0.2;
        const major = i % 5 === 0;
        return (
          <line
            key={`gy-${i}`}
            x1={px(-2)}
            y1={py(y)}
            x2={px(3)}
            y2={py(y)}
            stroke={major ? '#4b5563' : '#d1d5db'}
            strokeWidth={major ? 1 : 0.45}
          />
        );
      })}

      {/* Axes */}
      <line x1={ox} y1={py(-1.2)} x2={ox} y2="10" stroke="#111" strokeWidth="1.6" />
      <polygon points={`${ox},6 ${ox - 4},14 ${ox + 4},14`} fill="#111" />
      <text x={ox - 12} y="16" fontSize="12" fontStyle="italic" fill="#111">y</text>

      <line x1={px(-2.1)} y1={oy} x2={px(3.25)} y2={oy} stroke="#111" strokeWidth="1.6" />
      <polygon points={`${px(3.32)},${oy} ${px(3.22)},${oy - 4} ${px(3.22)},${oy + 4}`} fill="#111" />
      <text x={px(3.32)} y={oy + 14} fontSize="12" fontStyle="italic" fill="#111">x</text>

      {[-2, -1, 0, 1, 2, 3].map((x) => (
        <text key={`lx-${x}`} x={px(x) - (x < 0 ? 5 : 4)} y={oy + 14} textAnchor="end" fontSize="10.5" fill="#111">
          {x}
        </text>
      ))}
      {[-1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((y) => (
        <text key={`ly-${y}`} x={ox - 5} y={py(y) + 3} textAnchor="end" fontSize="10.5" fill="#111">
          {y}
        </text>
      ))}

      {showAnswers && (
        <g>
          {/* Curve */}
          <polyline points={curvePts} fill="none" stroke="#059669" strokeWidth="2.2" />
          {/* Table points */}
          {[-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2, 3].map((x) => {
            const y = x * x - 2 * x + 3;
            return <circle key={x} cx={px(x)} cy={py(y)} r="2.8" fill="#047857" />;
          })}
          {/* Tangent at x=1.5 (y=2.25, slope=1): y = x + 0.75 */}
          <line x1={px(0.3)} y1={py(1.05)} x2={px(2.7)} y2={py(3.45)} stroke="#0284c7" strokeWidth="1.6" strokeDasharray="5 3" />
          {/* Line y = (2/3)x + 8 */}
          <line x1={px(-2)} y1={py(20 / 3)} x2={px(3)} y2={py(10)} stroke="#dc2626" strokeWidth="1.8" />
          {/* Intersection (-1.27, 7.15) */}
          <circle cx={px(-1.27)} cy={py(7.15)} r="3.6" fill="#dc2626" />
          <line x1={px(-1.27)} y1={py(7.15)} x2={px(-1.27)} y2={oy} stroke="#dc2626" strokeWidth="1.1" strokeDasharray="3 3" />
          <text x={px(-1.27)} y={oy + 24} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#dc2626">−1.27</text>
        </g>
      )}
    </svg>
  );
}
