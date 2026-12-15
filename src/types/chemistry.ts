export type ElementCategory =
  | 'alkali-metal'
  | 'alkaline-earth'
  | 'transition-metal'
  | 'post-transition-metal'
  | 'metalloid'
  | 'reactive-nonmetal'
  | 'noble-gas'
  | 'lanthanide'
  | 'actinide'
  | 'unknown';

export type ElementState = 'solid' | 'liquid' | 'gas' | 'unknown';

export interface ChemicalIsotope {
  massNumber: number;
  symbol: string;
  name: string;
  abundance: string; // e.g. "99.98%"
  halfLife?: string; // e.g. "Stable" or "12.3 years"
  isStable: boolean;
}

export interface CommonCompound {
  formula: string;
  name: string;
  uses: string;
}

export interface ElementData {
  atomicNumber: number;
  symbol: string;
  name: string;
  atomicMass: number;
  category: ElementCategory;
  period: number;
  group: number | null; // null for lanthanides/actinides
  block: 's' | 'p' | 'd' | 'f';
  electronConfiguration: string;
  electronegativity: number | null;
  meltingPoint: number | null; // in Kelvin
  boilingPoint: number | null; // in Kelvin
  density: number | null; // in g/cm³ or g/L
  stateAtRoomTemp: ElementState;
  discoveryYear: number | string;
  discoveredBy: string;
  oxidationStates: number[];
  valenceElectrons: number;
  shellDistribution: number[];
  description: string;
  uses?: string[];
  hazards?: string[];
  abundance?: string;
  isotopes?: ChemicalIsotope[];
  compounds?: CommonCompound[];
  educationalNotes?: string[];
}

export interface ChemistryTopic {
  id: string;
  title: string;
  slug: string;
  description: string;
  iconName: string;
  estimatedMinutes: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  lessonsCount: number;
  category: string;
}

export interface ChemistryDashboardStats {
  totalElements: number;
  lessonsCompleted: number;
  quizzesCompleted: number;
  averageQuizScore: number;
  learningStreakDays: number;
  topicsMastered: number;
  topicsNeedingRevision: number;
}

export interface CategoryInfo {
  id: ElementCategory;
  name: string;
  color: string; // Tailwind background color
  borderColor: string;
  textColor: string;
  description: string;
}
