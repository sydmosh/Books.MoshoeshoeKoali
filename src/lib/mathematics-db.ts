import { MATH_FORMULAS, GEOMETRY_SHAPES } from '@/data/mathematics/formulas';
import {
  MathFormula,
  MathDomain,
  QuadraticResult,
  TrigResult,
  StatisticsResult,
  MathDashboardStats,
} from '@/types/mathematics';

export function getAllMathFormulas(): MathFormula[] {
  return MATH_FORMULAS;
}

export function getMathFormulasByDomain(domain: MathDomain): MathFormula[] {
  return MATH_FORMULAS.filter(f => f.domain === domain);
}

export function getGeometryShapes() {
  return GEOMETRY_SHAPES;
}

// ────────────────────────────────────────────────────────
// 1. Quadratic Equation Solver  ax² + bx + c = 0
// ────────────────────────────────────────────────────────
export function solveQuadratic(a: number, b: number, c: number): QuadraticResult {
  const discriminant = b * b - 4 * a * c;
  const vertexX = -b / (2 * a);
  const vertexY = a * vertexX * vertexX + b * vertexX + c;

  if (discriminant > 0) {
    const sqrtD = Math.sqrt(discriminant);
    return {
      discriminant: parseFloat(discriminant.toFixed(4)),
      root1: parseFloat(((-b + sqrtD) / (2 * a)).toFixed(4)),
      root2: parseFloat(((-b - sqrtD) / (2 * a)).toFixed(4)),
      vertex: { x: parseFloat(vertexX.toFixed(4)), y: parseFloat(vertexY.toFixed(4)) },
      nature: 'Two Real Roots',
    };
  } else if (discriminant === 0) {
    return {
      discriminant: 0,
      root1: parseFloat((-b / (2 * a)).toFixed(4)),
      root2: parseFloat((-b / (2 * a)).toFixed(4)),
      vertex: { x: parseFloat(vertexX.toFixed(4)), y: parseFloat(vertexY.toFixed(4)) },
      nature: 'One Repeated Root',
    };
  } else {
    return {
      discriminant: parseFloat(discriminant.toFixed(4)),
      root1: null,
      root2: null,
      vertex: { x: parseFloat(vertexX.toFixed(4)), y: parseFloat(vertexY.toFixed(4)) },
      nature: 'No Real Roots',
    };
  }
}

// ────────────────────────────────────────────────────────
// 2. Trigonometric Solver
// ────────────────────────────────────────────────────────
export function solveTrig(angleDegrees: number): TrigResult {
  const rad = (angleDegrees * Math.PI) / 180;
  return {
    sinValue: parseFloat(Math.sin(rad).toFixed(6)),
    cosValue: parseFloat(Math.cos(rad).toFixed(6)),
    tanValue: parseFloat(Math.tan(rad).toFixed(6)),
    angleRad: parseFloat(rad.toFixed(6)),
  };
}

// ────────────────────────────────────────────────────────
// 3. Statistics Calculator
// ────────────────────────────────────────────────────────
export function calculateStatistics(data: number[]): StatisticsResult {
  if (data.length === 0) {
    return { mean: 0, median: 0, mode: [], standardDeviation: 0, variance: 0, range: 0, count: 0 };
  }

  const sorted = [...data].sort((a, b) => a - b);
  const n = sorted.length;
  const sum = sorted.reduce((s, v) => s + v, 0);
  const mean = sum / n;

  // Median
  const median = n % 2 === 0
    ? (sorted[n / 2 - 1] + sorted[n / 2]) / 2
    : sorted[Math.floor(n / 2)];

  // Mode
  const freq: Record<number, number> = {};
  sorted.forEach(v => { freq[v] = (freq[v] || 0) + 1; });
  const maxFreq = Math.max(...Object.values(freq));
  const mode = maxFreq > 1
    ? Object.keys(freq).filter(k => freq[Number(k)] === maxFreq).map(Number)
    : [];

  // Variance & Standard Deviation (population)
  const variance = sorted.reduce((s, v) => s + (v - mean) ** 2, 0) / n;
  const standardDeviation = Math.sqrt(variance);

  return {
    mean: parseFloat(mean.toFixed(4)),
    median: parseFloat(median.toFixed(4)),
    mode,
    standardDeviation: parseFloat(standardDeviation.toFixed(4)),
    variance: parseFloat(variance.toFixed(4)),
    range: parseFloat((sorted[n - 1] - sorted[0]).toFixed(4)),
    count: n,
  };
}

// ────────────────────────────────────────────────────────
// 4. Factorial, Permutation, Combination
// ────────────────────────────────────────────────────────
export function factorial(n: number): number {
  if (n <= 1) return 1;
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

export function permutation(n: number, r: number): number {
  return factorial(n) / factorial(n - r);
}

export function combination(n: number, r: number): number {
  return factorial(n) / (factorial(r) * factorial(n - r));
}

export function getMathDashboardStats(): MathDashboardStats {
  return {
    totalFormulas: MATH_FORMULAS.length,
    totalTools: 5,
    topicsAvailable: 6,
    lessonsCompleted: 24,
    practiceProblems: 150,
    averageScore: 91,
  };
}
