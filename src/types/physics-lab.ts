// ECOL-Aligned Physics Laboratory type definitions
// These types support the full interactive practical laboratory workflow:
// curriculum -> topics -> experiments -> virtual/physical lab -> assessment -> analytics.

export type ECOLGrade = 'Form 1' | 'Form 2' | 'Form 3' | 'Form 4' | 'LGCSE';

export type PhysicsTopicArea =
  | 'Measurement'
  | 'Mechanics'
  | 'Thermal Physics'
  | 'Waves'
  | 'Light'
  | 'Electricity'
  | 'Magnetism & Electromagnetism'
  | 'Modern Physics';

export type ExperimentDifficulty = 'Easy' | 'Medium' | 'Hard';

export type OfficialStatus = 'ECOL Prescribed' | 'Supplementary / Enrichment';

export type ExperimentType = 'Virtual Lab' | 'Physical Lab' | 'Hybrid';

export type RiskCategory =
  | 'Electrical'
  | 'Heat'
  | 'Glass'
  | 'Moving equipment'
  | 'Sharp objects'
  | 'Optical equipment'
  | 'General laboratory hazards';

export type PracticalSkillId =
  | 'measurement'
  | 'reading-scales'
  | 'instruments'
  | 'recording'
  | 'controlling-variables'
  | 'identifying-variables'
  | 'accuracy'
  | 'precision'
  | 'repetition'
  | 'averaging'
  | 'estimation'
  | 'data-processing'
  | 'calculations'
  | 'graph-plotting'
  | 'gradient'
  | 'interpreting-graphs'
  | 'conclusions'
  | 'evaluating'
  | 'errors'
  | 'improvements'
  | 'safety';

export interface PracticalSkill {
  id: PracticalSkillId;
  name: string;
  description: string;
}

export interface SyllabusReference {
  curriculumSource: string; // e.g. "Examinations Council of Lesotho (ECOL)"
  sourceUrl: string; // official syllabus URL
  syllabusVersion: string; // e.g. "LGCSE Physical Science 2023"
  topicReference: string; // section / topic code
  officialStatus: OfficialStatus;
  lastVerified: string; // ISO date last verified against official syllabus
}

export interface EquipmentItem {
  id: string;
  name: string;
  description: string;
  function: string;
  unit: string;
  correctUsage: string;
  safetyInformation: string;
  icon?: string; // lucide icon name
}

export interface ExperimentVariable {
  name: string;
  type: 'independent' | 'dependent' | 'controlled';
  description: string;
}

export interface ExperimentStep {
  order: number;
  instruction: string;
}

export interface ObservationColumn {
  key: string;
  label: string;
  unit: string;
}

export interface MarkingCriterion {
  section: 'Planning' | 'Execution' | 'Data handling' | 'Scientific reasoning';
  criterion: string;
  maxMarks: number;
}

export interface VirtualLabConfig {
  // Identifies which reusable simulation component powers this experiment.
  engine:
    | 'ohms-law'
    | 'density'
    | 'moments'
    | 'projectile'
    | 'pendulum'
    | 'circuit'
    | 'optics'
    | 'none';
  controls: { label: string; min: number; max: number; step: number; unit: string }[];
  derivedReadings: { label: string; formula: string }[];
  graphX: string;
  graphY: string;
  gradientMeaning: string; // what the gradient represents, e.g. resistance
}

export interface PhysicsExperiment {
  id: string;
  slug: string;
  name: string;
  subject: 'Physics';
  curriculum: 'ECOL';
  grade: ECOLGrade;
  topic: PhysicsTopicArea;
  subTopic: string;
  learningOutcome: string;
  practicalSkill: PracticalSkillId;
  experimentType: ExperimentType;
  difficulty: ExperimentDifficulty;
  estimatedDuration: number; // minutes
  syllabus: SyllabusReference;
  equipmentIds: string[];
  materials: string[];
  safetyPrecautions: { risk: RiskCategory; precaution: string }[];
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
  analysisQuestions: string[];
  examQuestions: string[];
  totalMarks: number;
  markingRubric: MarkingCriterion[];
  teacherNotes: string;
  learnerInstructions: string;
  virtualLab: VirtualLabConfig;
  physicalLab: string;
  media: string[];
  status: 'published' | 'draft' | 'archived';
}

export interface LearnerExperimentRecord {
  experimentId: string;
  completed: boolean;
  score: number; // percentage
  skillsGained: PracticalSkillId[];
  weakSkills: PracticalSkillId[];
  completedAt?: string;
}

export interface LearnerPracticalProfile {
  learnerId: string;
  totalExperiments: number;
  completedExperiments: number;
  practicalAverage: number;
  currentTopic: PhysicsTopicArea;
  strongTopics: PhysicsTopicArea[];
  weakTopics: PhysicsTopicArea[];
  skills: Record<PracticalSkillId, number>; // 0-100 mastery
  badges: string[];
  recentResults: { experimentId: string; score: number; date: string }[];
  recommendedExperimentSlug?: string;
  progressPercent: number;
}

export interface MarkingSubmission {
  aim?: string;
  variables?: string;
  apparatus?: string;
  method?: string;
  safety?: string;
  measurementRows?: Record<string, string | number>[];
  calculations?: string;
  graphDone?: boolean;
  conclusion?: string;
  evaluation?: string;
  improvements?: string;
  repeats?: number;
}

export interface MarkingResult {
  totalMarks: number;
  maxMarks: number;
  percentage: number;
  breakdown: { section: string; awarded: number; max: number; feedback: string }[];
  strengths: string[];
  weaknesses: string[];
  skillsGained: PracticalSkillId[];
  skillsToImprove: PracticalSkillId[];
  recommendedSlug?: string;
}
