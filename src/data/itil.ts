import type { ItilDomain, ItilDomainId, ItilQuestion } from '@/types/itil';

export type { ItilDomainId };

export const ITIL_DOMAINS: ItilDomain[] = [
  {
    id: 'fundamentals',
    number: 1,
    title: 'ITIL 4 Fundamentals & Key Concepts',
    weight: '20%',
    summary:
      'Core concepts of ITIL 4 — services, service management, the Service Value System, value co-creation, and the evolution from ITIL v3/v3 to ITIL 4.',
    keyTopics: [
      'What is a service and how value is co-created',
      'Service management and its role in organizations',
      'ITIL 4 Service Value System overview',
      'The four dimensions of service management',
      'Organizational change and continual improvement',
    ],
  },
  {
    id: 'service-value-system',
    number: 2,
    title: 'The Service Value System & Value Chain',
    weight: '22%',
    summary:
      'How the Service Value System orchestrates the creation of value through the service value chain, governance, practices, and continual improvement.',
    keyTopics: [
      'Service Value System components',
      'Governance and the service value system',
      'Service value chain activities and their interactions',
      'Value co-creation and the consumer-provider relationship',
      'Continual improvement model and practices',
    ],
  },
  {
    id: 'guiding-principles-dimensions',
    number: 3,
    title: 'Guiding Principles & Four Dimensions',
    weight: '18%',
    summary:
      'The seven ITIL guiding principles and the four dimensions that ensure a holistic approach to service management across the organization.',
    keyTopics: [
      'The 7 guiding principles and their applications',
      'The 4 dimensions of service management',
      'Organizations, information & technology, partners & suppliers',
      'How principles apply in different contexts',
      'Common ITIL terms and concepts',
    ],
  },
  {
    id: 'practices',
    number: 4,
    title: 'ITIL 4 Practices',
    weight: '26%',
    summary:
      'The 34 ITIL 4 practices grouped into General Management, Service Management, and Technical Management — what each practice does and how it fits the SVS.',
    keyTopics: [
      'General management practices (e.g., risk, incident, problem, change)',
      'Service management practices (e.g., service desk, service level, availability)',
      'Technical management practices (e.g., deployment, infrastructure, platform)',
      'ITIL practices and their role in the value chain',
      'Key practices: incident, change, service desk, knowledge, monitoring',
    ],
  },
  {
    id: 'digital-transformation',
    number: 5,
    title: 'Digital Transformation & IT Strategy',
    weight: '14%',
    summary:
      'How ITIL 4 supports digital transformation, the role of service providers, consumer roles, and how to align service management with business strategy.',
    keyTopics: [
      'Digital transformation and the service provider',
      'Consumer, producer and supporter roles',
      'Service relationships and value streams',
      'ITIL 4 and agile/lean/ DevOps integration',
      'Continual improvement and measuring value',
    ],
  },
];

export const ITIL_QUESTIONS: ItilQuestion[] = [
  // Domain 1 - Fundamentals
  {
    id: 'itil-d1-q1',
    domainId: 'fundamentals',
    question:
      'Which of the following BEST describes an ITIL service?',
    options: [
      'A physical product sold to a customer',
      'A means of enabling value co-creation by facilitating outcomes customers want to achieve',
      'A piece of software that automates IT operations',
      'A documented set of procedures for the IT department',
    ],
    correctIndex: 1,
    explanation:
      'An ITIL service is defined as a means of enabling value co-creation by facilitating outcomes that customers want to achieve, without the customer having to manage specific costs and risks.',
  },
  {
    id: 'itil-d1-q2',
    domainId: 'fundamentals',
    question:
      'In ITIL 4, the primary purpose of service management is to:',
    options: [
      'Minimise the cost of IT operations',
      'Co-create value with stakeholders through the use and management of services',
      'Eliminate all incidents from the IT environment',
      'Standardise every IT process across the organisation',
    ],
    correctIndex: 1,
    explanation:
      'ITIL 4 defines service management as a set of specialised organisational capabilities for enabling value to customers in the form of services.',
  },
  {
    id: 'itil-d1-q3',
    domainId: 'fundamentals',
    question:
      'Which ITIL 4 concept describes the joint value creation between a service provider and a consumer?',
    options: [
      'Service level management',
      'Value co-creation',
      'Service desk integration',
      'Change enablement',
    ],
    correctIndex: 1,
    explanation:
      'Value co-creation is central to ITIL 4 — value is not delivered by the provider alone but is co-created through active collaboration between provider and consumer.',
  },
  {
    id: 'itil-d1-q4',
    domainId: 'fundamentals',
    question:
      'The ITIL Service Value System consists of all of the following EXCEPT:',
    options: [
      'The service value chain',
      'Continual improvement',
      'The balanced scorecard',
      'Governance',
    ],
    correctIndex: 2,
    explanation:
      'The balanced scorecard is not a component of the ITIL SVS. The SVS includes governance, the service value chain, practices, guiding principles, and continual improvement.',
  },
  {
    id: 'itil-d1-q5',
    domainId: 'fundamentals',
    question:
      'Which guiding principle recommends working through current conditions before defining a future state?',
    options: [
      'Focus on value',
      'Start where you are',
      'Progress iteratively with feedback',
      'Collaborate and promote visibility',
    ],
    correctIndex: 1,
    explanation:
      '"Start where you are" means assessing and understanding the current state before defining the future state — ensuring improvement builds on what already exists.',
  },
  // Domain 2 - SVS & Value Chain
  {
    id: 'itil-d2-q1',
    domainId: 'service-value-system',
    question:
      'Which of the following is NOT one of the eight components of the ITIL Service Value System?',
    options: [
      'Guiding principles',
      'Service value chain',
      'Organisational change management',
      'Continual improvement',
    ],
    correctIndex: 2,
    explanation:
      'The eight components of the SVS are: guiding principles, governance, service value chain, practices, continual improvement, service relationship management, service consumption, and the service provider/consumer roles. Organisational change management is a practice, not a top-level SVS component.',
  },
  {
    id: 'itil-d2-q2',
    domainId: 'service-value-system',
    question:
      'Which activity of the service value chain ensures services continually meet stakeholder expectations for quality, costs, and time-to-market?',
    options: [
      'Engage',
      'Design and transition',
      'Obtain/build',
      'Deliver and support',
    ],
    correctIndex: 1,
    explanation:
      '"Design and transition" ensures that service components are available when needed and that services continually meet stakeholder expectations for quality, costs, and time-to-market.',
  },
  {
    id: 'itil-d2-q3',
    domainId: 'service-value-system',
    question:
      'Governance in the ITIL SVS primarily serves to:',
    options: [
      'Perform all day-to-day operational tasks',
      'Direct and control the organisation through policies, feedback, and oversight',
      'Replace the need for service management practices',
      'Manage the service desk directly',
    ],
    correctIndex: 1,
    explanation:
      'Governance directs and controls the organisation. It ensures that policies, frameworks, and oversight mechanisms align organisational activities with strategic objectives.',
  },
  {
    id: 'itil-d2-q4',
    domainId: 'service-value-system',
    question:
      'Which value chain activity includes the movement of components to live environments?',
    options: [
      'Plan',
      'Improve',
      'Deliver and support',
      'Engage',
    ],
    correctIndex: 2,
    explanation:
      '"Deliver and support" includes the movement of new or changed components to live environments, and the delivery and support of services to agreed specifications.',
  },
  {
    id: 'itil-d2-q5',
    domainId: 'service-value-system',
    question:
      'Continual improvement in ITIL 4:',
    options: [
      'Only applies to the IT department',
      'Is a recurring organisational activity performed at all levels',
      'Replaces the need for incident management',
      'Is only performed after a major incident',
    ],
    correctIndex: 1,
    explanation:
      'Continual improvement is a recurring organisational activity performed at all levels to ensure performance continually meets stakeholders expectations.',
  },
  // Domain 3 - Guiding Principles & Dimensions
  {
    id: 'itil-d3-q1',
    domainId: 'guiding-principles-dimensions',
    question:
      'Which of the seven ITIL guiding principles emphasises that every initiative should directly or indirectly create value for stakeholders?',
    options: [
      'Collaborate and promote visibility',
      'Focus on value',
      'Keep it simple and practical',
      'Optimise and automate',
    ],
    correctIndex: 1,
    explanation:
      '"Focus on value" states that everything an organisation does should directly or indirectly create value for its stakeholders.',
  },
  {
    id: 'itil-d3-q2',
    domainId: 'guiding-principles-dimensions',
    question:
      'The four dimensions of service management include all of the following EXCEPT:',
    options: [
      'Organizations and people',
      'Information and technology',
      'Financial management',
      'Partners and suppliers',
    ],
    correctIndex: 2,
    explanation:
      'The four dimensions are: organizations and people, information and technology, partners and suppliers, and value streams and processes. Financial management is a practice, not a dimension.',
  },
  {
    id: 'itil-d3-q3',
    domainId: 'guiding-principles-dimensions',
    question:
      'Which guiding principle recommends simplifying and eliminating unnecessary activities?',
    options: [
      'Progress iteratively with feedback',
      'Think and work holistically',
      'Keep it simple and practical',
      'Collaborate and promote visibility',
    ],
    correctIndex: 2,
    explanation:
      '"Keep it simple and practical" means using the minimum number of steps necessary to accomplish an objective — simplifying and eliminating unnecessary activities.',
  },
  {
    id: 'itil-d3-q4',
    domainId: 'guiding-principles-dimensions',
    question:
      'The "information and technology" dimension highlights that:',
    options: [
      'Technology is the only important dimension',
      'Information is a key resource and technology is the primary enabler of service management',
      'Information should be kept confidential from consumers',
      'Technology replaces the need for people',
    ],
    correctIndex: 1,
    explanation:
      'This dimension recognises that information is a key resource and technology is the primary enabler of service management — both must be managed holistically.',
  },
  // Domain 4 - Practices
  {
    id: 'itil-d4-q1',
    domainId: 'practices',
    question:
      'Which ITIL practice ensures that services are delivered and supported according to agreed specifications and stakeholder expectations?',
    options: [
      'Change enablement',
      'Service desk',
      'Service level management',
      'Incident management',
    ],
    correctIndex: 2,
    explanation:
      'Service level management ensures that services are delivered and supported according to agreed specifications and stakeholder expectations, setting clear targets and monitoring performance.',
  },
  {
    id: 'itil-d4-q2',
    domainId: 'practices',
    question:
      'The primary objective of incident management is to:',
    options: [
      'Identify the root cause of every disruption',
      'Restore normal service operation as quickly as possible',
      'Prevent all future incidents',
      'Document every service disruption for audit',
    ],
    correctIndex: 1,
    explanation:
      'Incident management aims to restore normal service operation as quickly as possible, minimising adverse impacts on business operations.',
  },
  {
    id: 'itil-d4-q3',
    domainId: 'practices',
    question:
      'Which practice is responsible for managing the risk of changes to services?',
    options: [
      'Incident management',
      'Problem management',
      'Change enablement',
      'Service configuration management',
    ],
    correctIndex: 2,
    explanation:
      'Change enablement (formerly change management) is responsible for controlling the lifecycle of changes, ensuring risks are assessed and managed.',
  },
  {
    id: 'itil-d4-q4',
    domainId: 'practices',
    question:
      'Which of the following is a technical management practice in ITIL 4?',
    options: [
      'Service desk',
      'Deployment management',
      'Service level management',
      'Supplier management',
    ],
    correctIndex: 1,
    explanation:
      'Deployment management is a technical management practice. Service desk and service level management are service management practices; supplier management is a general management practice.',
  },
  {
    id: 'itil-d4-q5',
    domainId: 'practices',
    question:
      'Which ITIL practice maintains a single source of truth about configuration items and their relationships?',
    options: [
      'Knowledge management',
      'Service configuration management',
      'Monitoring and event management',
      'Incident management',
    ],
    correctIndex: 1,
    explanation:
      'Service configuration management maintains information about configuration items (CIs) and their relationships as a single source of truth.',
  },
  // Domain 5 - Digital Transformation
  {
    id: 'itil-d5-q1',
    domainId: 'digital-transformation',
    question:
      'Which ITIL service provider role is responsible for the overall service offering and its management?',
    options: [
      'Service consumer',
      'Service provider',
      'Service sponsor',
      'Service technician',
    ],
    correctIndex: 1,
    explanation:
      'The service provider role is responsible for the overall service offering, managing the service to deliver value to the consumer.',
  },
  {
    id: 'itil-d5-q2',
    domainId: 'digital-transformation',
    question:
      'In ITIL 4, the consumer role that defines the service requirements and ensures value is achieved is:',
    options: [
      'Service provider',
      'Customer',
      'Supplier',
      'Partner',
    ],
    correctIndex: 1,
    explanation:
      'The customer role in ITIL 4 defines the service requirements and ensures that value is achieved from the service. The user consumes the service; the customer authorises its use.',
  },
  {
    id: 'itil-d5-q3',
    domainId: 'digital-transformation',
    question:
      'ITIL 4 integrates more effectively with agile, DevOps and lean because it:',
    options: [
      'Replaces all existing IT frameworks',
      'Focuses on value streams and holistic service delivery across the entire organisation',
      'Eliminates the need for governance',
      'Standardises all teams into a single methodology',
    ],
    correctIndex: 1,
    explanation:
      'ITIL 4 is designed to complement agile, DevOps and lean by focusing on value streams and holistic service delivery rather than prescribing a single methodology.',
  },
  {
    id: 'itil-d5-q4',
    domainId: 'digital-transformation',
    question:
      'Which dimension of service management directly addresses the flow of work and the sequence of activities needed to deliver a product or service?',
    options: [
      'Organizations and people',
      'Information and technology',
      'Value streams and processes',
      'Partners and suppliers',
    ],
    correctIndex: 2,
    explanation:
      '"Value streams and processes" is the fourth dimension in ITIL 4 (updated from the earlier model), addressing the sequence of activities and workflows needed to deliver value.',
  },
];

export function getQuestionsByDomain(domainId: ItilDomainId): ItilQuestion[] {
  return ITIL_QUESTIONS.filter(q => q.domainId === domainId);
}

export function getDomainById(id: ItilDomainId): ItilDomain | undefined {
  return ITIL_DOMAINS.find(d => d.id === id);
}

export const ITIL_TOTAL_QUESTIONS = ITIL_QUESTIONS.length;
export const ITIL_PASS_SCORE = 65;