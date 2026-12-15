export type MathDomain =
  | 'Algebra'
  | 'Geometry'
  | 'Trigonometry'
  | 'Calculus'
  | 'Statistics & Probability'
  | 'Number Theory';

export interface MathFormula {
  id: string;
  title: string;
  symbolicEq: string;
  domain: MathDomain;
  description: string;
  variables: MathVariable[];
}

export interface MathVariable {
  symbol: string;
  name: string;
  unit?: string;
  defaultValue?: number;
}

export interface QuadraticResult {
  discriminant: number;
  root1: number | null;
  root2: number | null;
  vertex: { x: number; y: number };
  nature: 'Two Real Roots' | 'One Repeated Root' | 'No Real Roots';
}

export interface TrigResult {
  sinValue: number;
  cosValue: number;
  tanValue: number;
  angleRad: number;
}

export interface StatisticsResult {
  mean: number;
  median: number;
  mode: number[];
  standardDeviation: number;
  variance: number;
  range: number;
  count: number;
}

export interface MatrixData {
  rows: number;
  cols: number;
  values: number[][];
}

export interface GeometryShape {
  id: string;
  name: string;
  icon: string;
  properties: string[];
  areaFormula: string;
  perimeterFormula: string;
}

export interface MathDashboardStats {
  totalFormulas: number;
  totalTools: number;
  topicsAvailable: number;
  lessonsCompleted: number;
  practiceProblems: number;
  averageScore: number;
}
