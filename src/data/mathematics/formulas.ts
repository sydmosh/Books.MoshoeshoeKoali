import { MathFormula, GeometryShape } from '@/types/mathematics';

export const MATH_FORMULAS: MathFormula[] = [
  {
    id: 'quadratic-formula',
    title: 'Quadratic Formula',
    symbolicEq: 'x = (-b ± √(b² - 4ac)) / 2a',
    domain: 'Algebra',
    description: 'Solves any quadratic equation ax² + bx + c = 0 for its roots using the discriminant.',
    variables: [
      { symbol: 'a', name: 'Coefficient a', defaultValue: 1 },
      { symbol: 'b', name: 'Coefficient b', defaultValue: -5 },
      { symbol: 'c', name: 'Coefficient c', defaultValue: 6 },
    ],
  },
  {
    id: 'slope-intercept',
    title: 'Slope-Intercept Form',
    symbolicEq: 'y = mx + b',
    domain: 'Algebra',
    description: 'Linear equation relating slope m and y-intercept b to define a straight line.',
    variables: [
      { symbol: 'm', name: 'Slope (gradient)', defaultValue: 2 },
      { symbol: 'b', name: 'Y-intercept', defaultValue: 3 },
      { symbol: 'x', name: 'X value', defaultValue: 5 },
    ],
  },
  {
    id: 'pythagorean',
    title: 'Pythagorean Theorem',
    symbolicEq: 'c² = a² + b²',
    domain: 'Geometry',
    description: 'In a right-angled triangle, the square of the hypotenuse equals the sum of squares of the other two sides.',
    variables: [
      { symbol: 'a', name: 'Side a', defaultValue: 3 },
      { symbol: 'b', name: 'Side b', defaultValue: 4 },
    ],
  },
  {
    id: 'circle-area',
    title: 'Area of a Circle',
    symbolicEq: 'A = π × r²',
    domain: 'Geometry',
    description: 'Calculates the area enclosed by a circle given its radius.',
    variables: [
      { symbol: 'r', name: 'Radius', unit: 'units', defaultValue: 5 },
    ],
  },
  {
    id: 'sin-rule',
    title: 'Sine Rule',
    symbolicEq: 'a/sin(A) = b/sin(B) = c/sin(C)',
    domain: 'Trigonometry',
    description: 'Relates sides and opposite angles in any triangle, used when given two angles and one side (AAS) or two sides and a non-included angle (SSA).',
    variables: [
      { symbol: 'a', name: 'Side a', defaultValue: 8 },
      { symbol: 'A', name: 'Angle A (degrees)', defaultValue: 30 },
      { symbol: 'B', name: 'Angle B (degrees)', defaultValue: 45 },
    ],
  },
  {
    id: 'cosine-rule',
    title: 'Cosine Rule',
    symbolicEq: 'c² = a² + b² - 2ab·cos(C)',
    domain: 'Trigonometry',
    description: 'Generalisation of the Pythagorean theorem for any triangle. Finds the third side given two sides and the included angle.',
    variables: [
      { symbol: 'a', name: 'Side a', defaultValue: 7 },
      { symbol: 'b', name: 'Side b', defaultValue: 10 },
      { symbol: 'C', name: 'Angle C (degrees)', defaultValue: 60 },
    ],
  },
  {
    id: 'derivative-power',
    title: 'Power Rule for Differentiation',
    symbolicEq: 'd/dx (xⁿ) = n·xⁿ⁻¹',
    domain: 'Calculus',
    description: 'The derivative of x raised to a power n, bringing the exponent down as coefficient.',
    variables: [
      { symbol: 'n', name: 'Exponent', defaultValue: 3 },
      { symbol: 'x', name: 'X value', defaultValue: 2 },
    ],
  },
  {
    id: 'compound-interest',
    title: 'Compound Interest',
    symbolicEq: 'A = P(1 + r/n)^(nt)',
    domain: 'Number Theory',
    description: 'Calculates accumulated amount including compound interest over time.',
    variables: [
      { symbol: 'P', name: 'Principal', unit: '$', defaultValue: 1000 },
      { symbol: 'r', name: 'Annual Rate (decimal)', defaultValue: 0.05 },
      { symbol: 'n', name: 'Compounds per Year', defaultValue: 12 },
      { symbol: 't', name: 'Time (years)', defaultValue: 5 },
    ],
  },
  {
    id: 'permutations',
    title: 'Permutations',
    symbolicEq: 'P(n, r) = n! / (n - r)!',
    domain: 'Statistics & Probability',
    description: 'Number of ordered arrangements of r items chosen from n distinct items.',
    variables: [
      { symbol: 'n', name: 'Total items', defaultValue: 10 },
      { symbol: 'r', name: 'Chosen items', defaultValue: 3 },
    ],
  },
  {
    id: 'combinations',
    title: 'Combinations',
    symbolicEq: 'C(n, r) = n! / (r! × (n - r)!)',
    domain: 'Statistics & Probability',
    description: 'Number of unordered selections of r items from n distinct items.',
    variables: [
      { symbol: 'n', name: 'Total items', defaultValue: 10 },
      { symbol: 'r', name: 'Chosen items', defaultValue: 3 },
    ],
  },
];

export const GEOMETRY_SHAPES: GeometryShape[] = [
  { id: 'circle', name: 'Circle', icon: '⬤', properties: ['Radius', 'Diameter', 'Circumference'], areaFormula: 'A = πr²', perimeterFormula: 'C = 2πr' },
  { id: 'rectangle', name: 'Rectangle', icon: '▬', properties: ['Length', 'Width', 'Diagonal'], areaFormula: 'A = l × w', perimeterFormula: 'P = 2(l + w)' },
  { id: 'triangle', name: 'Triangle', icon: '▲', properties: ['Base', 'Height', 'Sides'], areaFormula: 'A = ½ × b × h', perimeterFormula: 'P = a + b + c' },
  { id: 'trapezium', name: 'Trapezium', icon: '⏢', properties: ['Parallel sides', 'Height'], areaFormula: 'A = ½(a + b) × h', perimeterFormula: 'P = a + b + c + d' },
  { id: 'sphere', name: 'Sphere', icon: '🔵', properties: ['Radius'], areaFormula: 'SA = 4πr²', perimeterFormula: 'V = ⁴⁄₃πr³' },
  { id: 'cylinder', name: 'Cylinder', icon: '🛢️', properties: ['Radius', 'Height'], areaFormula: 'SA = 2πr(r + h)', perimeterFormula: 'V = πr²h' },
];
