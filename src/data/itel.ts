export type ItelDomainId =
  | 'fundamentals'
  | 'systems-design'
  | 'networking-security'
  | 'devops-cloud';

export interface ItelDomain {
  id: ItelDomainId;
  number: number;
  title: string;
  weight: string;
  summary: string;
  keyTopics: string[];
}

export interface ItelQuestion {
  id: string;
  domainId: ItelDomainId;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const ITEL_DOMAINS: ItelDomain[] = [
  {
    id: 'fundamentals',
    number: 1,
    title: 'IT Engineering Fundamentals',
    weight: '25%',
    summary:
      'Core concepts of computing, software development lifecycle, data structures, algorithms, and the principles that underpin all IT systems.',
    keyTopics: [
      'Computing architecture & hardware basics',
      'Operating systems & process management',
      'Data structures & algorithmic complexity',
      'Software development methodologies',
      'Version control & collaboration workflows',
    ],
  },
  {
    id: 'systems-design',
    number: 2,
    title: 'Systems Design & Architecture',
    weight: '25%',
    summary:
      'Designing scalable, maintainable systems — from requirements gathering through architecture patterns, data modelling, and trade-off analysis.',
    keyTopics: [
      'Requirements engineering & specification',
      'Architectural patterns (layered, microservices, event-driven)',
      'Database design: relational & NoSQL',
      'API design: REST, GraphQL, gRPC',
      'Scalability, availability & consistency trade-offs (CAP/PACELC)',
    ],
  },
  {
    id: 'networking-security',
    number: 3,
    title: 'Networking & Security Essentials',
    weight: '25%',
    summary:
      'Network protocols, infrastructure, and the security principles needed to protect data and systems in modern distributed environments.',
    keyTopics: [
      'OSI/TCP-IP models & core protocols (HTTP, DNS, TLS, TCP/UDP)',
      'Network architecture: VPC, subnets, load balancing, CDN',
      'Identity & access management (OAuth, OIDC, SAML, RBAC/ABAC)',
      'Cryptography fundamentals: symmetric, asymmetric, hashing, PKI',
      'Threat modelling, OWASP Top 10, zero-trust principles',
    ],
  },
  {
    id: 'devops-cloud',
    number: 4,
    title: 'DevOps, Cloud & Observability',
    weight: '25%',
    summary:
      'Automating delivery, operating in the cloud, and maintaining visibility into system health through monitoring, logging, and incident response.',
    keyTopics: [
      'CI/CD pipelines: build, test, deploy strategies',
      'Infrastructure as Code (Terraform, CloudFormation)',
      'Containerisation & orchestration (Docker, Kubernetes)',
      'Observability: metrics, logs, traces, alerting (SLO/SLI/SLA)',
      'Incident management, runbooks & blameless postmortems',
    ],
  },
];

export const ITEL_QUESTIONS: ItelQuestion[] = [
  // Domain 1 - Fundamentals
  {
    id: 'd1-q1',
    domainId: 'fundamentals',
    question:
      'Which data structure provides O(1) average-case lookup, insertion, and deletion?',
    options: ['Array', 'Linked List', 'Hash Table', 'Binary Search Tree'],
    correctIndex: 2,
    explanation:
      'A hash table (hash map) uses a hash function to compute an index into an array of buckets, giving average O(1) for all three operations. Worst-case is O(n) with poor hash distribution.',
  },
  {
    id: 'd1-q2',
    domainId: 'fundamentals',
    question:
      'In the context of operating systems, what is a context switch?',
    options: [
      'Changing the CPU clock speed',
      'Saving the state of a process so another can run',
      'Switching between user and kernel mode',
      'Moving data between RAM and swap space',
    ],
    correctIndex: 1,
    explanation:
      'A context switch is the process of storing the state (registers, program counter, stack pointer) of the currently running process so that another process can be dispatched to the CPU.',
  },
  {
    id: 'd1-q3',
    domainId: 'fundamentals',
    question:
      'What is the PRIMARY purpose of a version control system like Git?',
    options: [
      'Automatically deploy code to production',
      'Track changes to source code over time and enable collaboration',
      'Compile code into executable binaries',
      'Monitor application performance in production',
    ],
    correctIndex: 1,
    explanation:
      'Version control systems record changes to files over time, allowing multiple developers to work concurrently, revert changes, and maintain a history of the project.',
  },
  {
    id: 'd1-q4',
    domainId: 'fundamentals',
    question:
      'Which time complexity describes an algorithm whose runtime doubles with each additional input element?',
    options: ['O(log n)', 'O(n)', 'O(n²)', 'O(2ⁿ)'],
    correctIndex: 3,
    explanation:
      'Exponential time O(2ⁿ) means the work doubles for each additional input — typical of naive recursive algorithms (e.g., Fibonacci without memoisation) or brute-force subset generation.',
  },
  // Domain 2 - Systems Design
  {
    id: 'd2-q1',
    domainId: 'systems-design',
    question:
      'The CAP theorem states that a distributed system can simultaneously guarantee at most two of which three properties?',
    options: [
      'Consistency, Availability, Partition Tolerance',
      'Confidentiality, Integrity, Availability',
      'Concurrency, Atomicity, Persistence',
      'Coupling, Abstraction, Polymorphism',
    ],
    correctIndex: 0,
    explanation:
      'CAP theorem: in the presence of a network Partition, a system must choose between Consistency (all nodes see the same data) and Availability (every request receives a response).',
  },
  {
    id: 'd2-q2',
    domainId: 'systems-design',
    question:
      'Which architectural pattern is characterised by loosely coupled services that communicate over well-defined APIs, each owning its own data?',
    options: [
      'Monolithic',
      'Layered (n-tier)',
      'Microservices',
      'Client-Server',
    ],
    correctIndex: 2,
    explanation:
      'Microservices decompose an application into independently deployable services, each with its own bounded context and database, communicating via lightweight protocols (HTTP/gRPC/message queues).',
  },
  {
    id: 'd2-q3',
    domainId: 'systems-design',
    question:
      'When designing a RESTful API, which HTTP method should be idempotent and used to update an entire resource?',
    options: ['POST', 'PUT', 'PATCH', 'DELETE'],
    correctIndex: 1,
    explanation:
      'PUT replaces the entire resource at a given URI and is idempotent (multiple identical requests have the same effect). PATCH is for partial updates; POST creates; DELETE removes.',
  },
  {
    id: 'd2-q4',
    domainId: 'systems-design',
    question:
      'In database design, what is the purpose of normalisation?',
    options: [
      'Improve read performance by duplicating data',
      'Reduce redundancy and eliminate update anomalies',
      'Increase the number of indexes for faster queries',
      'Store all data in a single flat table',
    ],
    correctIndex: 1,
    explanation:
      'Normalisation organises data into multiple related tables to minimise redundancy and prevent insert/update/delete anomalies, progressing through normal forms (1NF, 2NF, 3NF, BCNF).',
  },
  // Domain 3 - Networking & Security
  {
    id: 'd3-q1',
    domainId: 'networking-security',
    question:
      'Which protocol operates at the Transport Layer (Layer 4) and provides reliable, ordered, connection-oriented delivery?',
    options: ['IP', 'UDP', 'TCP', 'ICMP'],
    correctIndex: 2,
    explanation:
      'TCP (Transmission Control Protocol) provides reliable, ordered, error-checked delivery of byte streams. IP is Layer 3; UDP is connectionless; ICMP is for control messages.',
  },
  {
    id: 'd3-q2',
    domainId: 'networking-security',
    question:
      'What is the PRIMARY difference between symmetric and asymmetric encryption?',
    options: [
      'Symmetric uses one key; asymmetric uses a key pair (public/private)',
      'Symmetric is faster but only works for small messages',
      'Asymmetric requires a trusted third party for every operation',
      'Symmetric encrypts; asymmetric only signs',
    ],
    correctIndex: 0,
    explanation:
      'Symmetric encryption uses a single shared secret key for both encryption and decryption. Asymmetric uses a mathematically related public/private key pair: one encrypts, the other decrypts.',
  },
  {
    id: 'd3-q3',
    domainId: 'networking-security',
    question:
      'In OAuth 2.0, which grant type is RECOMMENDED for single-page applications (SPAs) and native apps?',
    options: [
      'Resource Owner Password Credentials',
      'Client Credentials',
      'Authorization Code with PKCE',
      'Implicit',
    ],
    correctIndex: 2,
    explanation:
      'Authorization Code with PKCE (Proof Key for Code Exchange) mitigates authorization code interception attacks and is the current best practice for public clients (SPAs, mobile/native apps).',
  },
  {
    id: 'd3-q4',
    domainId: 'networking-security',
    question:
      'Which OWASP Top 10 category covers flaws where untrusted data is sent to an interpreter as part of a command or query?',
    options: [
      'Broken Access Control',
      'Injection',
      'Cryptographic Failures',
      'Insecure Design',
    ],
    correctIndex: 1,
    explanation:
      'Injection (SQLi, NoSQLi, OS command injection, LDAP injection) occurs when untrusted input is concatenated into commands/queries without proper parameterisation or escaping.',
  },
  // Domain 4 - DevOps, Cloud & Observability
  {
    id: 'd4-q1',
    domainId: 'devops-cloud',
    question:
      'What is the key benefit of Infrastructure as Code (IaC)?',
    options: [
      'Eliminates the need for cloud provider consoles',
      'Enables version-controlled, repeatable, auditable infrastructure provisioning',
      'Automatically optimises cloud costs',
      'Replaces the need for monitoring',
    ],
    correctIndex: 1,
    explanation:
      'IaC tools (Terraform, CloudFormation, Pulumi) define infrastructure in declarative code, enabling version control, peer review, automated testing, and consistent environments across dev/staging/prod.',
  },
  {
    id: 'd4-q2',
    domainId: 'devops-cloud',
    question:
      'In Kubernetes, which object ensures a specified number of pod replicas are running at all times?',
    options: ['Pod', 'Service', 'Deployment', 'ConfigMap'],
    correctIndex: 2,
    explanation:
      'A Deployment manages ReplicaSets, which in turn ensure the desired number of Pod replicas are running. It also provides rolling updates and rollbacks.',
  },
  {
    id: 'd4-q3',
    domainId: 'devops-cloud',
    question:
      'What do SLI, SLO, and SLA represent in observability?',
    options: [
      'Service Level Indicator, Service Level Objective, Service Level Agreement',
      'System Latency Index, System Load Objective, System Load Average',
      'Security Level Indicator, Security Lock Objective, Security Lock Agreement',
      'Storage Latency Indicator, Storage Limit Objective, Storage Limit Agreement',
    ],
    correctIndex: 0,
    explanation:
      'SLI = a quantifiable measure (e.g., request latency < 200ms). SLO = target for an SLI (e.g., 99.9% of requests < 200ms over 30 days). SLA = contractual commitment with consequences for breach.',
  },
  {
    id: 'd4-q4',
    domainId: 'devops-cloud',
    question:
      'A blameless postmortem focuses on:',
    options: [
      'Identifying which engineer made the mistake',
      'Understanding systemic factors and improving processes',
      'Assigning disciplinary action to prevent recurrence',
      'Documenting the incident for legal compliance only',
    ],
    correctIndex: 1,
    explanation:
      'Blameless postmortems assume people act in good faith and focus on the conditions, processes, and system design that allowed the incident to occur — fostering psychological safety and continuous improvement.',
  },
];

export function getQuestionsByDomain(domainId: ItelDomainId): ItelQuestion[] {
  return ITEL_QUESTIONS.filter(q => q.domainId === domainId);
}

export function getDomainById(id: ItelDomainId): ItelDomain | undefined {
  return ITEL_DOMAINS.find(d => d.id === id);
}

export const ITEL_TOTAL_QUESTIONS = ITEL_QUESTIONS.length;
export const ITEL_PASS_SCORE = 70;