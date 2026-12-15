import { mathsBooklets } from './maths-booklets';
import { mathsPastPaper2024P3 } from './maths-past-paper-2024-p3';
import { mathsPastPaper2024P1 } from './maths-past-paper-2024-p1';
import { mathsPastPaper2025P1 } from './maths-past-paper-2025-p1';
import { mathsPastPaper2025P3 } from './maths-past-paper-2025-p3';
import { biologyBooklets } from './biology-booklets';
import { accountingBooklets } from './accounting-booklets';
import { accountingTutorials } from './accounting-tutorials';
import { physicsBooklets } from './physics-booklets';
import { accountingPastPaper2023 } from './accounting-past-paper-2023';
import { accountingPastPaper2023P2 } from './accounting-past-paper-2023-p2';
import { accountingPastPaper2024P1 } from './accounting-past-paper-2024-p1';
import { accountingPastPaper2025P1 } from './accounting-past-paper-2025-p1';
import { accountingPastPaper2025P2 } from './accounting-past-paper-2025-p2';
import { accountingPastPaper2025ONP1 } from './accounting-past-paper-2025-o-n-p1';
import { accountingPastPaper2025ONP2 } from './accounting-past-paper-2025-o-n-p2';

export interface Question {
  id: string;
  number: number;
  question: string;
  parts?: { label: string; question: string }[];
  diagram?: string;
  marks: number;
  solution: string;
  solutionSteps?: string[];
  expectedAnswer?: string;
}

export interface Section {
  id: string;
  title: string;
  questions: Question[];
}

export interface RevisionSection {
  heading: string;
  content: string;
  examples?: string[];
}

export interface Booklet {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  totalMarks: number;
  /** Optional custom destination (e.g. a bespoke exam-paper page) */
  href?: string;
  /** Categorises the resource so the UI can apply distinct badges/sections */
  type?: 'tutorial' | 'practice' | 'past-paper';
  /** Optional year for past papers (e.g. 2023) */
  year?: number;
  sections: Section[];
  revisionNotes?: {
    title: string;
    sections: RevisionSection[];
  };
}

export interface Subject {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  gradient: string;
  booklets: Booklet[];
}

// Past papers collection (must be declared before `subjects` so the array initialiser can reference it)
export const accountingPastPapers: Booklet[] = [
  { ...accountingPastPaper2023, type: 'past-paper' as const, year: 2023 },
  { ...accountingPastPaper2023P2, type: 'past-paper' as const, year: 2023 },
  { ...accountingPastPaper2024P1, type: 'past-paper' as const, year: 2024 },
  { ...accountingPastPaper2025P1, type: 'past-paper' as const, year: 2025 },
  { ...accountingPastPaper2025P2, type: 'past-paper' as const, year: 2025 },
  { ...accountingPastPaper2025ONP1, type: 'past-paper' as const, year: 2025 },
  { ...accountingPastPaper2025ONP2, type: 'past-paper' as const, year: 2025 },
];

export const subjects: Subject[] = [
  {
    id: 'maths',
    name: 'Mathematics',
    slug: 'mathematics',
    description: 'IGCSE Mathematics practice booklets covering algebra, geometry, number, and probability.',
    icon: 'Calculator',
    gradient: 'from-indigo-500 to-purple-600',
    booklets: [...mathsBooklets, { ...mathsPastPaper2024P1, type: 'past-paper' as const, year: 2024 }, { ...mathsPastPaper2025P1, type: 'past-paper' as const, year: 2025 }, { ...mathsPastPaper2024P3, type: 'past-paper' as const, year: 2024 }, { ...mathsPastPaper2025P3, type: 'past-paper' as const, year: 2025 }],
  },
  {
    id: 'biology',
    name: 'Biology',
    slug: 'biology',
    description: 'IGCSE Biology practice booklets covering cell biology, nutrition, transport, and ecology.',
    icon: 'Leaf',
    gradient: 'from-green-500 to-emerald-600',
    booklets: biologyBooklets,
  },
  {
    id: 'accounting',
    name: 'Accounting',
    slug: 'accounting',
    description: 'LGCSE Accounting practice booklets covering the accounting equation, double entry, and financial statements.',
    icon: 'Landmark',
    gradient: 'from-amber-500 to-orange-600',
    booklets: [...accountingTutorials, ...accountingBooklets, ...accountingPastPapers],
  },
  {
    id: 'physics',
    name: 'Physics',
    slug: 'physics',
    description: 'IGCSE Physics practice booklets covering forces, energy, waves, and electricity.',
    icon: 'Atom',
    gradient: 'from-blue-500 to-cyan-600',
    booklets: physicsBooklets,
  },
];

export function getAllBooklets(): Booklet[] {
  return subjects.flatMap((s) => s.booklets);
}

export function getSubjectBySlug(slug: string): Subject | undefined {
  return subjects.find((s) => s.slug === slug);
}

export function getBookletById(id: string): Booklet | undefined {
  return subjects.flatMap((s) => s.booklets).find((b) => b.id === id);
}

// Re-export for backward compatibility
export { mathsBooklets, biologyBooklets, accountingBooklets, physicsBooklets };
