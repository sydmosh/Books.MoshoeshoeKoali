import {
  CELL_ORGANELLES,
  DNA_BASES,
  BODY_SYSTEMS,
  ECOSYSTEM_FOOD_CHAIN,
  BIOLOGY_CONCEPTS,
} from '@/data/biology/concepts';
import {
  CellOrganelle,
  DNABase,
  BodySystem,
  GeneticCrossResult,
  BiologyDashboardStats,
} from '@/types/biology';
import {
  BIOLOGY_EXPERIMENTS,
  getBiologyExperimentBySlug,
} from '@/data/biology/experiments';
import { BIOLOGY_EQUIPMENT, getBiologyEquipmentById } from '@/data/biology/lab-equipment';
import { BIOLOGY_SPECIMENS, getSpecimenById } from '@/data/biology/specimens';
import { BIOLOGY_PRACTICAL_SKILLS, getBiologySkill } from '@/data/biology/practical-skills';
import {
  BiologyExperiment,
  BiologyTopicArea,
  BiologyPracticalSkillId,
  BiologyLearnerProfile,
  BiologyMarkingResult,
  BiologyMarkingSubmission,
} from '@/types/biology-lab';

export function getAllOrganelles(): CellOrganelle[] {
  return CELL_ORGANELLES;
}

export function getDNABases(): DNABase[] {
  return DNA_BASES;
}

export function getBodySystems(): BodySystem[] {
  return BODY_SYSTEMS;
}

export function getEcosystemChain() {
  return ECOSYSTEM_FOOD_CHAIN;
}

export function getBiologyConcepts() {
  return BIOLOGY_CONCEPTS;
}

// ────────────────────────────────────────────────────────
// Punnett Square Genetics Cross
// Monohybrid cross: e.g. parent1='Aa', parent2='Aa'
// ────────────────────────────────────────────────────────
export function punnettSquare(parent1: string, parent2: string): GeneticCrossResult {
  // Simple monohybrid: 2-char genotypes
  const alleles1 = parent1.split('');
  const alleles2 = parent2.split('');

  const square: string[][] = [];
  const genotypeCounts: Record<string, number> = {};
  const offspringGenotypes: string[] = [];

  for (const a1 of alleles1) {
    const row: string[] = [];
    for (const a2 of alleles2) {
      // Canonical form: uppercase first
      const genotype = [a1, a2].sort((x, y) => x.toLowerCase().localeCompare(y.toLowerCase()) || x.localeCompare(y)).join('');
      row.push(genotype);
      genotypeCounts[genotype] = (genotypeCounts[genotype] || 0) + 1;
      if (!offspringGenotypes.includes(genotype)) offspringGenotypes.push(genotype);
    }
    square.push(row);
  }

  // Determine phenotypes (uppercase = dominant)
  const dominantAllele = parent1[0].toUpperCase();
  const phenotypes: Record<string, number> = {};
  const offspringPhenotypes: string[] = [];

  for (const [geno, count] of Object.entries(genotypeCounts)) {
    const hasDominant = geno.includes(dominantAllele);
    const pheno = hasDominant ? 'Dominant' : 'Recessive';
    phenotypes[pheno] = (phenotypes[pheno] || 0) + count;
    if (!offspringPhenotypes.includes(pheno)) offspringPhenotypes.push(pheno);
  }

  return {
    parent1Genotype: parent1,
    parent2Genotype: parent2,
    offspringGenotypes,
    offspringPhenotypes,
    ratios: { ...genotypeCounts, ...phenotypes },
    punnettSquare: square,
  };
}

// ────────────────────────────────────────────────────────
// DNA Transcription & Translation helpers
// ────────────────────────────────────────────────────────
export function transcribeDNA(dnaStrand: string): string {
  // DNA → mRNA: A→U, T→A, G→C, C→G
  return dnaStrand.toUpperCase().replace(/[ATGC]/g, (base) => {
    switch (base) {
      case 'A': return 'U';
      case 'T': return 'A';
      case 'G': return 'C';
      case 'C': return 'G';
      default: return base;
    }
  });
}

export function getComplementaryStrand(dnaStrand: string): string {
  return dnaStrand.toUpperCase().replace(/[ATGC]/g, (base) => {
    switch (base) {
      case 'A': return 'T';
      case 'T': return 'A';
      case 'G': return 'C';
      case 'C': return 'G';
      default: return base;
    }
  });
}

export function getBiologyDashboardStats(): BiologyDashboardStats {
  return {
    totalConcepts: BIOLOGY_CONCEPTS.length,
    totalOrganelles: CELL_ORGANELLES.length,
    bodySystemsCount: BODY_SYSTEMS.length,
    ecosystemTools: 3,
    lessonsCompleted: 15,
    averageScore: 85,
  };
}

// ────────────────────────────────────────────────────────
// ECOL Biology Laboratory — catalogue & query helpers
// ────────────────────────────────────────────────────────

export function getBiologyExperiments(): BiologyExperiment[] {
  return BIOLOGY_EXPERIMENTS.filter((e) => e.status === 'published');
}

export { getBiologyExperimentBySlug };

export function getBiologyExperimentsByTopic(topic: BiologyTopicArea): BiologyExperiment[] {
  return getBiologyExperiments().filter((e) => e.topic === topic);
}

export function getBiologyTopics(): { topic: BiologyTopicArea; count: number }[] {
  const map = new Map<BiologyTopicArea, number>();
  for (const e of getBiologyExperiments()) {
    map.set(e.topic, (map.get(e.topic) ?? 0) + 1);
  }
  return Array.from(map.entries()).map(([topic, count]) => ({ topic, count }));
}

export function getBiologyExperimentsBySkill(skill: BiologyPracticalSkillId): BiologyExperiment[] {
  return getBiologyExperiments().filter((e) => e.practicalSkill === skill);
}

export function getBiologyExperimentsByStatus(officialStatus: 'ECOL Prescribed' | 'Supplementary / Enrichment'): BiologyExperiment[] {
  return getBiologyExperiments().filter((e) => e.syllabus.officialStatus === officialStatus);
}

export function getBiologyEquipment() {
  return BIOLOGY_EQUIPMENT;
}

export { getBiologyEquipmentById };

export function getBiologyEquipmentForExperiment(slug: string) {
  const exp = getBiologyExperimentBySlug(slug);
  if (!exp) return [];
  return BIOLOGY_EQUIPMENT.filter((eq) => exp.equipmentIds.includes(eq.id));
}

export function getBiologySpecimens() {
  return BIOLOGY_SPECIMENS;
}

export { getSpecimenById };

export function getBiologyPracticalSkills() {
  return BIOLOGY_PRACTICAL_SKILLS;
}

export { getBiologySkill };

// ────────────────────────────────────────────────────────
// Automatic marking for a Biology practical submission
// Returns four strand scores + overall percentage. Heuristic
// only — teachers should review and override final marks.
// ────────────────────────────────────────────────────────

export function markBiologyExperiment(experiment: BiologyExperiment, submission: BiologyMarkingSubmission): BiologyMarkingResult {
  const total = experiment.totalMarks;
  const maxPlanning = total * 0.2;
  const maxExecution = total * 0.3;
  const maxData = total * 0.25;
  const maxReasoning = total * 0.25;

  let planning = 0;
  let execution = 0;
  let dataHandling = 0;
  let reasoning = 0;

  if (submission.prediction.trim().length > 10) planning += maxPlanning * 0.5;
  if (submission.variables.independent && submission.variables.dependent) planning += maxPlanning * 0.5;

  const filledRows = submission.rows.filter((r) =>
    Object.values(r).some((v) => v && String(v).trim() !== '')
  ).length;
  const expectedRows = Math.max(1, experiment.observationTable.length > 1 ? 3 : 1);
  execution = Math.min(maxExecution, (filledRows / expectedRows) * maxExecution);

  if (submission.calculations.trim().length > 5) dataHandling += maxData * 0.5;
  if (submission.graphDrawn) dataHandling += maxData * 0.5;

  if (submission.conclusion.trim().length > 20) reasoning += maxReasoning * 0.5;
  if (submission.evaluation.trim().length > 10) reasoning += maxReasoning * 0.5;

  const r2 = (n: number) => Math.round(n);
  const strands = {
    planning: r2(planning),
    execution: r2(execution),
    dataHandling: r2(dataHandling),
    reasoning: r2(reasoning),
  };
  const percentage = r2(((planning + execution + dataHandling + reasoning) / total) * 100);

  const strengths: string[] = [];
  const weaknesses: string[] = [];
  if (strands.planning >= maxPlanning * 0.7) strengths.push('Clear aim and identification of variables.');
  else weaknesses.push('State the aim and identify independent/dependent variables.');
  if (strands.execution >= maxExecution * 0.7) strengths.push('Observations/measurements recorded.');
  else weaknesses.push('Record more complete observations in the table.');
  if (strands.dataHandling >= maxData * 0.7) strengths.push('Calculations and graph completed.');
  else weaknesses.push('Show calculations and produce the required graph.');
  if (strands.reasoning >= maxReasoning * 0.7) strengths.push('Conclusion and evaluation explained.');
  else weaknesses.push('Write a fuller conclusion and evaluate the method.');

  return {
    experimentId: experiment.id,
    percentage,
    totalMarks: total,
    strands,
    strengths,
    weaknesses,
    skillsGained: [experiment.practicalSkill],
    recommendedSlug: recommendBiologyExperiment(demoBiologyLearnerProfile()),
  };
}

// ────────────────────────────────────────────────────────
// Recommendation engine (§22) — picks the topic with the
// lowest skill mastery and returns a matching experiment.
// ────────────────────────────────────────────────────────

export function recommendBiologyExperiment(profile: BiologyLearnerProfile): string | undefined {
  const all = getBiologyExperiments();
  const completed = new Set(
    profile.recentResults.map((r) => r.experimentId).concat(
      all.filter((e) => profile.weakTopics.includes(e.topic)).map((e) => e.id)
    )
  );
  // Weakest topic by average skill mastery
  const topicScore = new Map<BiologyTopicArea, number>();
  for (const e of all) {
    const cur = topicScore.get(e.topic) ?? 0;
    topicScore.set(e.topic, cur + (profile.skills[e.practicalSkill] ?? 50));
  }
  const weakest = Array.from(topicScore.entries())
    .sort((a, b) => a[1] - b[1])[0]?.[0];

  const candidate = all.find((e) => e.topic === weakest && !completed.has(e.id));
  if (candidate) return candidate.slug;
  const anyUnfinished = all.find((e) => !profile.recentResults.some((r) => r.name === e.name));
  return anyUnfinished?.slug;
}

// Demo learner profile for the "My Biology Laboratory" dashboard.
export function demoBiologyLearnerProfile(): BiologyLearnerProfile {
  const skillBase: Record<BiologyPracticalSkillId, number> = {
    observation: 82,
    measurement: 78,
    microscopy: 55,
    'biological-drawing': 60,
    labelling: 74,
    sampling: 68,
    'recording-data': 80,
    'identifying-variables': 70,
    'controlling-variables': 66,
    repetition: 72,
    averages: 76,
    calculations: 73,
    graphing: 58,
    'data-interpretation': 64,
    'experimental-design': 62,
    evaluation: 65,
    'scientific-communication': 79,
    'laboratory-safety': 88,
  };
  const weak = (Object.entries(skillBase) as [BiologyPracticalSkillId, number][])
    .sort((a, b) => a[1] - b[1])
    .slice(0, 2)
    .map(([k]) => k);

  return {
    learnerId: 'demo-learner',
    totalExperiments: getBiologyExperiments().length,
    completedExperiments: 5,
    practicalAverage: 74,
    currentTopic: 'Ecology',
    strongTopics: ['Cell Biology', 'Human Biology'],
    weakTopics: ['Ecology', 'Plant Biology'],
    skills: skillBase,
    badges: ['Safety Star', 'Data Recorder', 'Microscopist'],
    recentResults: [
      { experimentId: 'exp-cell-microscopy', name: 'Observing Cells Under the Microscope', score: 86, date: '2026-08-10' },
      { experimentId: 'exp-food-starch', name: 'Food Test: Starch (Iodine)', score: 90, date: '2026-08-11' },
      { experimentId: 'exp-pulse-exercise', name: 'Effect of Exercise on Pulse Rate', score: 78, date: '2026-08-12' },
      { experimentId: 'exp-respiration-seeds', name: 'Respiration in Germinating Seeds', score: 72, date: '2026-08-14' },
    ],
    recommendedSlug: 'ecology-quadrat',
  };
}

// Teacher overview data for the Biology Laboratory Teacher Dashboard.
export function demoBiologyTeacherData() {
  const experiments = getBiologyExperiments();
  const learners = [
    { name: 'Lerato M.', completed: 9, avg: 81 },
    { name: 'Thabo K.', completed: 7, avg: 74 },
    { name: 'Naleli P.', completed: 11, avg: 88 },
    { name: 'Kabelo S.', completed: 5, avg: 63 },
    { name: 'Masebo T.', completed: 8, avg: 77 },
  ];
  const topicPerf = getBiologyTopics().map((t) => ({
    topic: t.topic,
    average: Math.round(60 + ((t.topic.charCodeAt(0) % 30))),
  }));
  return {
    classSize: learners.length,
    experimentsTotal: experiments.length,
    completedAverage: Math.round(learners.reduce((s, l) => s + l.completed, 0) / learners.length),
    averageScore: Math.round(learners.reduce((s, l) => s + l.avg, 0) / learners.length),
    highest: Math.max(...learners.map((l) => l.avg)),
    lowest: Math.min(...learners.map((l) => l.avg)),
    learners,
    topicPerf,
    skillCoverage: getBiologyPracticalSkills().map((s) => ({
      skill: s.name,
      mastered: Math.round(50 + (s.id.charCodeAt(0) % 45)),
    })),
  };
}
