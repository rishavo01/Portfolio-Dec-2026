/**
 * Structured first-person content for the 12 extended desktop applications.
 * All copy reflects Rishav Singh's real background, interests, and projects
 * without invented dates, client statistics, or unverified claims.
 */

export interface FlightSystemNote {
  id: string;
  code: string;
  name: string;
  area: 'Avionics' | 'Flight Controls' | 'Propulsion' | 'Safety';
  summary: string;
  engineeringAngle: string;
}

export const FLIGHT_DECK_DATA = {
  disclaimer:
    'Personal hobby & engineering curiosity — I am an aviation enthusiast, not a commercial pilot or aspiring airline pilot.',
  intro:
    'Ever since I first looked closely at a modern glass cockpit, aviation has been one of my favorite rabbit holes outside of software. What draws me in is the intersection of human factors, fail-safe systems engineering, and high-reliability operations.',
  systems: [
    {
      id: 'pfd',
      code: 'EFIS / PFD',
      name: 'Primary Flight Display & Glass Cockpits',
      area: 'Avionics',
      summary:
        'Consolidates attitude, airspeed, altitude, vertical speed, and heading into a clean, high-contrast visual hierarchy built to stay legible under stress.',
      engineeringAngle:
        'As a frontend engineer, I love studying cockpit UI ergonomics — every pixel earns its place, color is strictly semantic, and critical state is unmistakable at a glance.',
    },
    {
      id: 'fbw',
      code: 'FBW',
      name: 'Fly-by-Wire Control Laws',
      area: 'Flight Controls',
      summary:
        'Replaces direct mechanical linkages with redundant flight control computers that interpret pilot inputs and enforce flight-envelope protections.',
      engineeringAngle:
        'Triple-redundant computers running dissimilar hardware and software remind me how real fault-tolerant distributed systems are designed when failure is not an option.',
    },
    {
      id: 'fms',
      code: 'FMS / MCDU',
      name: 'Flight Management & Navigation',
      area: 'Avionics',
      summary:
        'Coordinates lateral and vertical flight plans, fuel predictions, performance calculations, and waypoint transitions from departure to approach.',
      engineeringAngle:
        'Reading about SIDs, STARs, and performance-based navigation feels surprisingly close to deterministic state machines and constraint optimization.',
    },
    {
      id: 'turbofan',
      code: 'HBPR',
      name: 'High-Bypass Turbofan Propulsion',
      area: 'Propulsion',
      summary:
        'Generates most thrust through a large front fan driven by a compact high-pressure core, balancing fuel efficiency, noise reduction, and thermal limits.',
      engineeringAngle:
        'Single-crystal turbine blades operating near melting temperatures with FADEC digital engine control is peak mechanical + embedded engineering.',
    },
    {
      id: 'tcas',
      code: 'TCAS / ADS-B',
      name: 'Traffic Collision Avoidance & Telemetry',
      area: 'Safety',
      summary:
        'Broadcasts real-time aircraft state via ADS-B and coordinates resolution advisories directly between nearby transponders to maintain safe separation.',
      engineeringAngle:
        'Tracking live ADS-B telemetry and studying how cockpit checklists + automated warnings work together is a masterclass in safety-critical feedback loops.',
    },
  ] as FlightSystemNote[],
  operationsNotes: [
    'Cockpit checklists & Crew Resource Management (CRM) show how disciplined processes eliminate avoidable human errors.',
    'Aviation incident analyses highlight systemic root causes rather than blame — a mindset I apply directly to production software postmortems.',
    'Instrument approach charts, METAR weather strings, and ATC phraseology prove how structured communication prevents ambiguity.',
  ],
};

export interface VisionPillar {
  id: string;
  horizon: 'Foundation' | 'Engineering' | 'Company' | 'Impact';
  title: string;
  statement: string;
  focusPoints: string[];
}

export const VISION_2030_DATA = {
  headline: 'Building toward 2030 with patience, engineering depth, and real-world impact.',
  lead:
    'I do not want to chase hype cycles. My focus over the next several years is straightforward: deepen my computer engineering fundamentals, build durable software products that solve practical problems in Nepal, grow a real technology company, and earn long-term financial independence through useful work.',
  pillars: [
    {
      id: 'company',
      horizon: 'Company',
      title: 'Build a Successful Technology Company',
      statement:
        'Turn real operational software — starting from the lessons of MeroPharma and Inspired IT Services — into resilient, profitable products that businesses depend on every day.',
      focusPoints: [
        'Focus on retention, reliability, and clear customer value over vanity metrics.',
        'Build systems that stay clean and maintainable as customers and teams scale.',
      ],
    },
    {
      id: 'ce',
      horizon: 'Engineering',
      title: 'Pursue Computer Engineering',
      statement:
        'Pair my practical full-stack software experience with formal computer engineering foundations spanning digital hardware, computer architecture, operating systems, and applied AI.',
      focusPoints: [
        'Understand the entire computing stack — from transistors and silicon up to distributed cloud software.',
        'Bridge rigorous engineering theory with real production shipping habits.',
      ],
    },
    {
      id: 'nepal',
      horizon: 'Impact',
      title: 'Solve Real-World Problems in Nepal',
      statement:
        'Build practical software tailored to how local businesses, pharmacies, schools, and communities in Nepal actually operate — fast, affordable, and dependable even under constrained networks.',
      focusPoints: [
        'Design for real local workflows rather than copying Western SaaS assumptions blindly.',
        'Keep contributing back through programming education and mentorship.',
      ],
    },
    {
      id: 'growth',
      horizon: 'Foundation',
      title: 'Grow as an Engineer & Entrepreneur',
      statement:
        'Compound skills in both technical architecture and business execution — writing better code, talking directly to users, pricing honestly, and learning quickly from mistakes.',
      focusPoints: [
        'Stay close to code and customers simultaneously.',
        'Treat discipline and consistency as long-term competitive advantages.',
      ],
    },
    {
      id: 'independence',
      horizon: 'Foundation',
      title: 'Achieve Financial Independence',
      statement:
        'Build sustainable income streams through products and engineering excellence so future decisions are driven by conviction, curiosity, and meaningful problems rather than short-term pressure.',
      focusPoints: [
        'Reinvest energy into durable skills, ownership, and high-leverage software.',
        'Play long-term games with reliable people.',
      ],
    },
  ] as VisionPillar[],
};

export interface PersonalNoteEntry {
  id: string;
  folder: 'Startups' | 'Engineering' | 'Discipline' | 'Reflections';
  title: string;
  preview: string;
  tag: string;
  paragraphs: string[];
  takeaways: string[];
}

export const PERSONAL_NOTES_DATA: PersonalNoteEntry[] = [
  {
    id: 'shipping-real-software',
    folder: 'Startups',
    title: 'Lessons from Building Real Software',
    preview: 'Users care far less about your tech stack than whether the screen saves them time.',
    tag: 'Product & Startups',
    paragraphs: [
      'When you build software for real operators — like a busy pharmacy counter — every theoretical assumption meets reality immediately. Nobody cares how clever an abstraction is if billing takes two extra clicks or breaks when the internet drops.',
      'Shipping MeroPharma and client systems taught me to watch real users work before designing features. Most great product improvements come from removing friction, simplifying forms, and making common workflows effortless.',
    ],
    takeaways: [
      'Talk to the person using the keyboard every day, not just the person buying the software.',
      'Boring, predictable reliability beats flashy half-finished features every time.',
      'Good defaults eliminate half of all support questions.',
    ],
  },
  {
    id: 'discipline-consistency',
    folder: 'Discipline',
    title: 'On Discipline & Consistency',
    preview: 'Motivation fades after week two; quiet daily execution compounds.',
    tag: 'Habits',
    paragraphs: [
      'Big breakthroughs rarely come from a single heroic all-nighter. Almost everything I am proud of — from shipping production code to teaching students and balancing school — came from showing up consistently on ordinary days.',
      'I built Discipline OS out of a personal need: strip away noisy gamification and focus purely on daily deep work blocks, honest tracking, and keeping promises to myself.',
    ],
    takeaways: [
      'Protect uninterrupted blocks of deep work before checking notifications.',
      'Small daily shipping habits outlast bursts of intense motivation.',
      'Track actions you control, not outcomes you cannot.',
    ],
  },
  {
    id: 'engineering-discoveries',
    folder: 'Engineering',
    title: 'Engineering Discoveries Worth Keeping',
    preview: 'Clean data modeling solves more bugs upfront than any clever frontend workaround.',
    tag: 'Architecture',
    paragraphs: [
      'Spending time with PostgreSQL, Prisma, Docker, and Linux changed how I think about software. When your schema, indexes, and tenant boundaries are modeled cleanly from day one, the entire application layer becomes calmer and easier to reason about.',
      'Understanding what happens beneath abstractions — HTTP headers behind Nginx, container networking in Docker, TypeScript types at API boundaries — turns intimidating bugs into routine debugging.',
    ],
    takeaways: [
      'Model domain invariants in the database, not only in client validation.',
      'Logs, reproducible environments, and clear error messages pay for themselves quickly.',
      'Learn the layer one level below the tool you use every day.',
    ],
  },
  {
    id: 'ideas-failures-lessons',
    folder: 'Reflections',
    title: 'Ideas, Failures & Honest Postmortems',
    preview: 'Over-engineering early and underestimating distribution were my earliest traps.',
    tag: 'Postmortem',
    paragraphs: [
      'Early on, I fell into the classic developer trap of polishing architecture and internal features while delaying real user feedback. Some ideas took twice as long because I tried to build for imaginary future scale before validating today’s workflow.',
      'Every mistake sharpened my judgment: scope tightly, put working software in real hands early, price sustainably, and treat every failure as data rather than identity.',
    ],
    takeaways: [
      'Build the smallest version that solves the real problem cleanly.',
      'Distribution, trust, and onboarding matter just as much as engineering.',
      'Write things down — clear writing exposes fuzzy thinking fast.',
    ],
  },
  {
    id: 'personal-reflections',
    folder: 'Reflections',
    title: 'Building from Nepal',
    preview: 'Geography is no longer an excuse, and local problems deserve world-class craft.',
    tag: 'Perspective',
    paragraphs: [
      'Building from Nepal comes with real constraints — payments, infrastructure quirks, market education — but it also gives a clear view of problems worth solving. Software used locally should have the same speed, design care, and engineering rigor as the best global tools.',
    ],
    takeaways: [
      'Constraints force creativity and pragmatic engineering.',
      'World-class craft is a standard you choose, not a zip code.',
    ],
  },
];

export interface LabTrack {
  id: string;
  code: string;
  title: string;
  status: 'Core Focus' | 'Exploring' | 'Hands-On';
  summary: string;
  topics: string[];
}

export const ENGINEERING_LAB_DATA = {
  intro:
    'A personal technical notebook bridging software engineering with computer engineering, hardware, semiconductors, and practical artificial intelligence.',
  tracks: [
    {
      id: 'ce',
      code: 'LAB-01',
      title: 'Computer Engineering',
      status: 'Core Focus',
      summary:
        'Preparing for formal study in computer engineering — understanding how instruction sets, memory hierarchies, operating systems, and networked hardware come together.',
      topics: [
        'Digital logic & combinational/sequential circuits',
        'CPU architecture, pipelining & cache hierarchies',
        'Operating systems, processes & low-level memory',
        'Hardware-software co-design',
      ],
    },
    {
      id: 'semiconductors',
      code: 'LAB-02',
      title: 'Semiconductor Technology',
      status: 'Exploring',
      summary:
        'Fascinated by how modern chips are physically manufactured and scaled — from MOSFET physics and lithography to packaging, yield, and specialized accelerators.',
      topics: [
        'Transistor fundamentals & CMOS scaling trade-offs',
        'Photolithography & modern fabrication pipelines',
        'Chiplets, advanced packaging & interconnect bottlenecks',
        'Energy efficiency & thermal limits in modern silicon',
      ],
    },
    {
      id: 'hardware',
      code: 'LAB-03',
      title: 'Computer Hardware & Electronics',
      status: 'Hands-On',
      summary:
        'Exploring practical circuits, microcontrollers, sensors, and embedded interfaces to connect physical electronics with software systems.',
      topics: [
        'Circuit fundamentals, power regulation & signal integrity',
        'Microcontroller prototyping & serial communication',
        'Measuring & visualizing sensor telemetry',
      ],
    },
    {
      id: 'ai',
      code: 'LAB-04',
      title: 'Artificial Intelligence',
      status: 'Exploring',
      summary:
        'Studying practical, grounded machine learning — focusing on forecasting, structured data modeling, and real decision-support tools rather than hype.',
      topics: [
        'Time-series forecasting for real inventory workflows',
        'Data preparation, feature engineering & model evaluation',
        'Integrating inference cleanly into web applications',
      ],
    },
    {
      id: 'experimental',
      code: 'LAB-05',
      title: 'Experimental Engineering Projects',
      status: 'Hands-On',
      summary:
        'Small focused builds — physics simulators, calculators, scientific utilities, and desktop interface experiments — designed to test ideas quickly from first principles.',
      topics: [
        'Numerical physics & kinematic motion simulation',
        'Domain-specific calculators (stoichiometry & complex analysis)',
        'Interactive architecture & OS-inspired UI engineering',
      ],
    },
  ] as LabTrack[],
  stackLayers: [
    { level: 'L4', name: 'Applied AI & SaaS', note: 'Forecasting models, multi-tenant web applications, user interfaces' },
    { level: 'L3', name: 'Systems & Runtime', note: 'Linux, Docker containers, PostgreSQL storage engines, networking' },
    { level: 'L2', name: 'Architecture & ISA', note: 'Instruction pipelines, caches, memory controllers, buses' },
    { level: 'L1', name: 'Digital Logic & Electronics', note: 'Logic gates, flip-flops, timing, embedded microcontrollers' },
    { level: 'L0', name: 'Semiconductor Physics', note: 'Silicon wafers, CMOS transistors, lithography, thermal limits' },
  ],
};

export interface ArchNode {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  w: number;
  h: number;
  summary: string;
  details: string[];
}

export const SYSTEM_DESIGN_DATA = {
  intro:
    'Architectural notes from building MeroPharma and production web services — focused on clean tenant isolation, predictable database access, authentication boundaries, and reproducible Docker deployments. All examples are conceptual and omit private infrastructure details.',
  nodes: [
    {
      id: 'client',
      label: 'Client Applications',
      sublabel: 'React · TypeScript · Vite',
      x: 16,
      y: 34,
      w: 158,
      h: 64,
      summary:
        'Responsive SPA built for fast pharmacy workflows, billing screens, inventory lookups, and real-time status updates.',
      details: [
        'Typed API contracts keep frontend forms and backend payloads aligned.',
        'Optimistic feedback and clean keyboard flows speed up daily counter tasks.',
        'Realtime updates subscribe over Socket.IO for live inventory and notifications.',
      ],
    },
    {
      id: 'nginx',
      label: 'Edge / Reverse Proxy',
      sublabel: 'Nginx · TLS · Routing',
      x: 242,
      y: 34,
      w: 158,
      h: 64,
      summary:
        'Terminates HTTPS, serves static frontend bundles efficiently, handles WebSocket upgrades, and forwards API traffic cleanly.',
      details: [
        'Separates static asset delivery from Node.js API request handling.',
        'Applies request limits, gzip/brotli compression, and security headers.',
        'Cleanly proxies both REST endpoints and persistent Socket.IO connections.',
      ],
    },
    {
      id: 'api',
      label: 'Application Server',
      sublabel: 'Node.js · Express · Socket.IO',
      x: 468,
      y: 34,
      w: 168,
      h: 64,
      summary:
        'Modular REST API and event layer encapsulating business rules for prescriptions, billing, stock batches, and alerts.',
      details: [
        'Structured route -> controller -> service layering keeps domain logic testable.',
        'Centralized validation and error handling return consistent API responses.',
        'Socket.IO rooms are scoped strictly per tenant organization.',
      ],
    },
    {
      id: 'auth',
      label: 'Auth & Tenant Guard',
      sublabel: 'AuthN · RBAC · Isolation',
      x: 242,
      y: 150,
      w: 158,
      h: 64,
      summary:
        'Verifies caller identity, resolves organization context, and enforces role-based permissions before any data query executes.',
      details: [
        'Every protected request resolves tenant identity from verified session/token claims, never trusting raw client tenant IDs.',
        'Role checks separate pharmacy owners, staff operators, and administrative actions.',
        'Defense-in-depth guards prevent cross-tenant data leakage.',
      ],
    },
    {
      id: 'db',
      label: 'Relational Data Layer',
      sublabel: 'Prisma ORM · PostgreSQL',
      x: 468,
      y: 150,
      w: 168,
      h: 64,
      summary:
        'Tenant-scoped relational schema with transactional guarantees for stock adjustments, invoices, batch expiries, and audit trails.',
      details: [
        'Composite indexes keyed by tenant identifier keep queries fast across organizations.',
        'ACID transactions ensure inventory deductions and sales records never drift out of sync.',
        'Schema migrations are version-controlled through Prisma.',
      ],
    },
    {
      id: 'infra',
      label: 'Containerized Runtime',
      sublabel: 'Linux · Docker Compose',
      x: 16,
      y: 150,
      w: 158,
      h: 64,
      summary:
        'Reproducible Linux container setup isolating the proxy, API service, and database with controlled volumes and automated restarts.',
      details: [
        'Consistent development-to-production parity through container definitions.',
        'Database sits on an internal Docker network rather than being exposed publicly.',
        'Environment configuration stays strictly separated from source code.',
      ],
    },
  ] as ArchNode[],
  topics: [
    {
      id: 'multitenant',
      title: 'Multi-Tenant SaaS',
      points: [
        'Shared-database, tenant-scoped architecture keeps operational overhead lean while enforcing strict tenant ID scoping on every query.',
        'Tenant context is attached in authentication middleware and propagated down to data-access helpers.',
      ],
    },
    {
      id: 'database',
      title: 'Database Architecture',
      points: [
        'Normalized PostgreSQL schema with explicit foreign keys, constraints, and composite indexes for high-frequency lookups.',
        'Transactional writes protect critical inventory and invoice consistency.',
      ],
    },
    {
      id: 'authz',
      title: 'Auth & Authorization',
      points: [
        'Separates authentication (who you are) from role-based authorization (what actions you can perform inside a specific pharmacy workspace).',
        'Secrets and signing keys remain strictly environment-injected and never hardcoded.',
      ],
    },
    {
      id: 'api',
      title: 'API & Realtime Design',
      points: [
        'Predictable resource-oriented REST endpoints paired with Socket.IO channels for immediate multi-terminal updates.',
        'Input validation at boundaries keeps malformed payloads out of domain services.',
      ],
    },
    {
      id: 'docker',
      title: 'Docker Infrastructure',
      points: [
        'Linux host running isolated containers for reverse proxy, backend service, and PostgreSQL with persistent data volumes.',
        'Predictable container builds simplify rollouts, rollbacks, and local onboarding.',
      ],
    },
  ],
};

export interface TechStackCategory {
  id: string;
  name: string;
  summary: string;
  items: { name: string; usage: string }[];
}

export const TECH_STACK_DATA: TechStackCategory[] = [
  {
    id: 'frontend',
    name: 'Frontend',
    summary: 'Building fast, responsive, type-safe user interfaces.',
    items: [
      { name: 'React', usage: 'Component architecture for interactive SaaS dashboards, apps, and this desktop portfolio.' },
      { name: 'TypeScript', usage: 'End-to-end static typing across UI state, domain models, and API contracts.' },
      { name: 'Vite', usage: 'Instant dev server HMR and lean, code-split production builds.' },
      { name: 'Tailwind CSS', usage: 'Consistent spacing, responsive layout precision, and maintainable styling.' },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    summary: 'Structured server logic, APIs, and business workflows.',
    items: [
      { name: 'Node.js', usage: 'Server runtime for web APIs, real-time services, and developer tooling.' },
      { name: 'Express', usage: 'Clean HTTP routing, middleware pipelines, authentication guards, and REST services.' },
    ],
  },
  {
    id: 'database',
    name: 'Database',
    summary: 'Relational modeling, data integrity, and typed queries.',
    items: [
      { name: 'PostgreSQL', usage: 'Primary relational database for multi-tenant SaaS data, transactions, and indexed search.' },
      { name: 'Prisma', usage: 'Type-safe ORM, declarative schema modeling, and repeatable database migrations.' },
    ],
  },
  {
    id: 'infrastructure',
    name: 'Infrastructure',
    summary: 'Containerized deployments and reliable Linux hosting.',
    items: [
      { name: 'Linux', usage: 'Server administration, shell scripting, process monitoring, and daily environment workflows.' },
      { name: 'Docker', usage: 'Containerizing services for consistent development and production deployments.' },
      { name: 'Nginx', usage: 'Reverse proxy, TLS termination, static file serving, and WebSocket forwarding.' },
    ],
  },
  {
    id: 'communication',
    name: 'Communication',
    summary: 'Client-server protocols and live state synchronization.',
    items: [
      { name: 'REST APIs', usage: 'Resource-oriented HTTP APIs with clear status codes, validation, and pagination.' },
      { name: 'Socket.IO', usage: 'Bi-directional real-time events for instant multi-user updates across sessions.' },
    ],
  },
  {
    id: 'development',
    name: 'Development',
    summary: 'Version control, collaboration, and shipping discipline.',
    items: [
      { name: 'Git', usage: 'Clean commit history, branching workflows, and safe iteration.' },
      { name: 'GitHub', usage: 'Source hosting, open-source releases, issue tracking, and team code reviews.' },
    ],
  },
];

export interface ExperimentItem {
  id: string;
  title: string;
  domain: 'Web Application' | 'Systems / Inventory' | 'Chemistry Utility' | 'Physics Simulation' | 'Mathematics';
  summary: string;
  details: string;
  concepts: string[];
  widget?: 'mole' | 'projectile' | 'complex';
}

export const EXPERIMENTS_DATA: ExperimentItem[] = [
  {
    id: 'hospital-booking',
    title: 'Hospital Appointment Booking System',
    domain: 'Web Application',
    summary:
      'An academic web application designed to streamline patient appointment scheduling, doctor availability lookup, and booking management.',
    details:
      'Built to model real clinic scheduling constraints — preventing double-booked time slots, organizing department rosters, and keeping booking flows simple for patients and reception staff.',
    concepts: ['Scheduling Logic', 'Relational Data Modeling', 'Role Workflows', 'Form Validation'],
  },
  {
    id: 'chemical-inventory',
    title: 'Chemical Inventory System',
    domain: 'Systems / Inventory',
    summary:
      'A laboratory stock-tracking utility built to log chemical reagents, quantities, storage notes, and low-stock visibility.',
    details:
      'Focused on practical lab organization: tracking stock entries and usage adjustments clearly so school or academic labs avoid missing supplies or mislabeled records.',
    concepts: ['Inventory Ledger', 'CRUD Architecture', 'Search & Filtering', 'Data Integrity'],
  },
  {
    id: 'mole-calculator',
    title: 'Mole Calculator',
    domain: 'Chemistry Utility',
    summary:
      'An interactive stoichiometry helper for converting between sample mass, molar mass, moles, and particle count using Avogadro’s constant.',
    details:
      'Created while studying NEB Science chemistry to make repetitive mole-concept calculations fast, transparent, and verifiable step-by-step.',
    concepts: ['Stoichiometry', 'Avogadro Constant', 'Unit Conversion', 'Interactive UI'],
    widget: 'mole',
  },
  {
    id: 'projectile-motion',
    title: 'Projectile Motion Simulator',
    domain: 'Physics Simulation',
    summary:
      'A visual 2D kinematics simulator plotting parabolic flight paths, time of flight, peak height, and horizontal range from launch speed and angle.',
    details:
      'Built to turn textbook kinematics equations into something tactile — adjusting launch angle and initial velocity lets you immediately feel why 45° maximizes range in ideal motion.',
    concepts: ['2D Kinematics', 'Parametric Curves', 'SVG Visualization', 'Real-Time Controls'],
    widget: 'projectile',
  },
  {
    id: 'complex-calculator',
    title: 'Complex Number Calculator',
    domain: 'Mathematics',
    summary:
      'A computational tool supporting arithmetic operations, conjugates, modulus, and argument calculations on complex numbers (a + bi).',
    details:
      'Built to reinforce complex analysis concepts from coursework by showing both rectangular (a + bi) and polar-magnitude properties cleanly.',
    concepts: ['Complex Algebra', 'Argand Plane', 'Modulus & Argument', 'Pure Functions'],
    widget: 'complex',
  },
];

export interface ResearchItem {
  id: string;
  title: string;
  status: 'Proposed Project' | 'Active Study Interest';
  domain: string;
  summary: string;
  questions: string[];
}

export const RESEARCH_DATA = {
  integrityNote:
    'Academic transparency: All items below represent my active research interests, coursework explorations, and proposed projects — not completed or peer-reviewed published papers.',
  items: [
    {
      id: 'ml-pharmacy',
      title: 'Machine Learning for Pharmacy Demand Forecasting',
      status: 'Proposed Project',
      domain: 'Applied Machine Learning · Healthcare Operations',
      summary:
        'Inspired directly by building MeroPharma: exploring practical time-series forecasting methods to help local pharmacies anticipate seasonal medicine demand, reduce stockouts, and minimize expiry waste.',
      questions: [
        'How well do lightweight forecasting models perform on sparse, noisy sales histories typical of small independent pharmacies?',
        'How can seasonality and expiry-batch constraints be combined into clear reorder suggestions for operators?',
      ],
    },
    {
      id: 'semiconductor-tech',
      title: 'Semiconductor Technology & Modern Silicon Scaling',
      status: 'Active Study Interest',
      domain: 'Hardware · Microelectronics',
      summary:
        'Studying how transistor architecture, lithography advances, and modern packaging techniques sustain computing performance as traditional geometric scaling slows.',
      questions: [
        'How do architectural choices like specialized accelerators and chiplet packaging offset physical power/thermal limits?',
        'Where do hardware bottlenecks directly shape how software and AI workloads are written?',
      ],
    },
    {
      id: 'computer-engineering',
      title: 'Computer Engineering & Systems Architecture',
      status: 'Active Study Interest',
      domain: 'Computer Engineering',
      summary:
        'Preparing for undergraduate computer engineering study with a focus on digital systems, computer architecture, operating systems, and reliable hardware-software interfaces.',
      questions: [
        'How can end-to-end understanding of memory hierarchies and OS internals guide more efficient application architectures?',
      ],
    },
    {
      id: 'practical-ai',
      title: 'Practical Applications of Artificial Intelligence',
      status: 'Active Study Interest',
      domain: 'Applied Artificial Intelligence',
      summary:
        'Exploring grounded, domain-specific applications of AI — decision support, educational tools, and operational automation — where accuracy, latency, and usability matter more than novelty.',
      questions: [
        'How do we evaluate AI features rigorously so they reliably assist real users instead of introducing brittle failure modes?',
      ],
    },
  ] as ResearchItem[],
};

export interface FounderEntry {
  id: string;
  chapter: string;
  tag: string;
  title: string;
  body: string[];
  lesson: string;
}

export const FOUNDER_LOG_DATA = {
  masthead: 'FOUNDER LOG',
  subtitle: 'Chronological notes on building software products and operating businesses in Nepal.',
  entries: [
    {
      id: 'chapter-01',
      chapter: 'Entry 01',
      tag: 'Origins',
      title: 'Co-Founding Inspired IT Services',
      body: [
        'Before building standalone SaaS products, co-founding Inspired IT Services gave me direct exposure to client work, scoping requirements, leading engineering delivery, and owning deadlines end to end.',
        'Working with real stakeholders forced me to look beyond just writing code — communication, project planning, reliability, and earning trust became daily habits.',
      ],
      lesson: 'Delivering consistently for real clients teaches execution speed that solo side projects rarely replicate.',
    },
    {
      id: 'chapter-02',
      chapter: 'Entry 02',
      tag: 'Product',
      title: 'Founding MeroPharma — Pharmacy Management SaaS',
      body: [
        'Seeing how local pharmacies struggle with fragmented inventory tracking, expiry management, and slow manual billing led me to start MeroPharma — a focused pharmacy management SaaS designed specifically around real-world counter workflows.',
        'Architecting it as a multi-tenant platform with React, TypeScript, Node.js, PostgreSQL, Prisma, and Docker pushed my system design skills far deeper than toy projects ever could.',
      ],
      lesson: 'Real domain software is won in the edge cases — batch expiries, fast billing keyboards, and rock-solid inventory math.',
    },
    {
      id: 'chapter-03',
      chapter: 'Entry 03',
      tag: 'Validation',
      title: 'Acquiring Paying Customers',
      body: [
        'Moving from "cool demo" to software that businesses actually pay for changes everything. When a customer pays for your product, every bug report is urgent, every feature request must be weighed carefully, and uptime becomes personal.',
        'Acquiring paying customers taught me to listen closely during demos, price transparently, and focus on clear daily ROI for the operator.',
      ],
      lesson: 'A single paying customer using your software every day gives clearer product signal than a hundred polite compliments.',
    },
    {
      id: 'chapter-04',
      chapter: 'Entry 04',
      tag: 'Operations',
      title: 'Building & Operating in Nepal',
      body: [
        'Building a software business in Nepal requires pragmatism: designing interfaces that stay fast on variable connections, onboarding non-technical staff patiently, and balancing product development with hands-on customer support.',
        'It also reinforced why I want to keep building here — solving practical operational problems for local businesses creates immediate, tangible impact.',
      ],
      lesson: 'Empathy for the local operator + disciplined engineering is an underrated moat.',
    },
  ] as FounderEntry[],
};

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  status: 'Current' | 'Former' | 'Ongoing';
  summary: string;
  highlights: string[];
}

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'meropharma-exp',
    role: 'Founder & Developer',
    organization: 'MeroPharma',
    status: 'Current',
    summary:
      'Founded and engineered a real-world multi-tenant pharmacy management SaaS focused on inventory accuracy, billing speed, and operational clarity.',
    highlights: [
      'Designed and built the full-stack platform with React, TypeScript, Node.js, Express, PostgreSQL, Prisma, and Docker.',
      'Handled product direction, customer onboarding, and iterative workflow improvements with real pharmacy operators.',
    ],
  },
  {
    id: 'inspired-it-exp',
    role: 'Co-founder & Project Lead',
    organization: 'Inspired IT Services',
    status: 'Current',
    summary:
      'Co-founded a software and IT services initiative delivering tailored web applications and technical solutions for clients.',
    highlights: [
      'Led technical planning, architecture decisions, and end-to-end delivery across client projects.',
      'Coordinated directly with stakeholders to translate business needs into reliable web software.',
    ],
  },
  {
    id: 'deerwalk-intern',
    role: 'Software Development Intern',
    organization: 'Deerwalk',
    status: 'Former',
    summary:
      'Gained hands-on professional engineering experience contributing inside a structured software development environment.',
    highlights: [
      'Practiced real-world team workflows, code reviews, debugging, and disciplined software engineering standards.',
      'Strengthened foundational full-stack development and collaborative problem-solving skills.',
    ],
  },
  {
    id: 'apc-president',
    role: 'President',
    organization: 'Advanced Programming Club',
    status: 'Former',
    summary:
      'Led the student programming community, organizing technical sessions, coding practice, and peer-led learning initiatives.',
    highlights: [
      'Guided fellow students in problem-solving, software fundamentals, and collaborative project building.',
      'Helped organize club programming events and foster an active builder culture.',
    ],
  },
  {
    id: 'mentor-instructor',
    role: 'Programming Mentor & Instructor',
    organization: 'Community & Student Initiatives',
    status: 'Ongoing',
    summary:
      'Dedicated 120+ hours to teaching web development and mentoring aspiring young developers, including outreach in rural communities.',
    highlights: [
      'Taught practical HTML, CSS, JavaScript, and web fundamentals from scratch.',
      'Supported beginners through hands-on workshops, debugging sessions, and hackathon preparation.',
    ],
  },
];

export const BEYOND_CODE_DATA = {
  headline: '120+ hours of teaching, mentoring, and community building.',
  intro:
    'Writing software is only half the story. Some of the most meaningful work I have done has been helping other students take their first steps in programming — especially outside major tech hubs.',
  pillars: [
    {
      title: '120+ Hours of Programming Education & Mentoring',
      detail:
        'Spent over 120 hours leading structured coding sessions, 1-on-1 mentoring, and practical debugging workshops to help students move from zero experience to building their own working web projects.',
    },
    {
      title: 'Teaching Web Development in Rural Communities',
      detail:
        'Brought practical web development instruction to students in rural areas — focusing on accessible fundamentals, hands-on exercises, and showing students that they can build real software regardless of location.',
    },
    {
      title: 'Supporting Young Developers',
      detail:
        'Mentored peers and junior builders on Git workflows, breaking down intimidating problems, building confidence in reading documentation, and finishing what they start.',
    },
    {
      title: 'Hackathon Organization & Leadership',
      detail:
        'Helped organize and lead student hackathons and coding events — creating spaces where students collaborate under tight timelines, pitch ideas, and ship working prototypes.',
    },
    {
      title: 'Community Involvement',
      detail:
        'Active contributor to student developer communities through club leadership, technical workshops, and peer mentorship.',
    },
  ],
};

export const EDUCATION_DATA = {
  currentTrack: 'NEB Science — Class of 2026',
  nextDirection: 'Pursuing Computer Engineering',
  schools: [
    {
      name: 'Deerwalk Sifal School',
      program: 'NEB Science — Class of 2026',
      status: 'High School',
      highlights: [
        'Pursued Science stream with strong focus on computer science, physics, mathematics, and chemistry.',
        'Awarded Best Coding & Computer Science Student.',
        'Served as President of the Advanced Programming Club and built academic projects across web apps, physics simulation, and scientific utilities.',
      ],
    },
    {
      name: 'National Ideal Boarding School',
      program: 'Secondary School Foundation',
      status: 'Earlier Education',
      highlights: [
        'Built strong academic foundations and early curiosity for computers, problem-solving, and technology.',
      ],
    },
  ],
  honors: [
    {
      title: 'Best Coding & Computer Science Student',
      detail: 'Recognized for excellence in programming, computer science coursework, and technical initiative.',
    },
  ],
  futureGoal:
    'Planning to pursue an undergraduate degree in Computer Engineering to combine my practical experience building software and startups with deeper foundations in hardware, semiconductors, operating systems, and applied AI.',
};
