export type CisaDomainId =
  | 'auditing-process'
  | 'governance-management'
  | 'acquisition-development'
  | 'operations-resilience'
  | 'protection-assets';

export interface CisaDomain {
  id: CisaDomainId;
  number: number;
  title: string;
  weight: string;
  summary: string;
  keyTopics: string[];
}

export interface CisaQuestion {
  id: string;
  domainId: CisaDomainId;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const CISA_DOMAINS: CisaDomain[] = [
  {
    id: 'auditing-process',
    number: 1,
    title: 'Information Systems Auditing Process',
    weight: '18%',
    summary:
      'Planning, executing and reporting IS audits using risk-based methods aligned to ISACA standards and the code of professional ethics.',
    keyTopics: [
      'Risk-based audit planning',
      'Audit evidence & sampling',
      'ISACA IT Audit Framework (ITAF)',
      'Audit reporting & follow-up',
      'Data analytics in auditing',
    ],
  },
  {
    id: 'governance-management',
    number: 2,
    title: 'Governance and Management of IT',
    weight: '18%',
    summary:
      'Enterprise governance of IT, IT strategy alignment, structures, policies, and the role of the board and management in value delivery.',
    keyTopics: [
      'COBIT & enterprise governance',
      'IT strategy & balanced scorecard',
      'Policies, standards & procedures',
      'Maturity models',
      'Organisational structure & roles',
    ],
  },
  {
    id: 'acquisition-development',
    number: 3,
    title: 'Information Systems Acquisition, Development, and Implementation',
    weight: '12%',
    summary:
      'Benefit realisation, project governance, and controls over the SDLC, including agile, DevOps and third-party acquisition.',
    keyTopics: [
      'SDLC & phase controls',
      'Agile & DevOps practices',
      'Business case & feasibility',
      'Testing & quality assurance',
      'Configuration & change management',
    ],
  },
  {
    id: 'operations-resilience',
    number: 4,
    title: 'Information Systems Operations and Business Resilience',
    weight: '26%',
    summary:
      'Service management, end-user computing, database controls, and the capabilities needed to keep the business running during disruption.',
    keyTopics: [
      'IT service & operations management',
      'Problem & incident management',
      'Database & end-user computing',
      'IT continuity & disaster recovery',
      'Capacity & performance monitoring',
    ],
  },
  {
    id: 'protection-assets',
    number: 5,
    title: 'Protection of Information Assets',
    weight: '26%',
    summary:
      'Information security frameworks, logical and environmental access controls, cryptography, and network/endpoint protection.',
    keyTopics: [
      'Security governance & frameworks',
      'Logical access & IAM',
      'Cryptography & key management',
      'Network & endpoint security',
      'Physical & environmental controls',
    ],
  },
];

export const CISA_QUESTIONS: CisaQuestion[] = [
  // Domain 1 - Auditing Process
  {
    id: 'd1-q1',
    domainId: 'auditing-process',
    question:
      'Which of the following is the MOST important criterion when determining the scope of a risk-based IS audit?',
    options: [
      'The number of control objectives documented by management',
      'The relative risk and materiality of the audited processes',
      'The availability of audit staff during the audit period',
      'The total number of information systems in the enterprise',
    ],
    correctIndex: 1,
    explanation:
      'A risk-based approach prioritises audit effort toward areas of highest inherent risk and materiality to the organisation, ensuring the limited audit resources address the greatest exposures.',
  },
  {
    id: 'd1-q2',
    domainId: 'auditing-process',
    question:
      'An IS auditor uses statistical sampling and selects a sample where no exceptions are found. Which conclusion is valid?',
    options: [
      'The control is guaranteed to be effective for the entire population',
      'There is some residual risk that exceptions exist in the untested population',
      'The audit can be concluded without further testing',
      'The sample size was too small to be useful',
    ],
    correctIndex: 1,
    explanation:
      'Even with zero exceptions, statistical sampling provides a confidence level, not certainty. A possibility of exceptions remaining in the population (sampling risk) always exists.',
  },
  {
    id: 'd1-q3',
    domainId: 'auditing-process',
    question:
      'The primary purpose of an ISACA audit report follow-up is to:',
    options: [
      'Re-perform the entire audit to confirm original findings',
      'Verify that management has implemented agreed remediation actions',
      'Transfer ownership of controls to the audit function',
      'Reduce the next audit fee charged to the client',
    ],
    correctIndex: 1,
    explanation:
      'Follow-up determines whether corrective actions agreed by management have been effectively implemented, closing the loop on previously reported findings.',
  },
  {
    id: 'd1-q4',
    domainId: 'auditing-process',
    question:
      'Which ISACA document provides the foundational framework and standards for performing and reporting on IS audits?',
    options: [
      'COBIT 2019',
      'The Risk IT Framework',
      'The IS Audit and Assurance Standard (ITAF)',
      'The GDPR',
    ],
    correctIndex: 2,
    explanation:
      'The IS Audit and Assurance Framework (ITAF) sets out the standards, guidelines and tools for IS audit and assurance engagements.',
  },
  // Domain 2 - Governance & Management
  {
    id: 'd2-q1',
    domainId: 'governance-management',
    question:
      'Which framework is MOST widely used by enterprises to implement and assess enterprise governance of information and technology?',
    options: ['ITIL', 'COBIT', 'Six Sigma', 'PMBOK'],
    correctIndex: 1,
    explanation:
      'COBIT (Control Objectives for Information and Related Technologies) is ISACA’s framework for enterprise governance and management of IT, directly mapped to the CISA exam.',
  },
  {
    id: 'd2-q2',
    domainId: 'governance-management',
    question:
      'The PRIMARY responsibility for establishing and maintaining effective IT governance lies with:',
    options: [
      'The IT department',
      'The chief information security officer',
      'The board of directors and executive management',
      'The external auditor',
    ],
    correctIndex: 2,
    explanation:
      'Ultimate accountability for IT governance rests with the board of directors and executive management, who set direction and ensure alignment with business objectives.',
  },
  {
    id: 'd2-q3',
    domainId: 'governance-management',
    question:
      'A balanced scorecard is used in IT governance primarily to:',
    options: [
      'Replace the need for risk assessments',
      'Translate strategy into measurable performance perspectives',
      'Document network topology',
      'Track individual employee disciplinary actions',
    ],
    correctIndex: 1,
    explanation:
      'The balanced scorecard translates strategic objectives into four perspectives (financial, customer, internal process, learning/growth) with measurable indicators.',
  },
  {
    id: 'd2-q4',
    domainId: 'governance-management',
    question:
      'Which maturity model level indicates that processes are measured, controlled and predictable?',
    options: ['Level 1 - Initial', 'Level 2 - Managed', 'Level 3 - Defined', 'Level 4 - Quantitatively Managed'],
    correctIndex: 3,
    explanation:
      'At CMMI/COBIT maturity Level 4 (Quantitatively Managed), processes are measured and controlled using statistical and quantitative techniques, making performance predictable.',
  },
  // Domain 3 - Acquisition, Development, Implementation
  {
    id: 'd3-q1',
    domainId: 'acquisition-development',
    question:
      'In a waterfall SDLC, the phase in which user requirements are formally agreed and baselined is:',
    options: ['Design', 'Implementation', 'Requirements definition', 'Operations & maintenance'],
    correctIndex: 2,
    explanation:
      'The requirements definition phase captures and baselines what the system must do; later phases are measured against this baseline for change control.',
  },
  {
    id: 'd3-q2',
    domainId: 'acquisition-development',
    question:
      'Which activity is MOST critical to ensure a newly developed system meets business needs before go-live?',
    options: [
      'Code obfuscation',
      'User acceptance testing (UAT)',
      'Increasing server clock speed',
      'Disabling change management',
    ],
    correctIndex: 1,
    explanation:
      'UAT confirms that the system behaves as the business expects in real scenarios and is a key control before production rollout.',
  },
  {
    id: 'd3-q3',
    domainId: 'acquisition-development',
    question:
      'A key benefit of agile development compared with traditional waterfall is:',
    options: [
      'Elimination of all documentation',
      'Frequent delivery of working software with early stakeholder feedback',
      'No need for testing',
      'Fixed scope that cannot change',
    ],
    correctIndex: 1,
    explanation:
      'Agile delivers incremental working software in short iterations, enabling continuous feedback and adapting scope as needs evolve.',
  },
  {
    id: 'd3-q4',
    domainId: 'acquisition-development',
    question:
      'Configuration management is implemented primarily to:',
    options: [
      'Restrict developers from writing code',
      'Identify, control and account for software and hardware configurations',
      'Encrypt all source code at rest',
      'Replace the project manager',
    ],
    correctIndex: 1,
    explanation:
      'Configuration management identifies, controls and tracks versions of hardware, software and documentation to maintain integrity and traceability.',
  },
  // Domain 4 - Operations & Resilience
  {
    id: 'd4-q1',
    domainId: 'operations-resilience',
    question:
      'The objective of a Disaster Recovery Plan (DRP) is to:',
    options: [
      'Eliminate the need for backups',
      'Restore IT operations to a predefined level within a stated timeframe after a disruption',
      'Replace the business continuity plan entirely',
      'Permanently shut down primary systems',
    ],
    correctIndex: 1,
    explanation:
      'A DRP focuses on restoring IT systems and infrastructure to agreed recovery time (RTO) and recovery point (RPO) objectives after an incident.',
  },
  {
    id: 'd4-q2',
    domainId: 'operations-resilience',
    question:
      'Recovery Point Objective (RPO) defines:',
    options: [
      'The maximum acceptable time to resume operations',
      'The maximum tolerable period of data loss measured in time',
      'The total budget for recovery',
      'The number of backup tapes allowed',
    ],
    correctIndex: 1,
    explanation:
      'RPO is the maximum acceptable amount of data loss expressed as a time window; it drives backup frequency and replication strategy.',
  },
  {
    id: 'd4-q3',
    domainId: 'operations-resilience',
    question:
      'Which process is responsible for restoring normal service operation as quickly as possible after an incident?',
    options: ['Change management', 'Incident management', 'Capacity management', 'Problem management'],
    correctIndex: 1,
    explanation:
      'Incident management restores normal service operation as quickly as possible; problem management addresses root causes to prevent recurrence.',
  },
  {
    id: 'd4-q4',
    domainId: 'operations-resilience',
    question:
      'Database reconciliation controls are used mainly to:',
    options: [
      'Slow down query performance',
      'Detect and prevent inconsistencies between related data sets',
      'Delete historical records automatically',
      'Replace the need for access controls',
    ],
    correctIndex: 1,
    explanation:
      'Reconciliation verifies that related records (e.g., totals vs. details) agree, detecting errors or unauthorised changes in databases.',
  },
  // Domain 5 - Protection of Assets
  {
    id: 'd5-q1',
    domainId: 'protection-assets',
    question:
      'The PRIMARY goal of an information security governance program is to:',
    options: [
      'Purchase the most expensive firewall',
      'Support the business by managing risk to an acceptable level',
      'Eliminate all cyber threats',
      'Restrict employee internet access',
    ],
    correctIndex: 1,
    explanation:
      'Security governance aligns security activities with business objectives and manages information risk to an acceptable, cost-effective level.',
  },
  {
    id: 'd5-q2',
    domainId: 'protection-assets',
    question:
      'Which control BEST prevents unauthorised logical access by verifying who a user claims to be?',
    options: ['Encryption', 'Authentication', 'Hashing', 'Compression'],
    correctIndex: 1,
    explanation:
      'Authentication validates the identity of a user, device or process (something you know, have, or are) before granting access.',
  },
  {
    id: 'd5-q3',
    domainId: 'protection-assets',
    question:
      'Asymmetric cryptography is characterised by:',
    options: [
      'A single shared secret key for encryption and decryption',
      'A public/private key pair where one encrypts and the other decrypts',
      'Keys that never leave the hardware',
      'The absence of any mathematical relationship between keys',
    ],
    correctIndex: 1,
    explanation:
      'Asymmetric (public-key) cryptography uses a mathematically related key pair: data encrypted with the public key can only be decrypted with the private key, and vice versa for signing.',
  },
  {
    id: 'd5-q4',
    domainId: 'protection-assets',
    question:
      'Network segmentation is implemented primarily to:',
    options: [
      'Increase broadcast domain size',
      'Limit the spread of an attack and isolate sensitive systems',
      'Replace firewalls',
      'Reduce the need for patching',
    ],
    correctIndex: 1,
    explanation:
      'Segmentation divides networks into zones so a compromise in one segment cannot easily traverse to critical or sensitive systems, containing blast radius.',
  },
];

export function getQuestionsByDomain(domainId: CisaDomainId): CisaQuestion[] {
  return CISA_QUESTIONS.filter(q => q.domainId === domainId);
}

export function getDomainById(id: CisaDomainId): CisaDomain | undefined {
  return CISA_DOMAINS.find(d => d.id === id);
}

export const CISA_TOTAL_QUESTIONS = CISA_QUESTIONS.length;
export const CISA_PASS_SCORE = 75;
