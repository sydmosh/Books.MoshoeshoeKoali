import { PHYSICAL_CONSTANTS, PHYSICS_FORMULAS } from '@/data/physics/constants';
import {
  PhysicalConstant,
  PhysicsFormula,
  PhysicsDomain,
  ProjectileParams,
  ProjectileResult,
  PendulumParams,
  CircuitParams,
  OpticsParams,
  PhysicsDashboardStats,
} from '@/types/physics';
import { PHYSICS_EXPERIMENTS } from '@/data/physics/experiments';
import { PHYSICS_EQUIPMENT, getEquipmentById } from '@/data/physics/equipment';
import { PRACTICAL_SKILLS } from '@/data/physics/skills';
import {
  PhysicsExperiment,
  EquipmentItem,
  PracticalSkill,
  PhysicsTopicArea,
  ECOLGrade,
  PracticalSkillId,
  LearnerPracticalProfile,
  MarkingCriterion,
  MarkingSubmission,
  MarkingResult,
} from '@/types/physics-lab';

export function getAllConstants(): PhysicalConstant[] {
  return PHYSICAL_CONSTANTS;
}

export function getAllFormulas(): PhysicsFormula[] {
  return PHYSICS_FORMULAS;
}

export function getFormulasByDomain(domain: PhysicsDomain): PhysicsFormula[] {
  return PHYSICS_FORMULAS.filter((f) => f.domain === domain);
}

// 1. Projectile Motion Calculation Algorithm
export function calculateProjectile(params: ProjectileParams): ProjectileResult {
  const { initialVelocity: v0, angleDegrees: deg, gravity: g, initialHeight: h0 } = params;
  const rad = (deg * Math.PI) / 180;
  const vx = v0 * Math.cos(rad);
  const vyInitial = v0 * Math.sin(rad);

  // Peak height above launch: H_peak = h0 + vy^2 / (2g)
  const maxHeight = h0 + (vyInitial * vyInitial) / (2 * g);

  // Time of flight solving quadratic: h0 + vy*t - 0.5*g*t^2 = 0
  // 0.5*g*t^2 - vy*t - h0 = 0
  const a = 0.5 * g;
  const b = -vyInitial;
  const c = -h0;
  const discriminant = Math.sqrt(b * b - 4 * a * c);
  const flightTime = (-b + discriminant) / (2 * a);

  // Total horizontal range: R = vx * t_total
  const range = vx * flightTime;

  return {
    maxHeight: Math.max(0, parseFloat(maxHeight.toFixed(2))),
    flightTime: Math.max(0, parseFloat(flightTime.toFixed(2))),
    range: Math.max(0, parseFloat(range.toFixed(2))),
    vx: parseFloat(vx.toFixed(2)),
    vyInitial: parseFloat(vyInitial.toFixed(2)),
  };
}

// 2. Simple Pendulum Period Calculation: T = 2π * sqrt(L / g)
export function calculatePendulumPeriod(params: PendulumParams): number {
  const { length: L, gravity: g } = params;
  if (L <= 0 || g <= 0) return 0;
  const period = 2 * Math.PI * Math.sqrt(L / g);
  return parseFloat(period.toFixed(3));
}

// 3. DC Circuit Solver (Series vs Parallel)
export function calculateCircuit(params: CircuitParams): {
  totalResistance: number;
  totalCurrent: number;
  totalPower: number;
} {
  const { voltage: V, resistor1: R1, resistor2: R2, connectionType } = params;

  let totalResistance = 0;
  if (connectionType === 'series') {
    totalResistance = R1 + R2;
  } else {
    // Parallel: 1/R_total = 1/R1 + 1/R2
    totalResistance = (R1 * R2) / (R1 + R2);
  }

  const totalCurrent = totalResistance > 0 ? V / totalResistance : 0;
  const totalPower = V * totalCurrent;

  return {
    totalResistance: parseFloat(totalResistance.toFixed(2)),
    totalCurrent: parseFloat(totalCurrent.toFixed(2)),
    totalPower: parseFloat(totalPower.toFixed(2)),
  };
}

// 4. Thin Lens Equation Solver: 1/f = 1/v - 1/u (with Cartesian sign convention)
export function calculateOptics(params: OpticsParams): {
  imageDistance: number; // v
  magnification: number; // m = -v/u
  imageType: 'Real & Inverted' | 'Virtual & Upright';
} {
  const { focalLength: f, objectDistance: u, lensType } = params;

  // Sign convention: u is negative for real object in front of lens
  const uSigned = -Math.abs(u);
  const fSigned = lensType === 'convex' ? Math.abs(f) : -Math.abs(f);

  // 1/v = 1/f + 1/u
  const invV = 1 / fSigned + 1 / uSigned;
  const v = invV !== 0 ? 1 / invV : 0;
  const m = -v / uSigned;

  const imageType = v > 0 ? 'Real & Inverted' : 'Virtual & Upright';

  return {
    imageDistance: parseFloat(v.toFixed(2)),
    magnification: parseFloat(m.toFixed(2)),
    imageType,
  };
}

export function getPhysicsDashboardStats(): PhysicsDashboardStats {
  return {
    totalConstants: PHYSICAL_CONSTANTS.length,
    totalFormulas: PHYSICS_FORMULAS.length,
    simulationsAvailable: 4,
    lessonsCompleted: 18,
    quizzesCompleted: 12,
    averageScore: 87,
  };
}

/* ----------------------- ECOL PHYSICS LABORATORY ----------------------- */

export function getPhysicsExperiments(): PhysicsExperiment[] {
  return PHYSICS_EXPERIMENTS.filter((e) => e.status === 'published');
}

export function getExperimentBySlug(slug: string): PhysicsExperiment | undefined {
  return PHYSICS_EXPERIMENTS.find((e) => e.slug === slug && e.status === 'published');
}

export function getExperimentsByTopic(topic: PhysicsTopicArea): PhysicsExperiment[] {
  return getPhysicsExperiments().filter((e) => e.topic === topic);
}

export function getExperimentsByGrade(grade: ECOLGrade): PhysicsExperiment[] {
  return getPhysicsExperiments().filter((e) => e.grade === grade);
}

export function getPhysicsTopics(): PhysicsTopicArea[] {
  return Array.from(new Set(PHYSICS_EXPERIMENTS.map((e) => e.topic)));
}

export function getExperimentsBySkill(skill: PracticalSkillId): PhysicsExperiment[] {
  return getPhysicsExperiments().filter((e) => e.practicalSkill === skill);
}

export function getAllEquipment(): EquipmentItem[] {
  return PHYSICS_EQUIPMENT;
}

export function getEquipmentForExperiment(slug: string): EquipmentItem[] {
  const exp = getExperimentBySlug(slug);
  if (!exp) return [];
  return exp.equipmentIds.map((id) => getEquipmentById(id)).filter(Boolean) as EquipmentItem[];
}

export function getPracticalSkills(): PracticalSkill[] {
  return PRACTICAL_SKILLS;
}

export function getExperimentsByStatus(status: 'published' | 'draft' | 'archived'): PhysicsExperiment[] {
  return PHYSICS_EXPERIMENTS.filter((e) => e.status === status);
}

/* ----------------------- AUTOMATIC PRACTICAL MARKING ----------------------- */

function completeness(text: string | undefined, minWords: number): number {
  if (!text) return 0;
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.min(1, words / minWords);
}

// Lightweight automatic marking engine. It evaluates the four ECOL practical
// assessment strands (Planning, Execution, Data handling, Scientific reasoning)
// from a structured learner submission and returns a percentage plus feedback.
export function markExperiment(experiment: PhysicsExperiment, sub: MarkingSubmission): MarkingResult {
  const rubric = experiment.markingRubric;
  const bySection = (s: MarkingCriterion['section']) => rubric.filter((r) => r.section === s);

  const breakdown: MarkingResult['breakdown'] = [];
  const strengths: string[] = [];
  const weaknesses: string[] = [];

  // Planning
  const planning = bySection('Planning');
  const planningMax = planning.reduce((a, c) => a + c.maxMarks, 0);
  const aimScore = completeness(sub.aim, 5) * 1.5;
  const varScore = completeness(sub.variables, 5) * 1.5;
  const appScore = completeness(sub.apparatus, 4) * (planningMax ? 1 : 0);
  const methodScore = completeness(sub.method, 6) * 1;
  const safeScore = completeness(sub.safety, 3) * 1;
  const planningAwarded = Math.min(
    planningMax,
    aimScore + varScore + appScore + methodScore + safeScore
  );
  if (aimScore >= 1.2) strengths.push('Clear aim stated.');
  else weaknesses.push('Aim is too brief or missing.');
  if (varScore >= 1.2) strengths.push('Variables identified.');
  else weaknesses.push('Identify independent/dependent/controlled variables.');
  if (safeScore >= 0.8) strengths.push('Safety considered.');
  else weaknesses.push('Add safety precautions.');

  breakdown.push({
    section: 'Planning',
    awarded: parseFloat(planningAwarded.toFixed(1)),
    max: planningMax,
    feedback: 'Aim, variables, apparatus, method and safety.',
  });

  // Execution
  const exec = bySection('Execution');
  const execMax = exec.reduce((a, c) => a + c.maxMarks, 0);
  const rows = sub.measurementRows ?? [];
  const rowsOk = Math.min(1, rows.length / 3);
  const repeatsOk = Math.min(1, (sub.repeats ?? 0) / 3);
  const execAwarded = Math.min(execMax, rowsOk * (execMax * 0.6) + repeatsOk * (execMax * 0.4));
  if (rows.length >= 3) strengths.push('Recorded multiple trials.');
  else weaknesses.push('Take at least three repeat readings.');
  if ((sub.repeats ?? 0) >= 2) strengths.push('Good repetition for reliability.');
  else weaknesses.push('Repeat readings to improve reliability.');

  breakdown.push({
    section: 'Execution',
    awarded: parseFloat(execAwarded.toFixed(1)),
    max: execMax,
    feedback: 'Equipment use, measurements, repetition, recording.',
  });

  // Data handling
  const data = bySection('Data handling');
  const dataMax = data.reduce((a, c) => a + c.maxMarks, 0);
  const calcOk = completeness(sub.calculations, 4);
  const tableOk = rows.length >= 3 ? 1 : rows.length / 3;
  const graphOk = sub.graphDone ? 1 : 0;
  const dataAwarded = Math.min(
    dataMax,
    tableOk * (dataMax * 0.35) + calcOk * (dataMax * 0.4) + graphOk * (dataMax * 0.25)
  );
  if (calcOk >= 0.8) strengths.push('Calculations shown with working.');
  else weaknesses.push('Show formula, substitution and units in calculations.');
  if (graphOk) strengths.push('Graph plotted.');
  else weaknesses.push('Plot the required graph with labelled axes.');

  breakdown.push({
    section: 'Data handling',
    awarded: parseFloat(dataAwarded.toFixed(1)),
    max: dataMax,
    feedback: 'Tables, units, calculations, graphs.',
  });

  // Scientific reasoning
  const reason = bySection('Scientific reasoning');
  const reasonMax = reason.reduce((a, c) => a + c.maxMarks, 0);
  const concOk = completeness(sub.conclusion, 5);
  const evalOk = completeness(sub.evaluation, 4);
  const impOk = completeness(sub.improvements, 3);
  const reasonAwarded = Math.min(
    reasonMax,
    concOk * (reasonMax * 0.4) + evalOk * (reasonMax * 0.3) + impOk * (reasonMax * 0.3)
  );
  if (concOk >= 0.8) strengths.push('Conclusion matches the aim.');
  else weaknesses.push('Write a conclusion linked to the aim.');
  if (impOk >= 0.8) strengths.push('Suggested improvements.');
  else weaknesses.push('Suggest how to improve the experiment.');

  breakdown.push({
    section: 'Scientific reasoning',
    awarded: parseFloat(reasonAwarded.toFixed(1)),
    max: reasonMax,
    feedback: 'Analysis, conclusion, evaluation, improvements.',
  });

  const totalMarks = breakdown.reduce((a, b) => a + b.awarded, 0);
  const maxMarks = breakdown.reduce((a, b) => a + b.max, 0);
  const percentage = maxMarks > 0 ? Math.round((totalMarks / maxMarks) * 100) : 0;

  const skillsGained: PracticalSkillId[] = [];
  const skillsToImprove: PracticalSkillId[] = [];
  if (varScore >= 1.2) skillsGained.push('identifying-variables');
  else skillsToImprove.push('identifying-variables');
  if (rowsOk >= 0.8) skillsGained.push('recording');
  else skillsToImprove.push('recording');
  if (calcOk >= 0.8) skillsGained.push('calculations');
  else skillsToImprove.push('calculations');
  if (graphOk) skillsGained.push('graph-plotting');
  else skillsToImprove.push('graph-plotting');
  if (concOk >= 0.8) skillsGained.push('conclusions');
  else skillsToImprove.push('conclusions');
  if (safeScore >= 0.8) skillsGained.push('safety');
  else skillsToImprove.push('safety');

  // Recommend an experiment targeting the weakest skill
  let recommendedSlug: string | undefined;
  if (skillsToImprove.length) {
    const rec = getExperimentsBySkill(skillsToImprove[0]).find((e) => e.slug !== experiment.slug);
    recommendedSlug = rec?.slug;
  }

  return {
    totalMarks: parseFloat(totalMarks.toFixed(1)),
    maxMarks,
    percentage,
    breakdown,
    strengths,
    weaknesses,
    skillsGained,
    skillsToImprove,
    recommendedSlug,
  };
}

/* ----------------------- RECOMMENDATION ENGINE ----------------------- */

// Recommends the next experiment based on actual learner performance.
export function recommendExperiment(profile: LearnerPracticalProfile): PhysicsExperiment | undefined {
  const all = getPhysicsExperiments();
  const completed = new Set(
    profile.recentResults.map((r) => r.experimentId)
  );
  // Prefer weak topics
  for (const topic of profile.weakTopics) {
    const cand = all.find((e) => e.topic === topic && !completed.has(e.id));
    if (cand) return cand;
  }
  // Then weakest skill
  const weakestSkill = Object.entries(profile.skills).sort((a, b) => a[1] - b[1])[0]?.[0] as
    | PracticalSkillId
    | undefined;
  if (weakestSkill) {
    const cand = all.find((e) => e.practicalSkill === weakestSkill && !completed.has(e.id));
    if (cand) return cand;
  }
  // Otherwise first not-yet-completed experiment
  return all.find((e) => !completed.has(e.id));
}
