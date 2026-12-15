// ─────────────────────────────────────────────────────────────
// ECOL-Aligned Biology Laboratory — Type System
// Curriculum authority: https://www.examscouncil.org.ls/syllabus
// Shared base types (ECOLGrade, OfficialStatus, SyllabusReference,
// Experiment*, Marking*, Learner*) are reused from ./physics-lab.
// ─────────────────────────────────────────────────────────────

import type {
  ECOLGrade,
  SyllabusReference,
  ExperimentDifficulty,
  ExperimentStep,
  ExperimentVariable,
  ObservationColumn,
} from './physics-lab';

// Biology uses its own experiment-type vocabulary.
export type BiologyExperimentType = 'Physical' | 'Virtual' | 'Hybrid';

// Section is a free string so teachers can name strands per experiment.
export interface BiologyMarkingCriterion {
  section: string;
  criterion: string;
  maxMarks: number;
}

export interface BiologyMarkingSubmission {
  prediction: string;
  variables: { independent: string; dependent: string; controlled: string };
  rows: Record<string, string>[];
  calculations: string;
  conclusion: string;
  evaluation: string;
  graphDrawn: boolean;
}

export interface BiologyMarkingResult {
  experimentId: string;
  percentage: number;
  totalMarks: number;
  strands: { planning: number; execution: number; dataHandling: number; reasoning: number };
  strengths: string[];
  weaknesses: string[];
  skillsGained: BiologyPracticalSkillId[];
  recommendedSlug?: string;
}

// Biology-specific practical skills framework (§16)
export type BiologyPracticalSkillId =
  | 'observation'
  | 'measurement'
  | 'microscopy'
  | 'biological-drawing'
  | 'labelling'
  | 'sampling'
  | 'recording-data'
  | 'identifying-variables'
  | 'controlling-variables'
  | 'repetition'
  | 'averages'
  | 'calculations'
  | 'graphing'
  | 'data-interpretation'
  | 'experimental-design'
  | 'evaluation'
  | 'scientific-communication'
  | 'laboratory-safety';

export interface BiologyPracticalSkill {
  id: BiologyPracticalSkillId;
  name: string;
  description: string;
  category: 'Manipulative' | 'Cognitive' | 'Communication' | 'Safety';
}

export type BiologyTopicArea =
  | 'Cell Biology'
  | 'Biological Molecules'
  | 'Enzymes'
  | 'Plant Biology'
  | 'Human Biology'
  | 'Respiration'
  | 'Ecology';

// Biology-specific risk categories (§23)
export type BiologyRiskCategory =
  | 'Biological'
  | 'Chemical'
  | 'Glass'
  | 'Heat'
  | 'Sharp instruments'
  | 'Electrical'
  | 'Allergens'
  | 'Specimens'
  | 'Microorganisms'
  | 'General laboratory hazards';

export interface BiologyEquipmentItem {
  id: string;
  name: string;
  category: 'Optics' | 'Glassware' | 'Measuring' | 'Cutting' | 'Sampling' | 'General' | 'Safety';
  function: string;
  correctUse: string;
  safety: string;
  relevantExperimentSlugs: string[];
}

export interface BiologySpecimen {
  id: string;
  name: string;
  scientificName?: string;
  classification: string;
  biologicalGroup: 'Plant' | 'Animal' | 'Microorganism' | 'Tissue' | 'Prepared slide' | 'Invertebrate' | 'Vertebrate';
  habitat?: string;
  keyFeatures: string[];
  adaptations: string[];
  function: string;
  safety: string;
  syllabusTopic: BiologyTopicArea;
  imageHint: string;
}

// Virtual lab engines (§14)
export type BiologyVirtualEngine =
  | 'enzyme'
  | 'photosynthesis'
  | 'transpiration'
  | 'ecology'
  | 'microscopy'
  | 'none';

export interface VirtualLabControl {
  label: string;
  min: number;
  max: number;
  step: number;
  unit: string;
}

export interface BiologyVirtualLabConfig {
  engine: BiologyVirtualEngine;
  controls: VirtualLabControl[];
  graphX: string;
  graphY: string;
  gradientMeaning: string;
  // For microscopy engine
  specimens?: { id: string; label: string }[];
}

export interface BiologyExperiment {
  id: string;
  slug: string;
  name: string;
  subject: 'Biology';
  curriculum: 'ECOL';
  grade: ECOLGrade;
  topic: BiologyTopicArea;
  subTopic: string;
  learningOutcome: string;
  practicalSkill: BiologyPracticalSkillId;
  experimentType: BiologyExperimentType;
  difficulty: ExperimentDifficulty;
  estimatedDuration: number; // minutes
  isVirtual: boolean;
  syllabus: SyllabusReference;
  equipmentIds: string[];
  specimenIds: string[];
  materials: string[];
  safetyPrecautions: { risk: BiologyRiskCategory; precaution: string }[];
  theory: string;
  objective: string;
  hypothesis: string;
  variables: ExperimentVariable[];
  procedure: ExperimentStep[];
  observationTable: ObservationColumn[];
  expectedResults: string;
  calculationMethod: string;
  graphRequirements: string;
  conclusionRequirements: string;
  evaluationPrompts: string[];
  analysisQuestions: string[];
  examQuestions: { level: 'Knowledge' | 'Understanding' | 'Application' | 'Analysis' | 'Evaluation'; question: string }[];
  totalMarks: number;
  markingRubric: BiologyMarkingCriterion[];
  teacherNotes: string;
  learnerInstructions: string;
  virtualLab: BiologyVirtualLabConfig;
  ethicalNotes?: string;
  status: 'published' | 'draft' | 'archived';
}

export interface BiologyLearnerProfile {
  learnerId: string;
  totalExperiments: number;
  completedExperiments: number;
  practicalAverage: number;
  currentTopic: BiologyTopicArea;
  strongTopics: BiologyTopicArea[];
  weakTopics: BiologyTopicArea[];
  skills: Record<BiologyPracticalSkillId, number>; // 0-100 mastery
  badges: string[];
  recentResults: { experimentId: string; name: string; score: number; date: string }[];
  recommendedSlug?: string;
}
