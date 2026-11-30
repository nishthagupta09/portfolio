// Verified personal, education, project, and experience data for Nishtha Gupta.

export const PERSONAL = {
  name: 'Nishtha Gupta',
  headline: "Hey, I'm Nishtha!",
  tagline: 'Full Stack Developer & Student',
  bio: [
    "Hey! I'm Nishtha Gupta, a 3rd Year Computer Science student who enjoys turning ideas into real-world application and understand the behind the scenes of it.",
    "I'm particularly interested in web development, backend engineering and system design.I like understanding what happens behind the scenes — how systems communicate, how they handle failures, and how individual components come together to create something reliable.",
  ],
  email: 'nishtha.gupta936@gmail.com',
  github: 'https://github.com/nishthagupta09',
  linkedin: 'https://www.linkedin.com/in/nishtha-gupta-09b731326/',
  x: 'https://x.com/nish_codes09',
  resumeUrl: '/resume.pdf',
};

export const EDUCATION = {
  degree: 'B.Tech in Computer Science and Technology',
  university: 'Maharaja Agrasen Institute of Technology',
  location: 'Rohini, Delhi',
  timeline: 'August 2024 – July 2028',
  cgpa: '9.04 / 10',
  cgpaNote: 'Till 4th Semester',
};

export const ABOUT_FOCUS = {
  learningGoals: [
    'System design in Java',
    'Data structures',
    'AI-Integrated applications and their system design',
    'Understanding Docker and its workflow',
  ],
};

export const JOURNEY_MILESTONES = [
  {
    id: 'sopra-steria-internship',
    tag: 'EXPERIENCE // SOFTWARE ENGINEER INTERN',
    period: 'JUNE 2026 – AUGUST 2026',
    title: 'Software Engineer Intern — Sopra Steria',
    accentColor: 'accent-pink',
    description:
      'Worked on full-stack application development using Java, Spring Boot, and React, contributing to backend services and role-specific frontend workflows.',
    bullets: [
      'Designed and integrated 40+ RESTful endpoints supporting Owner and Tenant workflows.',
      'Developed 20+ React components and pages.',
      'Implemented JWT authentication, Spring Security authorization, and Redis-backed OTP verification.',
      'Designed 11 relational MySQL entities, including relationships, constraints, and data-access logic.',
      'Collaborated with senior engineers on architecture, database schema, API design, debugging, and technical documentation.',
      'Used Swagger/OpenAPI for API validation.',
    ],
    tech: [
      'JAVA',
      'SPRING BOOT',
      'REACT',
      'MYSQL',
      'REDIS',
      'SPRING SECURITY',
      'SWAGGER / OPENAPI',
    ],
  },
];

export const CASE_STUDIES = {
  gateflow: {
    tag: 'API GATEWAY // DISTRIBUTED SYSTEMS',
    title: 'GateFlow',
    category: 'API Gateway // Distributed Systems',
    img: '/images/projects/01-gateflow.png',
    desc: 'A custom-built API gateway using Java and Spring Boot that acts as a reverse proxy between clients and backend services. It implements traffic management, resilience, request traceability, idempotency and observability features.',
    stack: [
      'Java 21',
      'Spring Boot',
      'Redis',
      'Prometheus',
      'Grafana',
    ],
    repoUrl: 'https://github.com/nishthagupta09/GateFlow',
    liveUrl: null,
    keyAchievements: [
      'Config-driven reverse proxying with health-aware routing',
      'Weighted 80/10/10 canary routing across 500 requests',
      'Circuit breaker with CLOSED, OPEN, and HALF_OPEN states',
      'Exponential backoff retries with jitter for transient faults',
      'Atomic Redis Lua rate limiting and request tracing',
      'SHA-256 payment idempotency and shadow traffic',
      'Prometheus/Grafana metrics and GitHub Actions CI',
    ],
    tabs: {
      overview: {
        heading: 'SYSTEM ARCHITECTURE & REVERSE PROXY',
        body: 'A custom-built API gateway using Java and Spring Boot that acts as a reverse proxy between clients and backend services. It implements traffic management, resilience, request traceability, idempotency and observability features.',
        bullets: [
          'Reverse proxying with configuration-based dynamic routing',
          'Health-aware routing isolating unhealthy service instances',
          'Atomic Redis Lua token-bucket rate limiting',
        ],
      },
      architecture: {
        heading: 'CANARY ROUTING & RESILIENCE ENGINE',
        body: 'Engineered weighted traffic distribution with circuit breaking and automated fallback policies to ensure continuous upstream availability.',
        bullets: [
          'Validated 80/10/10 canary routing across 500 requests',
          'Circuit breaker states with exponential backoff retries',
          'SHA-256 payment idempotency and shadow traffic mirroring',
        ],
      },
      outcomes: {
        heading: 'ENGINEERING DECISIONS & TRADE-OFFS',
        body: 'Building GateFlow deepened understanding of reverse-proxy architecture, concurrency trade-offs in distributed gateways, and resilient failure modes under partial service outages.',
        bullets: [
          'Evaluated Lua atomic scripts vs application locks for low-latency rate limiting',
          'Tuned circuit breaking state transitions and exponential backoff jitter to prevent thundering herds',
          'Instrumented custom Prometheus counters alongside structured tracing for end-to-end observability',
        ],
      },
    },
  },
  readme: {
    tag: 'AI DEVELOPER TOOL / AI INTEGRATION',
    title: 'Private Repository README Generator',
    category: 'AI Developer Tool',
    img: '/images/projects/02-ai-readme-generator.png',
    desc: 'A developer tool that allows users to authenticate with GitHub, access their repositories, including private repositories, and generate README.md documentation for a selected repository using Google\'s Gemini model.',
    stack: [
      'Java 17',
      'Spring Boot',
      'GitHub OAuth2',
      'Gemini API',
      'Docker',
      'React',
    ],
    liveUrl: 'https://repo-read-me-gen.vercel.app/',
    repoUrl: 'https://github.com/nishthagupta09/PrivateRepoReadMeGen_Frontend',
    keyAchievements: [
      'GitHub OAuth2 login with private repository scopes',
      'Stateless JWT authentication across backend endpoints',
      'Repository tree retrieval via GitHub Contents API',
      'Structured Markdown generation using Gemini 2.5 Flash',
      'React interface with repository selector and one-click copy',
      'Multi-stage Docker backend deployed with React frontend',
    ],
    tabs: {
      overview: {
        heading: 'OAUTH2 AUTHENTICATION & REPO INSPECTION',
        body: 'A developer tool that allows users to authenticate with GitHub, access their repositories, including private repositories, and generate README.md documentation for a selected repository using Google\'s Gemini model.',
        bullets: [
          'GitHub OAuth2 authentication with repo scope delegation',
          'Stateless JWT session management across APIs',
          'Repository file tree inspection via GitHub REST API',
        ],
      },
      architecture: {
        heading: 'GEMINI AI INTEGRATION PIPELINE',
        body: 'Structures multi-language repository context and dependencies into prompt budgets for Gemini 2.5 Flash synthesis.',
        bullets: [
          'Gemini 2.5 Flash prompt synthesis for structured Markdown',
          'React frontend with one-click Markdown copy',
          'Multi-stage Docker build with Render and Vercel hosting',
        ],
      },
      outcomes: {
        heading: 'SECURITY, LLM BUDGETS & CONTAINERIZATION',
        body: 'Gained practical experience implementing OAuth2 delegation for private repository access, prompt budgeting strategies for large codebases, and multi-stage container deployment.',
        bullets: [
          'Engineered stateless JWT session architecture safeguarding OAuth user tokens across API requests',
          'Implemented token-aware AST and file-tree prompt synthesis within Gemini 2.5 context limits',
          'Constructed production multi-stage Docker builds separating Maven compilation from runtime images',
        ],
      },
    },
  },
  retrace: {
    tag: 'AI INCIDENT INVESTIGATION / PROTOTYPE',
    title: 'Retrace',
    category: 'AI Incident Investigation',
    img: '/images/projects/05-retrace.png',
    isHackathonPrototype: true,
    desc: 'An AI-powered incident investigation prototype that connects incidents, services, dependencies, deployments and team ownership through a graph database. An AI investigator queries this connected context, gathers evidence, develops hypotheses and produces structured investigation reports with recommended next steps.',
    stack: [
      'React',
      'Python',
      'FastAPI',
      'Groq API',
      'FalkorDB',
    ],
    liveUrl: 'https://retrace-frontend.onrender.com/',
    repoUrl: 'https://github.com/nishthagupta09/Retrace',
    keyAchievements: [
      'Graph-backed workflow linking incidents, services, and teams',
      'Cypher queries for dependency and blast-radius traversal',
      'Automated incident correlation with recent deployments',
      'AI investigator workflow using Groq tool calling',
      'Structured reports separating evidence from hypotheses',
      'Visual Graph Explorer for system topology inspection',
    ],
    tabs: {
      overview: {
        heading: 'GRAPH-BACKED INCIDENT CONTEXT',
        body: 'An AI-powered incident investigation prototype that connects incidents, services, dependencies, deployments and team ownership through a graph database. An AI investigator queries this connected context, gathers evidence, develops hypotheses and produces structured investigation reports with recommended next steps.',
        bullets: [
          'Hackathon prototype using synthetic infrastructure data',
          'FalkorDB graph modeling services, teams, and releases',
          'Visual Graph Explorer displaying live blast radius',
        ],
      },
      architecture: {
        heading: 'AI INVESTIGATOR & TOOL CALLING',
        body: 'Uses Groq LLM tool calling to execute Cypher queries against the dependency graph, gathering evidence before forming hypotheses.',
        bullets: [
          'Cypher query traversal for upstream dependency analysis',
          'Correlates alerts with recent deployment history',
          'Separates verified evidence from hypotheses needing review',
        ],
      },
      outcomes: {
        heading: 'GRAPH MODELING & LLM TOOL CALLING INVESTIGATIONS',
        body: 'Explored graph data structures for incident investigation, LLM tool execution against connected data, and separating verified telemetry facts from AI hypotheses.',
        bullets: [
          'Optimized Cypher query traversal patterns for dependency topology and blast radius inspection',
          'Implemented structured tool-call error recovery and schema enforcement with Groq LLM',
          'Designed human-in-the-loop report interfaces that clearly distinguish verified evidence from conjectures',
        ],
      },
    },
  },
  roomease: {
    tag: 'PROPERTY DISCOVERY & MANAGEMENT APPLICATION',
    title: 'RoomEase',
    category: 'Property Discovery & Management',
    status: 'UNDER DEVELOPMENT',
    img: '/images/projects/04-roomease.png',
    desc: 'A full-stack PG, hostel and rental property management platform connecting property owners with tenants. Owners can register properties and manage rooms, while tenants can browse available properties and submit applications. The application uses a modular Spring Boot backend and a React frontend.',
    stack: [
      'Java 17',
      'Spring Boot',
      'Spring Mail',
      'Spring Security',
      'Redis',
      'MySQL',
      'Swagger/OpenAPI',
      'React',
    ],
    repoUrl: 'https://github.com/nishthagupta09/RoomEase',
    liveUrl: null,
    metrics: [
      { label: 'STATUS', value: 'In Progress', accent: 'text-accent-amber' },
    ],
    keyAchievements: [
      'Owner and Tenant role-based access control',
      'Email/password login with Redis OTP verification',
      'JWT session handling and protected routes',
      'Owner property registration and room management',
      'Tenant property browsing and application submission',
      'Application status tracking for owners and tenants',
    ],
    tabs: {
      overview: {
        heading: 'ROLE-BASED PROPERTY MANAGEMENT',
        body: 'A full-stack PG, hostel and rental property management platform connecting property owners with tenants. Owners can register properties and manage rooms, while tenants can browse available properties and submit applications. The application uses a modular Spring Boot backend and a React frontend.',
        bullets: [
          'Active development with core auth and listing flows working',
          'Owner and Tenant personas with dedicated portals',
          'Email registration backed by Redis OTP verification',
        ],
      },
      architecture: {
        heading: 'SPRING BOOT MODULAR BACKEND',
        body: 'Structured with clean separation of concerns across authentication, property catalogs, room inventories, and application lifecycles.',
        bullets: [
          'Stateless JWT authentication with Spring Security guards',
          'MySQL relational schema mapped via Spring Data JPA',
          'API endpoints documented with Swagger/OpenAPI',
        ],
      },
      outcomes: {
        heading: 'ROLE-BASED DOMAINS & RELATIONAL DATA INTEGRITY',
        body: 'Mastered clean domain boundary isolation in Spring Boot, transactional consistency across multi-party property applications, and secure authentication flows.',
        bullets: [
          'Architected dual-persona RBAC security design with Spring Security authorization guards',
          'Managed Redis OTP expiration lifecycles and cache invalidation strategies for user verification',
          'Structured normalized relational schemas mapped via Spring Data JPA with index optimization',
        ],
      },
    },
  },
};

export const PROJECTS = [
  { id: 'gateflow', ...CASE_STUDIES.gateflow, image: CASE_STUDIES.gateflow.img, tabName: 'GateFlow' },
  { id: 'readme', ...CASE_STUDIES.readme, image: CASE_STUDIES.readme.img, tabName: 'README Gen' },
  { id: 'retrace', ...CASE_STUDIES.retrace, image: CASE_STUDIES.retrace.img, tabName: 'Retrace' },
  { id: 'roomease', ...CASE_STUDIES.roomease, image: CASE_STUDIES.roomease.img, tabName: 'RoomEase' },
];

export const TECHNOLOGIES = [
  {
    title: 'Languages',
    subtitle: 'CORE SYNTAX',
    icon: 'code',
    iconColor: 'text-accent-pink',
    items: [
      { name: 'Java', color: 'accent-pink' },
      { name: 'Python', color: 'accent-cyan' },
      { name: 'JavaScript', color: 'accent-gold' },
    ],
  },
  {
    title: 'Frameworks',
    subtitle: 'SERVICES & RUNTIME',
    icon: 'dns',
    iconColor: 'text-accent-cyan',
    items: [
      { name: 'Spring Boot', color: 'accent-green' },
      { name: 'Spring Security', color: 'accent-amber' },
      { name: 'React', color: 'accent-cyan' },
      { name: 'Tailwind CSS', color: 'primary' },
      { name: 'FastAPI', color: 'accent-green' },
    ],
  },
  {
    title: 'Databases & Caching',
    subtitle: 'DATA PERSISTENCE',
    icon: 'database',
    iconColor: 'text-accent-amber',
    items: [
      { name: 'MySQL', color: 'accent-cyan' },
      { name: 'Redis', color: 'accent-pink' },
      { name: 'MongoDB', color: 'accent-green' },
    ],
  },
  {
    title: 'Infrastructure & Observability',
    subtitle: 'CONTAINERS & METRICS',
    icon: 'monitoring',
    iconColor: 'text-primary',
    items: [
      { name: 'Docker', color: 'accent-cyan' },
      { name: 'Prometheus', color: 'accent-pink' },
      { name: 'Grafana', color: 'accent-amber' },
    ],
  },
  {
    title: 'Developer Tools',
    subtitle: 'WORKFLOW GEAR',
    icon: 'build',
    iconColor: 'text-accent-green',
    items: [
      { name: 'Git', color: 'accent-pink' },
      { name: 'Maven', color: 'accent-amber' },
      { name: 'Postman', color: 'accent-gold' },
      { name: 'Swagger / OpenAPI', color: 'accent-green' },
    ],
  },
  {
    title: 'Project Technologies',
    subtitle: 'VERIFIED INTEGRATIONS',
    icon: 'hub',
    iconColor: 'text-accent-pink',
    items: [
      { name: 'Gemini API', color: 'accent-pink' },
      { name: 'GitHub OAuth2', color: 'primary' },
      { name: 'GitHub Contents API', color: 'accent-cyan' },
      { name: 'JWT', color: 'accent-amber' },
      { name: 'FalkorDB', color: 'accent-green' },
      { name: 'Render', color: 'accent-cyan' },
      { name: 'Vercel', color: 'on-surface' },
    ],
  },
];
