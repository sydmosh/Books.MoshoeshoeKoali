export type PhysicsDomain =
  | 'Mechanics'
  | 'Electricity & Magnetism'
  | 'Waves & Optics'
  | 'Thermodynamics'
  | 'Modern & Quantum Physics';

export interface PhysicalConstant {
  id: string;
  name: string;
  symbol: string;
  value: number;
  unit: string;
  category: 'Universal' | 'Electromagnetic' | 'Atomic & Nuclear' | 'Physico-Chemical';
  description: string;
}

export interface FormulaVariable {
  symbol: string;
  name: string;
  unit: string;
  defaultValue?: number;
}

export interface PhysicsFormula {
  id: string;
  title: string;
  symbolicEq: string;
  domain: PhysicsDomain;
  description: string;
  variables: FormulaVariable[];
  exampleProblem?: string;
  solutionSteps?: string[];
}

export interface ProjectileParams {
  initialVelocity: number; // m/s
  angleDegrees: number; // degrees
  gravity: number; // m/s²
  initialHeight: number; // m
}

export interface ProjectileResult {
  maxHeight: number;
  flightTime: number;
  range: number;
  vx: number;
  vyInitial: number;
}

export interface PendulumParams {
  length: number; // m
  mass: number; // kg
  gravity: number; // m/s²
  initialAngleDegrees: number; // degrees
}

export interface CircuitParams {
  voltage: number; // V
  resistor1: number; // Ω
  resistor2: number; // Ω
  connectionType: 'series' | 'parallel';
}

export interface OpticsParams {
  focalLength: number; // cm
  objectDistance: number; // cm
  objectHeight: number; // cm
  lensType: 'convex' | 'concave';
}

export interface PhysicsDashboardStats {
  totalConstants: number;
  totalFormulas: number;
  simulationsAvailable: number;
  lessonsCompleted: number;
  quizzesCompleted: number;
  averageScore: number;
}
