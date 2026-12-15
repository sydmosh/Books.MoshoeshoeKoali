import { ItilDomainId } from '@/types/itil';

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

export const ITIL_LEARNING_PATHS: Partial<Record<ItilDomainId, ItilLearningPath>> = {
  fundamentals: {
    domainId: 'fundamentals',
    title: 'ITIL 4 Fundamentals & Key Concepts',
    weight: '20%',
    intro:
      'This path introduces the foundational concepts of ITIL 4: what a service is, how value is co-created, and how the ITIL Service Value System provides a modern, holistic approach to service management.',
    objective:
      'By the end you should be able to define services and service management, explain the ITIL SVS, articulate how value is co-created, and describe the guiding principles and dimensions that underpin ITIL 4.',
    modules: [
      {
        id: 'itil-m1-concepts',
        title: 'Module 1 · Services, Value & Service Management',
        lessons: [
          {
            id: 'itil-l1-services',
            title: 'What Is a Service and How Is Value Co-Created?',
            durationMin: 12,
            summary:
              'A service is a means of enabling value co-creation by facilitating outcomes customers want to achieve without the customer managing specific costs and risks. ITIL 4 expands on this by emphasising that value is co-created through active collaboration between provider and consumer.',
            keyPoints: [
              'A service is a means of enabling value co-creation by facilitating outcomes customers want to achieve, without the customer having to manage specific costs and risks.',
              'Value is not delivered by the provider alone — it is co-created through the active collaboration of both provider and consumer.',
              'The consumer defines the requirements; the provider delivers the service; both share responsibility for value realisation.',
              'ITIL 4 replaces the product-centric view with a service-dominant logic: value is experienced, not just produced.',
              'Key consumer roles: customer (defines requirements), user (uses the service), and sponsor (authorises budget).',
              'Key provider roles: service provider (manages the offering), service provider management (oversees the entire organisation).',
            ],
            terminology: [
              { term: 'Service', definition: 'A means of enabling value co-creation by facilitating outcomes customers want to achieve without the customer managing specific costs and risks.' },
              { term: 'Value Co-Creation', definition: 'Joint value creation through active collaboration between service provider and consumer.' },
              { term: 'Customer', definition: 'The role that defines service requirements and ensures value is achieved from the service.' },
              { term: 'User', definition: 'The role that directly uses the service on a day-to-day basis.' },
              { term: 'Sponsor', definition: 'The role that authorises budget for service consumption and drives the relationship.' },
            ],
            examTips: [
              'Remember: value is CO-CREATED. If a question implies the provider delivers value alone, it is wrong.',
              'Customer = defines requirements; User = uses the service. These are distinct roles.',
              'ITIL 4 is service-dominant, not product-dominant — expect more collaborative wording.',
            ],
            references: [
              'ITIL 4 Foundation: Services and Value Co-Creation',
              'ITIL 4 Practice Guide: Service Value System',
            ],
            checkpointQuestionId: 'itil-d1-q1',
          },
          {
            id: 'itil-l1-sms',
            title: 'Service Management and the ITIL Service Value System',
            durationMin: 14,
            summary:
              'Service management is a set of specialised organisational capabilities for enabling value to customers in the form of services. The ITIL Service Value System (SVS) is the central framework that describes how all components and activities work together.',
            keyPoints: [
              'Service management = specialised organisational capabilities for enabling value to customers in the form of services.',
              'The SVS has eight components: guiding principles, governance, service value chain, practices, continual improvement, service relationship management, service consumption, and the roles.',
              'Guiding principles are universal recommendations that guide an organisation in all circumstances.',
              'Governance directs and controls the organisation; it ensures alignment with strategic objectives.',
              'The service value chain is an operating model for service provision, comprising six interconnected activities.',
              'Continual improvement is a recurring activity at all levels to ensure performance continually meets stakeholders expectations.',
            ],
            terminology: [
              { term: 'Service Management', definition: 'A set of specialised organisational capabilities for enabling value to customers in the form of services.' },
              { term: 'Service Value System (SVS)', definition: 'The central framework in ITIL 4 describing how all components and activities work together to enable value co-creation.' },
              { term: 'Governance', definition: 'The system by which an organisation is directed and controlled — ensures alignment with strategic objectives.' },
              { term: 'Continual Improvement', definition: 'A recurring organisational activity performed at all levels to ensure performance continually meets stakeholders expectations.' },
            ],
            examTips: [
              'SVS components: governing principles, governance, service value chain, practices, continual improvement, service relationships, service consumption, and roles.',
              'Governance = directs and controls; management = plans, builds, and runs.',
              'Continual improvement is NOT a one-off project — it is recurring at all levels.',
            ],
            references: [
              'ITIL 4 Foundation: Service Management and the SVS',
              'ITIL 4 Practice Guide: Service Value System',
            ],
            checkpointQuestionId: 'itil-d1-q4',
          },
        ],
      },
      {
        id: 'itil-m2-value',
        title: 'Module 2 · Value Streams, Service Relationships & Continual Improvement',
        lessons: [
          {
            id: 'itil-l2-vs',
            title: 'Value Streams and Service Relationships',
            durationMin: 12,
            summary:
              'A value stream is a series of steps an organisation undertakes to create and deliver products and services to consumers. Service relationships describe the co-creation of value between providers and consumers.',
            keyPoints: [
              'A value stream is a series of steps an organisation undertakes to create and deliver products and services to consumers.',
              'Value streams and processes is one of the four dimensions of service management.',
              'Service relationships involve both service providers and service consumers co-creating value.',
              'A service relationship can include multiple providers and consumers.',
              'Service provision is the activities performed by a provider; service consumption is the activities performed by a consumer.',
              'The service provider type (internal, external, shared, multi-tenant) affects how relationships are managed.',
            ],
            terminology: [
              { term: 'Value Stream', definition: 'A series of steps an organisation undertakes to create and deliver products and services to consumers.' },
              { term: 'Service Provision', definition: 'The activities performed by a service provider to deliver services.' },
              { term: 'Service Consumption', definition: 'The activities performed by a service consumer to consume services.' },
              { term: 'Service Relationship', definition: 'Co-operation between a service provider and a service consumer, including service provision and consumption.' },
            ],
            examTips: [
              'Value streams = the sequence of activities that deliver value.',
              'Service relationships are always co-creative — both parties have responsibilities.',
              'Internal vs external providers: both follow the same ITIL principles.',
            ],
            references: [
              'ITIL 4 Foundation: Service Relationships',
              'ITIL 4 Practice Guide: Value Streams and Processes',
            ],
            checkpointQuestionId: 'itil-d2-q2',
          },
          {
            id: 'itil-l2-ci',
            title: 'Continual Improvement Model',
            durationMin: 11,
            summary:
              'The ITIL continual improvement model provides a structured approach for improving products, services, and practices. It consists of seven steps: what is the vision, where are we now, where do we want to be, how do we get there, take action, did we get there, and how do we keep the momentum going.',
            keyPoints: [
              'The continual improvement model has seven steps: vision → current state → desired state → direction → action → evaluation → momentum.',
              'Continual improvement applies to all products, services, practices, and every part of the organisation.',
              'The improvement register captures all improvement opportunities and tracks them through the model.',
              'Metrics should be defined before taking action and reviewed at the evaluation step.',
              'Sustainment: once improvements are embedded, they must be monitored and reinforced to prevent regression.',
              'Continual improvement is not a single event — it is an ongoing discipline embedded in all activities.',
            ],
            terminology: [
              { term: 'Continual Improvement Register', definition: 'A documented list of improvement opportunities, each with the information needed to evaluate and prioritise it.' },
              { term: 'Sustaining Improvement', definition: 'Ensuring that improvements are embedded and monitored to prevent regression.' },
            ],
            examTips: [
              'The seven steps are: 1) What is the vision? 2) Where are we now? 3) Where do we want to be? 4) How do we get there? 5) Take action 6) Did we get there? 7) How do we keep the momentum going?',
              'Metrics must be defined BEFORE taking action.',
              'Continual improvement applies to EVERYTHING — not just IT.',
            ],
            references: [
              'ITIL 4 Foundation: Continual Improvement',
              'ITIL 4 Practice Guide: Continual Improvement',
            ],
            checkpointQuestionId: 'itil-d2-q5',
          },
        ],
      },
    ],
  },
  'service-value-system': {
    domainId: 'service-value-system',
    title: 'The Service Value System & Value Chain',
    weight: '22%',
    intro:
      'This path explores the Service Value System in depth: how governance directs and controls the organisation, how the service value chain creates value through six interconnected activities, and how practices plug into the SVS.',
    objective:
      'By the end you should be able to explain the SVS components, describe governance and the service value chain, identify which activities and practices create value, and apply the continual improvement model.',
    modules: [
      {
        id: 'itil-svs-m1',
        title: 'Module 1 · Governance, Service Value Chain & Practices',
        lessons: [
          {
            id: 'itil-sls-gov',
            title: 'Governance and the Service Value Chain',
            durationMin: 14,
            summary:
              'Governance ensures that the organisation is directed and controlled effectively. The service value chain is the central operating model — six activities that work together to convert demand into value.',
            keyPoints: [
              'Governance directs and controls the organisation through policies, objectives, and oversight — it is NOT the same as management.',
              'The service value chain is a flexible operating model with six activities: plan, improve, engage, design and transition, obtain/build, deliver and support.',
              'Each value chain activity has a specific purpose; together they convert demand into value.',
              'The SVS components work together: guiding principles inform governance; governance directs the value chain; the value chain uses practices.',
              'Practices are the modular units of ITIL — they plug into the value chain activities as needed.',
              'The value chain can be configured differently for each value stream, providing flexibility.',
            ],
            terminology: [
              { term: 'Governance', definition: 'The system by which an organisation is directed and controlled — it ensures alignment with strategic objectives.' },
              { term: 'Service Value Chain', definition: 'An operating model with six activities (plan, improve, engage, design and transition, obtain/build, deliver and support) that convert demand into value.' },
              { term: 'Plan', definition: 'Ensures a shared understanding of the vision, current state, and improvement direction for all four dimensions and all products and services.' },
              { term: 'Improve', definition: 'Ensures continual improvement of products, services, and practices across all value chain activities and the four dimensions.' },
              { term: 'Engage', definition: 'Provides a good understanding of stakeholder needs, transparency, and continual engagement.' },
              { term: 'Design and Transition', definition: 'Ensures products and services continually meet stakeholder expectations for quality, costs, and time-to-market.' },
              { term: 'Obtain/Build', definition: 'Ensures service components are available when and where they are needed, meeting agreed specifications.' },
              { term: 'Deliver and Support', definition: 'Provides services to agreed specifications and supports their use, including movement to live environments.' },
            ],
            examTips: [
              'Governance ≠ management. Governance = directs and controls; management = plans, builds, and runs.',
              'The six value chain activities must be memorised — they are heavily tested.',
              'The value chain is configured per value stream — there is no single fixed sequence.',
            ],
            references: [
              'ITIL 4 Foundation: Governance and the Service Value Chain',
              'ITIL 4 Practice Guide: Value Chain Activities',
            ],
            checkpointQuestionId: 'itil-d2-q1',
          },
          {
            id: 'itil-sls-practices',
            title: 'ITIL 4 Practices and the SVS',
            durationMin: 13,
            summary:
              'ITIL 4 defines 34 practices grouped into three categories: general management, service management, and technical management. Practices are modular and plug into the value chain activities.',
            keyPoints: [
              'ITIL 4 has 34 practices divided into three categories: General Management (14), Service Management (17), and Technical Management (3).',
              'Practices replace the older process-centric approach with a more modular, flexible model.',
              'Each practice has a purpose, objectives, and related activities.',
              'Practices plug into the value chain activities as needed — they are not linear.',
              'Practices are interconnected; for example, incident management uses knowledge management, service configuration management, and monitoring.',
              'The practice model is more adaptable than the ITIL v3 process model.',
            ],
            terminology: [
              { term: 'Practice', definition: 'A set of organisational resources designed for performing work or accomplishing an objective — the modular unit of ITIL 4.' },
              { term: 'General Management Practice', definition: 'Practices that apply across all organisations, such as risk, supplier, and knowledge management.' },
              { term: 'Service Management Practice', definition: 'Practices specific to service management, such as service desk, service level, and availability management.' },
              { term: 'Technical Management Practice', definition: 'Practices related to technical resources, such as deployment, infrastructure, and platform management.' },
            ],
            examTips: [
              'Practices are modular — they plug into value chain activities, not sequential processes.',
              'Know which category (general, service, technical) each practice belongs to.',
              'The three technical management practices are: deployment management, infrastructure and platform management, and software development and management.',
            ],
            references: [
              'ITIL 4 Foundation: ITIL Practices',
              'ITIL 4 Practice Guide: Practices Overview',
            ],
            checkpointQuestionId: 'itil-d4-q4',
          },
        ],
      },
      {
        id: 'itil-svs-m2',
        title: 'Module 2 · Continual Improvement Across the SVS',
        lessons: [
          {
            id: 'itil-sls-ci-deep',
            title: 'Continual Improvement Across the SVS',
            durationMin: 12,
            summary:
              'Continual improvement is woven into every part of the SVS. This lesson covers how the improvement register, the seven-step model, and measurement drive ongoing value creation.',
            keyPoints: [
              'Continual improvement is embedded in all SVS components — it is not a standalone activity.',
              'The improvement register captures and prioritises improvement opportunities.',
              'The seven-step improvement model provides a structured approach for all improvements.',
              'Measurement supports continual improvement — what gets measured gets managed.',
              'Feedback loops across the SVS ensure that improvement opportunities are captured from all sources.',
              'Successful continual improvement requires leadership commitment, clear metrics, and sustained effort.',
            ],
            terminology: [
              { term: 'Continual Improvement Register', definition: 'A documented list of improvement opportunities used to track and prioritise improvement work.' },
              { term: 'Seven-Step Improvement Model', definition: 'A structured approach: 1) vision 2) current state 3) desired state 4) direction 5) action 6) evaluation 7) momentum.' },
              { term: 'Feedback Loop', definition: 'Mechanisms that capture improvement opportunities from all parts of the SVS and feed them into the improvement register.' },
            ],
            examTips: [
              'Continual improvement is NOT a separate function — it is embedded everywhere.',
              'Measurement: define metrics BEFORE taking action, review AFTER.',
              'The seven-step model applies to ALL improvements, not just large ones.',
            ],
            references: [
              'ITIL 4 Foundation: Continual Improvement',
              'ITIL 4 Practice Guide: Continual Improvement Model',
            ],
            checkpointQuestionId: 'itil-d2-q5',
          },
        ],
      },
    ],
  },
  'guiding-principles-dimensions': {
    domainId: 'guiding-principles-dimensions',
    title: 'Guiding Principles & Four Dimensions',
    weight: '18%',
    intro:
      'This path deepens understanding of the seven ITIL guiding principles and the four dimensions of service management — the universal recommendations and holistic framework that ensure ITIL is applied effectively in any context.',
    objective:
      'By the end you should be able to recite and apply all seven guiding principles, identify the four dimensions, and explain how principles and dimensions apply in different service management scenarios.',
    modules: [
      {
        id: 'itil-gp-m1',
        title: 'Module 1 · The Seven Guiding Principles',
        lessons: [
          {
            id: 'itil-gp-principles',
            title: 'The Seven ITIL Guiding Principles',
            durationMin: 15,
            summary:
              'The seven guiding principles are universal recommendations that guide an organisation in all circumstances, regardless of its size, type, or specific goals. They are: focus on value, start where you are, progress iteratively with feedback, collaborate and promote visibility, think and work holistically, keep it simple and practical, and optimise and automate.',
            keyPoints: [
              '"Focus on value" — everything should directly or indirectly create value for stakeholders.',
              '"Start where you are" — assess and understand the current state before defining the future state.',
              '"Progress iteratively with feedback" — execute in manageable increments and seek feedback after each.',
              '"Collaborate and promote visibility" — work together across boundaries and make work visible.',
              '"Think and work holistically" — consider the full picture and avoid siloed thinking.',
              '"Keep it simple and practical" — use the minimum number of steps necessary.',
              '"Optimise and automate" — make the most of resources and automate where it adds value.',
            ],
            terminology: [
              { term: 'Focus on Value', definition: 'Everything an organisation does should directly or indirectly create value for stakeholders.' },
              { term: 'Start Where You Are', definition: 'Assess the current state before defining the future state — build on what exists.' },
              { term: 'Progress Iteratively with Feedback', definition: 'Execute in manageable increments and seek feedback after each iteration.' },
              { term: 'Collaborate and Promote Visibility', definition: 'Work together across boundaries and make work and information visible.' },
              { term: 'Think and Work Holistically', definition: 'Consider the full picture and avoid siloed thinking.' },
              { term: 'Keep It Simple and Practical', definition: 'Use the minimum number of steps necessary to accomplish an objective.' },
              { term: 'Optimise and Automate', definition: 'Make the most of resources and automate where it adds value.' },
            ],
            examTips: [
              'Each principle has a key consideration — know them for scenario-based questions.',
              '"Keep it simple" is about simplification; "optimise and automate" is about efficiency — do not confuse them.',
              '"Start where you are" does NOT mean never change — it means assess before changing.',
            ],
            references: [
              'ITIL 4 Foundation: Guiding Principles',
              'ITIL 4 Practice Guide: Guiding Principles',
            ],
            checkpointQuestionId: 'itil-d3-q1',
          },
          {
            id: 'itil-gp-dimensions',
            title: 'The Four Dimensions of Service Management',
            durationMin: 12,
            summary:
              'The four dimensions ensure a holistic approach to service management: organisations and people, information and technology, partners and suppliers, and value streams and processes.',
            keyPoints: [
              '"Organisations and people" — the roles, responsibilities, and culture that must be aligned.',
              '"Information and technology" — information is a key resource and technology is the primary enabler.',
              '"Partners and suppliers" — the supply chain and partner relationships that support service delivery.',
              '"Value streams and processes" — the sequence of activities and workflows needed to deliver value.',
              'All four dimensions must be considered in every improvement initiative.',
              'Neglecting any dimension leads to unbalanced service management and potential failures.',
            ],
            terminology: [
              { term: 'Organisations and People', definition: 'The roles, responsibilities, and organisational culture that must be aligned to deliver value.' },
              { term: 'Information and Technology', definition: 'Information as a key resource and technology as the primary enabler of service management.' },
              { term: 'Partners and Suppliers', definition: 'The supply chain and partner relationships that support service delivery.' },
              { term: 'Value Streams and Processes', definition: 'The sequence of activities and workflows needed to deliver value to consumers.' },
            ],
            examTips: [
              'The four dimensions are a holistic framework — every initiative must consider all four.',
              '"Value streams and processes" is the fourth dimension (updated in ITIL 4).',
              'If a question says something about IT alone, it is likely wrong — ITIL is holistic.',
            ],
            references: [
              'ITIL 4 Foundation: Four Dimensions',
              'ITIL 4 Practice Guide: Four Dimensions',
            ],
            checkpointQuestionId: 'itil-d3-q2',
          },
        ],
      },
      {
        id: 'itil-gp-m2',
        title: 'Module 2 · Common ITIL Terms & Conceptual Models',
        lessons: [
          {
            id: 'itil-gp-terms',
            title: 'Key ITIL 4 Terms and Conceptual Models',
            durationMin: 11,
            summary:
              'ITIL 4 introduces several key concepts including the service value chain, service relationship management, and the distinction between service provision and service consumption. Understanding these terms is essential for exam success.',
            keyPoints: [
              'Service relationship management describes co-operation between a service provider and consumer.',
              'Service provision includes management of resources, service access, and fulfilment.',
              'Service consumption includes management of the consumer resources, service action, and receiving the service.',
              'The consumer also performs service consumption activities.',
              'ITIL 4 is built around a service-centric, value-co-creation model.',
              'Common terms: service, service management, service provider, service consumer, service relationship.',
            ],
            terminology: [
              { term: 'Service Provision', definition: 'The activities performed by a service provider to deliver services, including management of resources and service access.' },
              { term: 'Service Consumption', definition: 'The activities performed by a service consumer to consume services, including receiving and using the service.' },
              { term: 'Service Relationship', definition: 'Co-operation between a service provider and a service consumer, including both provision and consumption.' },
            ],
            examTips: [
              'Both provider and consumer perform activities — the relationship is co-creative.',
              'Know the distinction between provision (provider side) and consumption (consumer side).',
              'ITIL 4 is service-dominant — expect collaborative, value-focused wording in answers.',
            ],
            references: [
              'ITIL 4 Foundation: Service Relationships',
              'ITIL 4 Practice Guide: Service Provision and Consumption',
            ],
          },
        ],
      },
    ],
  },
  practices: {
    domainId: 'practices',
    title: 'ITIL 4 Practices',
    weight: '26%',
    intro:
      'This path covers the 34 ITIL 4 practices grouped into General Management, Service Management, and Technical Management. You will learn what each practice does, how it fits the SVS, and how it creates value.',
    objective:
      'By the end you should be able to identify all 34 practices, classify them into their categories, describe the purpose of key practices, and explain how practices plug into the service value chain.',
    modules: [
      {
        id: 'itil-pr-m1',
        title: 'Module 1 · General Management & Service Management Practices',
        lessons: [
          {
            id: 'itil-pr-gm',
            title: 'General Management Practices',
            durationMin: 15,
            summary:
              'General management practices apply across all organisations. Key practices include: risk management, supplier management, knowledge management, project management, and service financial management.',
            keyPoints: [
              'Risk management ensures risks are identified, assessed, and controlled.',
              'Knowledge management ensures the right knowledge is available at the right time.',
              'Supplier management ensures suppliers and their performance are managed effectively.',
              'Project management ensures projects deliver the expected outcomes.',
              'Service financial management ensures cost-effective use of resources.',
              'There are 14 general management practices in ITIL 4.',
            ],
            terminology: [
              { term: 'Risk Management', definition: 'The process of identifying, assessing, and controlling risks to minimise their impact on the organisation.' },
              { term: 'Knowledge Management', definition: 'The practice of ensuring that the right knowledge is available at the right time and in the right format.' },
              { term: 'Supplier Management', definition: 'The practice of managing suppliers and their performance to ensure quality and value.' },
            ],
            examTips: [
              'Risk = identification, assessment, and control — not elimination.',
              'Knowledge management ensures knowledge is accessible — not just stored.',
              'Supplier management covers the full supplier lifecycle, not just contracts.',
            ],
            references: [
              'ITIL 4 Foundation: General Management Practices',
              'ITIL 4 Practice Guide: Practices Overview',
            ],
            checkpointQuestionId: 'itil-d4-q2',
          },
          {
            id: 'itil-pr-sm',
            title: 'Service Management Practices',
            durationMin: 14,
            summary:
              'Service management practices are specific to IT service management. Key practices include: service desk, service level management, incident management, problem management, change enablement, and availability management.',
            keyPoints: [
              'Service desk is the single point of contact between the provider and consumer — it is the front door of service management.',
              'Service level management ensures services are delivered according to agreed specifications.',
              'Incident management restores normal service operation as quickly as possible.',
              'Problem management identifies and eliminates root causes of incidents.',
              'Change enablement controls the lifecycle of changes to minimise risk.',
              'Availability management ensures services are available when needed.',
            ],
            terminology: [
              { term: 'Service Desk', definition: 'The single point of contact between the service provider and users — the front door of service management.' },
              { term: 'Incident Management', definition: 'The practice of minimising the negative impact of incidents by restoring normal service operation as quickly as possible.' },
              { term: 'Problem Management', definition: 'The practice of identifying and eliminating the root causes of incidents.' },
              { term: 'Change Enablement', definition: 'The practice of controlling the lifecycle of changes to minimise risk and disruption.' },
              { term: 'Availability Management', definition: 'The practice of ensuring that services are available when and where they are needed.' },
            ],
            examTips: [
              'Incident management = restore service quickly; Problem management = eliminate root cause.',
              'Service desk = SPOC (single point of contact).',
              'Change enablement controls the lifecycle — not just the approval process.',
            ],
            references: [
              'ITIL 4 Foundation: Service Management Practices',
              'ITIL 4 Practice Guide: Key Practices',
            ],
            checkpointQuestionId: 'itil-d4-q1',
          },
        ],
      },
      {
        id: 'itil-pr-m2',
        title: 'Module 2 · Technical Management Practices & Practice Integration',
        lessons: [
          {
            id: 'itil-pr-tm',
            title: 'Technical Management Practices & Practice Integration',
            durationMin: 13,
            summary:
              'Technical management practices relate to technical resources. The three technical management practices are: deployment management, infrastructure and platform management, and software development and management.',
            keyPoints: [
              'Deployment management ensures new or changed components are deployed to live environments.',
              'Infrastructure and platform management ensures the technical infrastructure is available and managed.',
              'Software development and management ensures software is developed and maintained to meet business needs.',
              'Technical management practices support service management practices.',
              'Practices are interconnected — for example, deployment management uses service configuration management.',
              'There are 3 technical management practices in ITIL 4.',
            ],
            terminology: [
              { term: 'Deployment Management', definition: 'The practice of moving new or changed components to live environments.' },
              { term: 'Infrastructure and Platform Management', definition: 'The practice of ensuring that the technical infrastructure is available and managed.' },
              { term: 'Software Development and Management', definition: 'The practice of developing and maintaining software to meet business needs.' },
            ],
            examTips: [
              'The three technical practices: deployment, infrastructure/platform, software development/management.',
              'Technical practices support service management practices.',
              'Know which practices are general, service, or technical — this is heavily tested.',
            ],
            references: [
              'ITIL 4 Foundation: Technical Management Practices',
              'ITIL 4 Practice Guide: Practices Overview',
            ],
            checkpointQuestionId: 'itil-d4-q4',
          },
          {
            id: 'itil-pr-integration',
            title: 'How Practices Integrate with the Service Value Chain',
            durationMin: 11,
            summary:
              'Practices are modular units that plug into the service value chain activities. This lesson covers how practices connect to value chain activities and how to select and configure practices for a value stream.',
            keyPoints: [
              'Practices are modular and plug into value chain activities as needed.',
              'Each value chain activity may use multiple practices.',
              'The selection and configuration of practices depends on the value stream and context.',
              'Practices work together across the value chain — they are not isolated.',
              'The value chain can be configured differently for each value stream.',
            ],
            terminology: [
              { term: 'Practice Model', definition: 'The modular approach in ITIL 4 where practices plug into value chain activities, replacing the linear process model of ITIL v3.' },
            ],
            examTips: [
              'Practices are modular — they plug into value chain activities, not sequential processes.',
              'The value chain is configured per value stream — there is no single fixed sequence.',
              'Know that practices are interconnected and work together across the value chain.',
            ],
            references: [
              'ITIL 4 Foundation: Practices and the Value Chain',
              'ITIL 4 Practice Guide: Practice Integration',
            ],
          },
        ],
      },
    ],
  },
  'digital-transformation': {
    domainId: 'digital-transformation',
    title: 'Digital Transformation & IT Strategy',
    weight: '14%',
    intro:
      'This path explores how ITIL 4 supports digital transformation, the roles of service providers and consumers, and how to align service management with business strategy in a rapidly evolving technology landscape.',
    objective:
      'By the end you should be able to describe the service provider and consumer roles, explain how ITIL supports digital transformation, and apply ITIL concepts to agile, DevOps, and lean environments.',
    modules: [
      {
        id: 'itil-dt-m1',
        title: 'Module 1 · Digital Transformation, Service Provider Roles & Strategy',
        lessons: [
          {
            id: 'itil-dt-roles',
            title: 'Service Provider and Consumer Roles',
            durationMin: 12,
            summary:
              'ITIL 4 defines clear roles for both service providers and consumers. Understanding these roles is essential for managing service relationships and ensuring value co-creation in digital transformation initiatives.',
            keyPoints: [
              'The service provider role manages the service offering and delivers value.',
              'The consumer role includes the customer (defines requirements), user (uses the service), and sponsor (authorises budget).',
              'Service provider types: internal, external, shared, and multi-tenant.',
              'The provider must understand and respond to the consumer\'s needs.',
              'Digital transformation requires new roles and ways of working that integrate ITIL with agile, DevOps and lean.',
              'ITIL 4 supports both traditional and modern operating models.',
            ],
            terminology: [
              { term: 'Service Provider', definition: 'The role responsible for managing the service offering and delivering value to consumers.' },
              { term: 'Customer', definition: 'The consumer role that defines service requirements and ensures value is achieved.' },
              { term: 'User', definition: 'The consumer role that directly uses the service.' },
              { term: 'Sponsor', definition: 'The consumer role that authorises budget for service consumption.' },
            ],
            examTips: [
              'Customer = defines requirements; User = uses the service; Sponsor = authorises budget.',
              'Service provider types: internal, external, shared, multi-tenant.',
              'Digital transformation requires new roles and ways of working.',
            ],
            references: [
              'ITIL 4 Foundation: Service Provider and Consumer Roles',
              'ITIL 4 Practice Guide: Digital Transformation',
            ],
            checkpointQuestionId: 'itil-d5-q1',
          },
          {
            id: 'itil-dt-agile',
            title: 'ITIL 4, Agile, DevOps and Lean Integration',
            durationMin: 13,
            summary:
              'ITIL 4 is designed to complement agile, DevOps, and lean methodologies. This lesson covers how ITIL supports modern ways of working and how to integrate ITIL practices with agile teams.',
            keyPoints: [
              'ITIL 4 focuses on value streams and holistic service delivery, complementing agile, DevOps, and lean.',
              'Agile emphasises iterative delivery, customer collaboration, and responding to change.',
              'DevOps emphasises collaboration between development and operations for continuous delivery.',
              'Lean emphasises eliminating waste and optimising flow.',
              'ITIL practices can be selectively applied alongside agile, DevOps, and lean.',
              'The key is to integrate ITIL with modern methods rather than replacing them.',
            ],
            terminology: [
              { term: 'Agile', definition: 'An iterative approach to software development that emphasises customer collaboration, responding to change, and incremental delivery.' },
              { term: 'DevOps', definition: 'A set of practices that combines software development (Dev) and IT operations (Ops) to shorten the development lifecycle.' },
              { term: 'Lean', definition: 'An approach that emphasises eliminating waste and optimising flow to deliver value efficiently.' },
            ],
            examTips: [
              'ITIL 4 complements — not replaces — agile, DevOps, and lean.',
              'The integration focus is on value streams and holistic delivery.',
              'Know the core emphasis of each method: agile = iteration, DevOps = Dev-Ops collaboration, lean = eliminate waste.',
            ],
            references: [
              'ITIL 4 Foundation: ITIL and Modern Methods',
              'ITIL 4 Practice Guide: Integrating with Agile, DevOps and Lean',
            ],
            checkpointQuestionId: 'itil-d5-q3',
          },
        ],
      },
      {
        id: 'itil-dt-m2',
        title: 'Module 2 · Measuring Value & Service Strategy',
        lessons: [
          {
            id: 'itil-dt-metrics',
            title: 'Measuring Value and IT Service Strategy',
            durationMin: 11,
            summary:
              'Measuring value is central to ITIL 4. This lesson covers how metrics, KPIs, and service strategy align IT service management with business objectives to ensure continual value delivery.',
            keyPoints: [
              'Metrics and KPIs should be defined before taking action and reviewed after evaluation.',
              'Value is measured by the consumer\'s perception — not just by provider metrics.',
              'Service strategy must align with business objectives and the organisation\'s vision.',
              'The four dimensions provide a holistic measurement framework.',
              'Continual improvement relies on measurement to track progress and sustain momentum.',
              'Effective measurement requires clear definitions, data collection, and analysis.',
            ],
            terminology: [
              { term: 'Key Performance Indicator (KPI)', definition: 'A measurable value that demonstrates how effectively an organisation is achieving key objectives.' },
              { term: 'Metric', definition: 'A quantified measure used to track and assess the status of a specific process or activity.' },
              { term: 'Value Metrics', definition: 'Metrics that measure value from the consumer\'s perspective, not just the provider\'s.' },
            ],
            examTips: [
              'Value is measured by the consumer\'s perception.',
              'Define metrics BEFORE taking action, review AFTER.',
              'The four dimensions provide a holistic measurement framework.',
            ],
            references: [
              'ITIL 4 Foundation: Measuring Value',
              'ITIL 4 Practice Guide: Metrics and KPIs',
            ],
            checkpointQuestionId: 'itil-d5-q2',
          },
        ],
      },
    ],
  },
};

export function getLearningPath(domainId: ItilDomainId): ItilLearningPath | undefined {
  return ITIL_LEARNING_PATHS[domainId];
}

export function getLearningPathLessonCount(path: ItilLearningPath): number {
  return path.modules.reduce((sum, m) => sum + m.lessons.length, 0);
}

export function getLearningPathDuration(path: ItilLearningPath): number {
  return path.modules.reduce(
    (sum, m) => sum + m.lessons.reduce((s, l) => s + l.durationMin, 0),
    0
  );
}