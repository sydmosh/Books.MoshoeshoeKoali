import { CisaDomainId } from './cisa';

export interface LearningPathTerm {
  term: string;
  definition: string;
}

export interface LearningPathLesson {
  id: string;
  title: string;
  durationMin: number;
  summary: string;
  keyPoints: string[];
  terminology?: LearningPathTerm[];
  examTips?: string[];
  references?: string[];
  /** Tables, diagrams and charts rendered to reinforce the lesson. */
  visuals?: LearningPathVisual[];
  /** Links a question from CISA_QUESTIONS as a module checkpoint. */
  checkpointQuestionId?: string;
}

export type LearningPathVisual =
  | {
      kind: 'table';
      title?: string;
      caption?: string;
      columns: string[];
      rows: string[][];
    }
  | {
      kind: 'flow';
      title?: string;
      caption?: string;
      orientation?: 'horizontal' | 'vertical';
      steps: { label: string; sub?: string }[];
    }
  | {
      kind: 'bars';
      title?: string;
      caption?: string;
      max?: number;
      unit?: string;
      items: { label: string; value: number; note?: string }[];
    }
  | {
      kind: 'rank';
      title?: string;
      caption?: string;
      ranked: { label: string; desc: string }[];
    };

export interface LearningPathModule {
  id: string;
  title: string;
  lessons: LearningPathLesson[];
}

export interface LearningPath {
  domainId: CisaDomainId;
  title: string;
  intro: string;
  objective: string;
  weight: string;
  modules: LearningPathModule[];
}

export const CISA_LEARNING_PATHS: Partial<Record<CisaDomainId, LearningPath>> = {
  'auditing-process': {
    domainId: 'auditing-process',
    title: 'Information Systems Auditing Process',
    weight: '18%',
    intro:
      'The IS audit process is the backbone of the entire CISA exam. This path walks you from governance-level foundations (charter, independence, ITAF) through risk-based planning, evidence and sampling, and finally fieldwork execution and reporting — the exact lifecycle ISACA tests in Domain 1.',
    objective:
      'By the end you should be able to plan a risk-based IS audit, select and apply appropriate evidence and sampling, execute fieldwork, and produce findings that drive remediation — and recognise these concepts in scenario-based exam questions.',
    modules: [
      {
        id: 'm1-foundations',
        title: 'Module 1 · Audit Foundations & the ITAF Framework',
        lessons: [
          {
            id: 'l1-charter',
            title: 'IS Audit Charter, Standards & Professional Ethics',
            durationMin: 12,
            summary:
              'Every IS audit function operates under a charter approved by the board (or equivalent governing body). The charter defines purpose, authority, scope and independence. Day-to-day work follows ISACA’s IT Audit and Assurance Framework (ITAF), the Code of Professional Ethics, and the standards for independence, objectivity, due professional care and professional scepticism.',
            keyPoints: [
              'The audit charter is the formal, board-approved document that grants the IS audit function its authority; without it the function lacks mandate.',
              'Independence is organisational — the IS audit function must report to the highest level of authority (typically the audit committee / board), not to the CIO or IT management it audits.',
              'Avoiding conflict of interest: the auditor must not have operated (or be responsible for) the controls or systems under review, and should not implement or manage corrective actions.',
              'Objectivity is the mindset of the individual auditor; independence is the structural safeguard. Both can be impaired and must be disclosed.',
              'Due professional care means exercising the care a reasonably prudent auditor would; it does NOT require perfection or absolute assurance.',
              'Professional scepticism = a questioning mind and critical assessment of evidence; never assume management representations are correct without corroboration.',
              'ITAF comprises Standards (mandatory), Guidelines (strongly recommended) and Tools & Techniques — the governing hierarchy for IS audit engagements.',
            ],
            terminology: [
              { term: 'Audit Charter', definition: 'Board-approved document defining the IS audit function’s purpose, authority, accountability and scope.' },
              { term: 'ITAF', definition: 'ISACA’s IT Audit and Assurance Framework — the set of standards, guidelines and tools for IS audit.' },
              { term: 'Professional Scepticism', definition: 'A questioning mind and critical evaluation of audit evidence rather than blind acceptance.' },
              { term: 'Due Professional Care', definition: 'Exercising the competence and diligence expected of a prudent IS auditor; reasonable, not absolute, assurance.' },
            ],
            examTips: [
              'If a question asks WHO the IS audit function should report to, the answer is almost always the audit committee / board, never IT management.',
              'Watch for “the auditor implemented the control they recommended” — that breaches independence; remediation must be management’s responsibility.',
              'Independence vs objectivity is a recurring distractor pair: independence = structural, objectivity = personal.',
            ],
            references: [
              'ISACA — IT Audit and Assurance Framework (ITAF)',
              'ISACA — Code of Professional Ethics',
              'CISA Review Manual, Domain 1: Audit Charter & Standards',
            ],
            checkpointQuestionId: 'd1-q4',
          },
          {
            id: 'l1-planning',
            title: 'Risk-Based Audit Planning',
            durationMin: 14,
            summary:
              'Audits are planned using a risk-based approach: build an audit universe, assess inherent risk and materiality, then prioritise the annual audit plan. The goal is to direct scarce audit resources to the areas of greatest risk to the enterprise.',
            keyPoints: [
              'Audit universe = the complete inventory of auditable entities, systems and processes; the basis for risk assessment and the annual plan.',
              'Inherent risk is the exposure before considering controls; the plan prioritises high inherent-risk, high-materiality areas.',
              'Materiality defines the threshold at which a misstatement or control failure would influence a stakeholder’s decision — it scopes the audit.',
              'Audit risk = the risk the auditor issues an inappropriate opinion. AR = Inherent Risk × Control Risk × Detection Risk (the audit risk model).',
              'Detection risk is the only component the auditor directly controls (by varying sample size / procedures); it is managed, never eliminated.',
              'The annual audit plan is approved by the board and revisited as risk, strategy or regulations change.',
              'Preliminary survey (risk assessment walkthrough) comes before the detailed work program so scope and effort are evidence-based.',
            ],
            terminology: [
              { term: 'Audit Universe', definition: 'The comprehensive list of all entities, systems and processes that could be audited.' },
              { term: 'Materiality', definition: 'The significance threshold above which a finding would affect a reasonable user’s decision.' },
              { term: 'Inherent Risk', definition: 'Susceptibility to a misstatement before any related controls are considered.' },
              { term: 'Detection Risk', definition: 'Risk that the auditor’s procedures fail to detect a material exception.' },
            ],
            examTips: [
              'The single most-tested idea in planning: scope is driven by relative risk and materiality, NOT by headcount, system count or staff availability.',
              'Remember the audit risk model — if control risk is high, detection risk must be lowered (bigger samples, more testing) to hold overall audit risk constant.',
            ],
            references: [
              'ISACA — ITAF: Risk-Based Audit Planning',
              'CISA Review Manual, Domain 1: Planning the Audit',
            ],
            checkpointQuestionId: 'd1-q1',
          },
        ],
      },
      {
        id: 'm2-methods',
        title: 'Module 2 · Audit Types, Methodologies & Phases',
        lessons: [
          {
            id: 'l2-types',
            title: 'Types of Audits and Assessments',
            durationMin: 13,
            summary:
              'CISA distinguishes assurance engagements (audits) from advisory/assessment activities. Knowing which type fits a scenario — and the difference between a vulnerability assessment and a penetration test — is heavily tested.',
            keyPoints: [
              'Financial audit: opinion on the fairness of financial statements / controls over financial reporting.',
              'Compliance audit: evaluates adherence to laws, regulations, policies and contracts.',
              'Operational audit: assesses economy, efficiency and effectiveness of operations and processes.',
              'Integrated audit: combines financial, compliance and operational objectives in one engagement.',
              'Forensic audit: investigates alleged fraud, corruption or misconduct; evidentiary rigour is paramount.',
              'Readiness / pre-implementation audit: assesses a system before go-live to confirm controls are built in.',
              'Follow-up audit: confirms prior findings were remediated — distinct from the original engagement.',
              'Assessment ≠ audit: vulnerability assessment identifies weaknesses (no exploitation); penetration test actively exploits to prove impact.',
              'Box models: white box = full knowledge, black box = zero knowledge, grey box = partial knowledge of the target.',
              'Control self-assessment (CSA): management evaluates its own controls; the auditor facilitates, not performs.',
            ],
            terminology: [
              { term: 'Penetration Test', definition: 'Authorised, active exploitation of vulnerabilities to demonstrate real-world impact.' },
              { term: 'Vulnerability Assessment', definition: 'Identification and ranking of weaknesses without active exploitation.' },
              { term: 'Control Self-Assessment (CSA)', definition: 'A facilitated process where management assesses the adequacy of its own controls.' },
              { term: 'Follow-up Audit', definition: 'Engagement to verify that previously reported findings have been remediated.' },
            ],
            examTips: [
              'For “which engagement should be performed?” match the objective: compliance→compliance audit, fraud→forensic, go-live readiness→readiness audit.',
              'Black-box = no internal knowledge; if the question says “as an external attacker with no credentials”, that’s black-box pen testing.',
            ],
            references: [
              'ISACA — Types of IT Audit and Assurance Engagements',
              'CISA Review Manual, Domain 1: Types of Audits and Assessments',
            ],
            checkpointQuestionId: 'd1-q2',
          },
          {
            id: 'l2-phases',
            title: 'The Audit Lifecycle: Plan → Fieldwork → Report → Follow-up',
            durationMin: 12,
            summary:
              'Every IS audit moves through four phases. The plan defines objectives, scope, criteria and the work program; fieldwork gathers and tests evidence; reporting communicates findings and a graded opinion; follow-up confirms action.',
            keyPoints: [
              'Planning: preliminary survey, risk assessment, audit objectives, scope, criteria, resources, and a detailed audit work program.',
              'Criteria are the standards against which condition is evaluated (policies, laws, frameworks such as COBIT).',
              'Fieldwork: perform procedures — inquiry, observation, inspection, reperformance, analytical review, and tests of controls.',
              'Reporting: draft findings, hold an exit conference, issue the report with management’s response and corrective action plan (CAP).',
              'The audit opinion is graded: unqualified, qualified, adverse, or disclaimer — mirroring financial audit opinions.',
              'Follow-up: the auditor verifies that agreed remediation was implemented and is effective; remediated findings can be closed.',
              'Quality assurance & improvement program (QAIP) reviews the audit function itself for conformance with standards.',
            ],
            terminology: [
              { term: 'Audit Work Program', definition: 'The step-by-step set of procedures the auditor performs to meet the audit objectives.' },
              { term: 'Criteria', definition: 'The benchmark (policy, law, framework) used to judge whether a condition is adequate.' },
              { term: 'Corrective Action Plan (CAP)', definition: 'Management’s committed actions, owners and dates to remediate a finding.' },
              { term: 'QAIP', definition: 'Quality Assurance and Improvement Program — internal/external review of the audit function.' },
            ],
            examTips: [
              'An “unqualified” opinion is the best (clean) result; “adverse” means controls are fundamentally deficient. Disclaimer = insufficient evidence.',
              'The exit conference happens BEFORE final report issuance to confirm facts and let management respond.',
            ],
            references: [
              'ISACA — ITAF: Engagement Workflow',
              'CISA Review Manual, Domain 1: Audit Execution & Reporting',
            ],
          },
        ],
      },
      {
        id: 'm3-evidence',
        title: 'Module 3 · Evidence, Sampling & Data Analytics',
        lessons: [
          {
            id: 'l3-evidence',
            title: 'Audit Evidence: Reliability & Sufficiency',
            durationMin: 11,
            summary:
              'Evidence must be sufficient (enough) and appropriate (relevant and reliable). Reliability is ranked: auditor-directly-obtained evidence from independent sources outranks management assertion and inquiry.',
            keyPoints: [
              'Sufficiency = quantity of evidence; appropriateness = quality (relevance + reliability).',
              'Reliability hierarchy: externally generated independent evidence > internally generated under strong controls > internally generated weak controls > inquiry/management assertion.',
              'Evidence the auditor directly observes or computes is more reliable than evidence provided by the client.',
              'Original documents beat photocopies/faxes; electronic evidence needs integrity controls (hash, chain of custody).',
              'Corroborate management inquiry with independent evidence — inquiry alone is weak and never sufficient on its own.',
              'Audit documentation (working papers) must be complete, retrievable and retained per the retention policy to support conclusions.',
            ],
            terminology: [
              { term: 'Sufficiency', definition: 'The measure of the quantity of audit evidence gathered.' },
              { term: 'Appropriateness', definition: 'The measure of the quality (relevance and reliability) of audit evidence.' },
              { term: 'Working Papers', definition: 'The records (docs, analysis, conclusions) that support the auditor’s findings and opinion.' },
            ],
            examTips: [
              'When asked “most reliable evidence”, pick the one the auditor obtained independently or directly observed — not what management asserted.',
              'Inquiry/interviews are the LEAST reliable form of evidence; they are a starting point, not a conclusion.',
            ],
            references: [
              'ISACA — ITAF: Audit Evidence',
              'CISA Review Manual, Domain 1: Gathering and Managing Evidence',
            ],
          },
          {
            id: 'l3-sampling',
            title: 'Sampling: Statistical vs Non-Statistical',
            durationMin: 13,
            summary:
              'Sampling lets the auditor draw a conclusion about a whole population from a subset. Statistical sampling quantifies sampling risk; non-statistical (judgmental) relies on the auditor’s expertise but cannot measure that risk.',
            keyPoints: [
              'Sampling risk = the chance a sample is not representative of the population; non-sampling risk = human error (wrong procedure, misjudging result).',
              'Statistical sampling lets you quantify sampling risk and project results to the population with a confidence level.',
              'Attribute sampling is used to test controls (error rate / compliance); variables (and monetary-unit) sampling tests monetary balances substantively.',
              'Non-statistical sampling is acceptable when statistical is impractical, but the auditor cannot mathematically state the risk of error.',
              'Sample size rises with higher assurance needs, lower tolerable error, and higher expected error; it falls with larger populations (diminishing returns).',
              'Exceptions found must be projected to the population and evaluated against the tolerable error rate to form a conclusion.',
            ],
            terminology: [
              { term: 'Attribute Sampling', definition: 'Statistical sampling to estimate the rate of deviations from a control (yes/no).' },
              { term: 'Variables Sampling', definition: 'Statistical sampling to estimate a monetary or quantitative amount (e.g., balance).' },
              { term: 'Tolerable Error', definition: 'The maximum error the auditor will accept without altering the conclusion.' },
              { term: 'Sampling Risk', definition: 'Risk that the sample misrepresents the population; quantifiable only with statistical sampling.' },
            ],
            examTips: [
              'Zero exceptions in a statistical sample does NOT prove the population is perfect — sampling risk means some exceptions may remain.',
              'Contrast question: “which sampling lets you measure risk numerically?” → statistical; “based on auditor judgement, no risk measure” → non-statistical.',
            ],
            references: [
              'ISACA — ITAF: Sampling in Audits',
              'CISA Review Manual, Domain 1: Sampling',
            ],
            checkpointQuestionId: 'd1-q2',
          },
          {
            id: 'l3-caats',
            title: 'CAATs, Continuous Auditing & Data Analytics',
            durationMin: 12,
            summary:
              'Computer-Assisted Audit Techniques automate evidence gathering at scale. CAATs, embedded audit modules and continuous auditing turn manual spot-checks into complete-population, real-time assurance.',
            keyPoints: [
              'CAATs include audit software, test data, parallel simulation and embedded audit modules (e.g., audit hooks, SCARF).',
              'Test data technique: run fabricated transactions through the client’s system to verify controls process them correctly.',
              'Parallel simulation: the auditor re-processes production data with their own program and compares outputs.',
              'Continuous auditing / continuous monitoring: automated, near-real-time control testing versus management’s ongoing monitoring.',
              'Data analytics: profile populations, spot anomalies, and test 100% of transactions instead of a sample.',
              'Benefit: shifts from detective (periodic) to preventive/predictive assurance and reduces reliance on sampling.',
              'CAATs require clean, complete, reconciled data — data quality is a precondition, not an afterthought.',
            ],
            terminology: [
              { term: 'CAATs', definition: 'Computer-Assisted Audit Techniques — software/techniques to analyse data and test controls.' },
              { term: 'Continuous Auditing', definition: 'Automated, ongoing audit tests that provide real-time or near-real-time assurance.' },
              { term: 'Test Data', definition: 'Dummy transactions processed by the client system to verify control behaviour.' },
              { term: 'Parallel Simulation', definition: 'Auditor re-runs production data through an independent program to compare results.' },
            ],
            examTips: [
              'If a question wants “test 100% of transactions / real-time”, the answer is CAATs, continuous auditing or data analytics — not sampling.',
              'Continuous auditing is performed by the auditor; continuous monitoring is performed by management — know the owner.',
            ],
            references: [
              'ISACA — ITAF: Data Analytics and CAATs',
              'CISA Review Manual, Domain 1: Data Analytics',
            ],
          },
        ],
      },
      {
        id: 'm4-execution',
        title: 'Module 4 · Execution, Reporting & Follow-up',
        lessons: [
          {
            id: 'l4-procedures',
            title: 'Audit Procedures & Tests of Controls',
            durationMin: 12,
            summary:
              'Fieldwork converts the work program into evidence. The auditor chooses procedures (inquiry, observation, inspection, reperformance, analytical review) and decides whether to test controls or perform substantive testing.',
            keyPoints: [
              'Tests of controls determine whether a control operates as designed (effective) — performed when reliance on the control is planned.',
              'Substantive testing detects material misstatements directly in balances/transactions (detail + analytical).',
              'Walkthrough: trace a transaction end-to-end to understand and verify the control design.',
              'Observation is strong for point-in-time behaviour but not for periods; reperformance independently recreates a control.',
              'Analytical review examines plausible relationships (ratios, trends) to flag unexpected variance needing investigation.',
              'Risk of reliance on ineffective controls: if a test of controls fails, the auditor increases substantive testing.',
            ],
            terminology: [
              { term: 'Test of Controls', definition: 'Procedure to obtain evidence that a control operates effectively.' },
              { term: 'Substantive Test', definition: 'Procedure detecting material misstatement in a class of transactions or balance.' },
              { term: 'Walkthrough', definition: 'Tracing a transaction from origin to report to verify control design and operation.' },
            ],
            examTips: [
              '“Decide to rely on the control” → you MUST perform tests of controls first; if they fail, pivot to more substantive testing.',
              'Observation proves what happened at that moment only; don’t over-generalise it to a whole period.',
            ],
            references: [
              'ISACA — ITAF: Performing the Engagement',
              'CISA Review Manual, Domain 1: Audit Execution',
            ],
          },
          {
            id: 'l4-reporting',
            title: 'Findings, Reporting & Follow-up',
            durationMin: 12,
            summary:
              'A finding follows a structure (criteria–condition–cause–effect–recommendation). The report communicates the opinion and management’s corrective action plan; follow-up closes the loop by verifying remediation.',
            keyPoints: [
              'A complete finding = Condition (what is), Criteria (what should be), Cause (why), Effect/impact (risk), Recommendation (fix).',
              'Findings are rated (e.g., high/medium/low risk) so management prioritises remediation.',
              'The audit report includes scope, objectives, opinion, findings, management response and the corrective action plan with owners/dates.',
              'An exit conference is held before issuance to confirm accuracy and obtain management’s response.',
              'Follow-up determines whether corrective actions were implemented and are effective; only then is a finding closed.',
              'The auditor’s role ends at recommendation and verification — management remains responsible for implementing fixes.',
            ],
            terminology: [
              { term: 'Finding (5C)', definition: 'Criteria, Condition, Cause, Consequence (effect), and Corrective action.' },
              { term: 'Exit Conference', definition: 'Meeting with management before report issuance to confirm findings and responses.' },
              { term: 'Follow-up', definition: 'Review to confirm agreed corrective actions were implemented and are effective.' },
            ],
            examTips: [
              '“Which element explains WHY the control failed?” → Cause. “What is the impact?” → Effect/risk. Match the 5C parts precisely.',
              'Closing a finding requires verified remediation — a management promise alone is not enough for the auditor to close it.',
            ],
            references: [
              'ISACA — ITAF: Reporting and Follow-up',
              'CISA Review Manual, Domain 1: Reporting and Communication',
            ],
            checkpointQuestionId: 'd1-q3',
          },
        ],
      },
    ],
  },
};

export function getLearningPath(domainId: CisaDomainId): LearningPath | undefined {
  return CISA_LEARNING_PATHS[domainId];
}

export function getLearningPathLessonCount(path: LearningPath): number {
  return path.modules.reduce((sum, m) => sum + m.lessons.length, 0);
}

export function getLearningPathDuration(path: LearningPath): number {
  return path.modules.reduce(
    (sum, m) => sum + m.lessons.reduce((s, l) => s + l.durationMin, 0),
    0
  );
}

/**
 * Rich tables, diagrams and charts per lesson. Kept separate from the lesson
 * prose so the path content stays readable while visuals stay data-driven.
 */
export const CISA_LEARNING_PATH_VISUALS: Record<string, LearningPathVisual[]> = {
  'l1-charter': [
    {
      kind: 'table',
      title: 'The ITAF Hierarchy',
      caption: 'Standards are mandatory; guidelines are strongly recommended; tools are illustrative.',
      columns: ['Tier', 'Nature', 'Examples'],
      rows: [
        ['Standards', 'Mandatory — must be followed', 'Independence, Due Care, Risk Management, Materiality'],
        ['Guidelines', 'Strongly recommended', 'Risk-based planning, Sampling, Reporting formats'],
        ['Tools & Techniques', 'Illustrative / optional', 'Work program templates, CAATs checklists, Maturity models'],
      ],
    },
    {
      kind: 'rank',
      title: 'Where the IS Audit Function Sits in the Organisation',
      caption: 'Higher on the ladder = greater independence. The function must sit ABOVE the IT it audits.',
      ranked: [
        { label: 'Board / Audit Committee', desc: 'Owns the charter; ultimate governance authority' },
        { label: 'Chief Audit Executive', desc: 'Heads the function; reports functionally to the board' },
        { label: 'IS Audit Function', desc: 'Performs assurance — must NOT report to the CIO' },
        { label: 'CIO / IT Management', desc: 'Audited entity — a conflict if the function reports here' },
      ],
    },
    {
      kind: 'table',
      title: 'Independence vs Objectivity',
      caption: 'One is structural, the other is a personal mindset — both can be impaired and must be disclosed.',
      columns: ['Aspect', 'Independence', 'Objectivity'],
      rows: [
        ['What it is', 'Freedom from conflict of interest (structural)', 'An impartial, unbiased mental state (personal)'],
        ['Set by', 'The organisation / charter / reporting lines', 'The individual auditor'],
        ['Impaired by', 'Auditing own work; reporting to IT management', 'Familiarity, advocacy, self-interest'],
        ['Safeguard', 'Board-approved charter; report to audit committee', 'Rotation, professional scepticism, disclosure'],
      ],
    },
    {
      kind: 'flow',
      title: 'IS Audit Function Reporting Lines',
      caption: 'Independence is protected by reporting to the highest governance body, NOT to the function it audits.',
      orientation: 'vertical',
      steps: [
        { label: 'Board / Audit Committee', sub: 'Owns the charter; provides authority and independence' },
        { label: 'Chief Audit Executive (CAE)', sub: 'Heads the IS audit function; reports functionally to the board' },
        { label: 'IS Audit Function', sub: 'Performs assurance over IT — must NOT report to the CIO' },
      ],
    },
  ],
  'l1-planning': [
    {
      kind: 'flow',
      title: 'Risk-Based Audit Planning Pipeline',
      caption: 'Effort follows risk: the highest inherent-risk, highest-materiality areas rise to the top of the plan.',
      orientation: 'horizontal',
      steps: [
        { label: 'Audit Universe', sub: 'Inventory of auditable entities' },
        { label: 'Risk Assessment', sub: 'Rate inherent risk' },
        { label: 'Materiality', sub: 'Set significance threshold' },
        { label: 'Annual Audit Plan', sub: 'Board-approved priorities' },
        { label: 'Work Program', sub: 'Detailed procedures' },
      ],
    },
    {
      kind: 'table',
      title: 'The Audit Risk Model',
      caption: 'Overall audit risk is held constant; as control risk rises, detection risk must fall (more testing).',
      columns: ['Component', 'Definition', 'Auditor control?'],
      rows: [
        ['Audit Risk (AR)', 'Risk of an inappropriate audit opinion', 'Managed overall'],
        ['Inherent Risk (IR)', 'Exposure before considering controls', 'Not controllable'],
        ['Control Risk (CR)', 'Risk a control fails to prevent/detect', 'Assessed, not set'],
        ['Detection Risk (DR)', 'Risk procedures miss a material error', 'Directly controlled'],
      ],
    },
  ],
  'l2-types': [
    {
      kind: 'table',
      title: 'Audit Types & Their Objectives',
      caption: 'Match the engagement to the objective the question describes.',
      columns: ['Audit type', 'Primary objective', 'Example scenario'],
      rows: [
        ['Financial', 'Opinion on fair presentation / financial controls', 'Review of ERP financial modules'],
        ['Compliance', 'Adherence to laws, policy, contract', 'SOX / data-protection compliance review'],
        ['Operational', 'Economy, efficiency, effectiveness', 'Assess datacentre capacity utilisation'],
        ['Integrated', 'Combines financial + compliance + operational', 'End-to-end review of a payment system'],
        ['Forensic', 'Investigate alleged fraud / misconduct', 'Suspected procurement kickback scheme'],
        ['Readiness', 'Pre-go-live control verification', 'New core banking system before launch'],
        ['Follow-up', 'Confirm prior findings remediated', 'Re-test of a previously weak access control'],
      ],
    },
    {
      kind: 'table',
      title: 'Assessment Techniques Compared',
      caption: 'An assessment is advisory; a penetration test is an authorised attack that proves impact.',
      columns: ['Technique', 'Knowledge level', 'Activity', 'Output'],
      rows: [
        ['Vulnerability assessment', 'Full or partial', 'Identify & rank weaknesses', 'List of exposures'],
        ['Penetration test', 'Variable (box model)', 'Actively exploit to prove impact', 'Confirmed breach path'],
        ['Control self-assessment', 'Management owns', 'Facilitated self-evaluation', 'Management’s control rating'],
        ['White-box test', 'Full (designs, creds)', 'Internal perspective attack', 'Deep, authenticated findings'],
        ['Black-box test', 'Zero knowledge', 'External attacker perspective', 'Real-world exposure'],
        ['Grey-box test', 'Partial', 'Privileged-insider perspective', 'Blended findings'],
      ],
    },
  ],
  'l2-phases': [
    {
      kind: 'flow',
      title: 'The Audit Lifecycle',
      caption: 'Each phase feeds the next; reporting and follow-up close the assurance loop.',
      orientation: 'horizontal',
      steps: [
        { label: 'Plan', sub: 'Survey, objectives, scope, work program' },
        { label: 'Fieldwork', sub: 'Evidence, sampling, CAATs, tests' },
        { label: 'Report', sub: 'Findings, opinion, CAP' },
        { label: 'Follow-up', sub: 'Verify remediation' },
      ],
    },
    {
      kind: 'table',
      title: 'Graded Audit Opinions', caption: 'Opinions mirror financial audit grading.',
      columns: ['Opinion', 'Meaning', 'Trigger'],
      rows: [
        ['Unqualified', 'Clean — controls adequate', 'No significant deficiencies'],
        ['Qualified', 'Mostly adequate, isolated issue', 'Specific, material limitation'],
        ['Adverse', 'Controls fundamentally deficient', 'Pervasive, material failure'],
        ['Disclaimer', 'Unable to form an opinion', 'Insufficient / unavailable evidence'],
      ],
    },
  ],
  'l3-evidence': [
    {
      kind: 'rank',
      title: 'Evidence Reliability Ladder',
      caption: 'Most reliable at the top. Inquiry / management assertion alone is the weakest form.',
      ranked: [
        { label: 'Externally generated, independent', desc: 'e.g., bank confirmation, third-party logs' },
        { label: 'Internally generated, strong controls', desc: 'System-produced under enforced controls' },
        { label: 'Internally generated, weak controls', desc: 'Manual spreadsheets, unvalidated inputs' },
        { label: 'Inquiry / management assertion', desc: 'Interviews, unsupported statements' },
      ],
    },
    {
      kind: 'table',
      title: 'Sufficiency vs Appropriateness',
      caption: 'You need both — enough evidence (sufficiency) that is also relevant and reliable (appropriateness).',
      columns: ['Attribute', 'Sufficiency', 'Appropriateness'],
      rows: [
        ['Measures', 'Quantity of evidence', 'Quality (relevance + reliability)'],
        ['Risk if low', 'Conclusion not supported', 'Wrong / unreliable conclusion'],
        ['Improved by', 'Larger / better sample', 'Independent, original, auditor-observed'],
      ],
    },
  ],
  'l3-sampling': [
    {
      kind: 'table',
      title: 'Statistical vs Non-Statistical Sampling',
      caption: 'Only statistical sampling lets you quantify sampling risk numerically.',
      columns: ['Factor', 'Statistical', 'Non-statistical'],
      rows: [
        ['Risk measurement', 'Quantifies sampling risk', 'No numeric risk measure'],
        ['Selection', 'Random / systematic', 'Judgemental'],
        ['Projection', 'Can project to population', 'Limited projection'],
        ['When used', 'When precision matters', 'When statistical impractical'],
      ],
    },
    {
      kind: 'table',
      title: 'Attribute vs Variables Sampling',
      caption: 'Use attribute sampling for tests of controls; variables sampling for substantive balances.',
      columns: ['Feature', 'Attribute', 'Variables'],
      rows: [
        ['Measures', 'Deviation / error rate', 'Monetary or quantity amount'],
        ['Used for', 'Tests of controls', 'Substantive testing'],
        ['Example', '% of unapproved changes', 'Value of unauthorised payments'],
      ],
    },
    {
      kind: 'bars',
      title: 'Relative Effect on Sample Size',
      caption: 'Illustrative scale (0–100) of how each driver pushes sample size up or down.',
      max: 100,
      unit: '',
      items: [
        { label: 'Higher assurance needed', value: 90, note: 'Increases size' },
        { label: 'Lower tolerable error', value: 85, note: 'Increases size' },
        { label: 'Higher expected error', value: 80, note: 'Increases size' },
        { label: 'Larger population', value: 45, note: 'Modest increase' },
      ],
    },
  ],
  'l3-caats': [
    {
      kind: 'table',
      title: 'Continuous Auditing vs Continuous Monitoring',
      caption: 'Same technique, different owner — the auditor assures; management operates.',
      columns: ['Dimension', 'Continuous Auditing', 'Continuous Monitoring'],
      rows: [
        ['Owner', 'IS auditor', 'Management / IT operations'],
        ['Purpose', 'Provide ongoing assurance', 'Detect and respond to issues'],
        ['Output', 'Audit alerts & reports', 'Operational alerts & dashboards'],
        ['Timing', 'Near real-time', 'Real-time'],
      ],
    },
    {
      kind: 'table',
      title: 'Common CAATs',
      caption: 'Techniques that let the auditor test populations instead of samples.',
      columns: ['Technique', 'What it does', 'Best for'],
      rows: [
        ['Audit software', 'Queries, joins, summarises data', 'Anomaly & trend analysis'],
        ['Test data', 'Runs dummy transactions through the system', 'Verifying control logic'],
        ['Parallel simulation', 'Re-processes data with auditor program', 'Confirming reported results'],
        ['Embedded modules', 'Audit hooks / SCARF inside the app', 'Continuous control capture'],
      ],
    },
  ],
  'l4-procedures': [
    {
      kind: 'table',
      title: 'Audit Procedures & Relative Strength',
      caption: 'Stronger procedures (reperformance, observation) yield more reliable evidence.',
      columns: ['Procedure', 'What it does', 'Strength'],
      rows: [
        ['Inquiry', 'Asks management / staff', 'Weakest — a starting point'],
        ['Observation', 'Watches a process occur', 'Strong, but point-in-time'],
        ['Inspection', 'Examines records / assets', 'Moderate to strong'],
        ['Reperformance', 'Independently re-runs a control', 'Strong'],
        ['Analytical review', 'Examines trends / ratios', 'Strong for flagging variance'],
      ],
    },
    {
      kind: 'table',
      title: 'Tests of Controls vs Substantive Testing',
      caption: 'Decide whether to rely on a control first — if it fails, pivot to more substantive work.',
      columns: ['Feature', 'Test of Controls', 'Substantive Test'],
      rows: [
        ['Answers', 'Does the control operate?', 'Are balances/transactions correct?'],
        ['Performed when', 'Reliance on control is planned', 'Always (detail + analytical)'],
        ['Fails →', 'Increase substantive testing', 'Report the misstatement'],
      ],
    },
  ],
  'l4-reporting': [
    {
      kind: 'flow',
      title: 'The 5C Finding Structure',
      caption: 'A complete finding flows from standard, to gap, to cause, to impact, to fix.',
      orientation: 'horizontal',
      steps: [
        { label: 'Criteria', sub: 'What should be' },
        { label: 'Condition', sub: 'What is' },
        { label: 'Cause', sub: 'Why it happened' },
        { label: 'Effect', sub: 'Risk / impact' },
        { label: 'Recommendation', sub: 'How to fix' },
      ],
    },
    {
      kind: 'table',
      title: '5C Element Definitions',
      caption: 'Exam questions often ask which “C” matches a given description.',
      columns: ['Element', 'Answers the question'],
      rows: [
        ['Criteria', 'Against what standard is this judged?'],
        ['Condition', 'What is the current state / gap?'],
        ['Cause', 'Why did the control fail or not exist?'],
        ['Consequence (Effect)', 'What is the business / risk impact?'],
        ['Corrective action', 'What should management do?'],
      ],
    },
  ],
};
