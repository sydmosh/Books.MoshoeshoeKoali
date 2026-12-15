export type BiologyDomain =
  | 'Cell Biology'
  | 'Genetics & Heredity'
  | 'Human Anatomy & Physiology'
  | 'Ecology & Environment'
  | 'Evolution & Classification'
  | 'Plant Biology';

export interface BiologyConcept {
  id: string;
  title: string;
  domain: BiologyDomain;
  description: string;
  keyTerms: string[];
  diagram?: string;
}

export interface CellOrganelle {
  id: string;
  name: string;
  function: string;
  foundIn: ('Animal' | 'Plant' | 'Both')[];
  size?: string;
  color: string;
}

export interface DNABase {
  letter: string;
  name: string;
  type: 'Purine' | 'Pyrimidine';
  complement: string;
  color: string;
}

export interface GeneticCrossResult {
  parent1Genotype: string;
  parent2Genotype: string;
  offspringGenotypes: string[];
  offspringPhenotypes: string[];
  ratios: Record<string, number>;
  punnettSquare: string[][];
}

export interface BodySystem {
  id: string;
  name: string;
  organs: string[];
  functions: string[];
  color: string;
}

export interface EcosystemComponent {
  id: string;
  name: string;
  type: 'Producer' | 'Primary Consumer' | 'Secondary Consumer' | 'Tertiary Consumer' | 'Decomposer';
  trophicLevel: number;
  energyPercentage: number;
}

export interface BiologyDashboardStats {
  totalConcepts: number;
  totalOrganelles: number;
  bodySystemsCount: number;
  ecosystemTools: number;
  lessonsCompleted: number;
  averageScore: number;
}
