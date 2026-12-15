export type ItilDomainId =
  | 'fundamentals'
  | 'service-value-system'
  | 'guiding-principles-dimensions'
  | 'practices'
  | 'digital-transformation';

export interface ItilDomain {
  id: ItilDomainId;
  number: number;
  title: string;
  weight: string;
  summary: string;
  keyTopics: string[];
}

export interface ItilQuestion {
  id: string;
  domainId: ItilDomainId;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ItilPractice {
  id: string;
  name: string;
  description: string;
  category: 'General Management' | 'Service Management' | 'Technical Management';
  keyElements: string[];
}

export interface ItilGuidingPrinciple {
  id: string;
  name: string;
  description: string;
  keyConsideration: string;
}

export interface ItilDimension {
  id: string;
  name: string;
  description: string;
  keyElements: string[];
}

export interface ItilValueChainActivity {
  id: string;
  name: string;
  description: string;
  keyActivities: string[];
}

export interface ItilLearningPathTerm {
  term: string;
  definition: string;
}

export interface ItilLearningPathLesson {
  id: string;
  title: string;
  durationMin: number;
  summary: string;
  keyPoints: string[];
  terminology?: ItilLearningPathTerm[];
  examTips?: string[];
  references?: string[];
  checkpointQuestionId?: string;
  visualKey?: string;
}

export interface ItilLearningPathModule {
  id: string;
  title: string;
  lessons: ItilLearningPathLesson[];
}

export interface ItilLearningPath {
  domainId: ItilDomainId;
  title: string;
  intro: string;
  objective: string;
  weight: string;
  modules: ItilLearningPathModule[];
}

export type ItilVisualKind =
  | { kind: 'table'; title?: string; caption?: string; columns: string[]; rows: string[][] }
  | { kind: 'flow'; title?: string; caption?: string; orientation?: 'horizontal' | 'vertical'; steps: { label: string; sub?: string }[] }
  | { kind: 'bars'; title?: string; caption?: string; max?: number; unit?: string; items: { label: string; value: number; note?: string }[] }
  | { kind: 'rank'; title?: string; caption?: string; ranked: { label: string; desc: string }[] };