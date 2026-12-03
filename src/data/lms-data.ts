export interface CourseModule {
  title: string;
  duration: string;
  lessons: {
    title: string;
    duration: string;
    preview?: boolean;
  }[];
}

export interface Course {
  slug: string;
  title: string;
  subtitle: string;
  category: "Development" | "UI/UX Design" | "Data & AI" | "Business" | "Cloud & DevOps";
  level: "Beginner" | "Intermediate" | "Advanced";
  rating: number;
  reviewsCount: number;
  studentsCount: string;
  duration: string;
  lessonsCount: number;
  price: number;
  originalPrice: number;
  badge?: string;
  accentBg: string;
  instructor: {
    name: string;
    role: string;
    initials: string;
    bio: string;
  };
  description: string;
  highlights: string[];
  syllabus: CourseModule[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Learning Science" | "Product Design" | "Engineering" | "Career Growth";
  publishedAt: string;
  readTime: string;
  featured?: boolean;
  coverBg: string;
  author: {
    name: string;
    role: string;
    initials: string;
  };
  sections: {
    heading: string;
    body: string[];
  }[];
  takeaways: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
  accentBg: string;
}

export const HERO_STATS = [
  { id: "learners", value: 21, suffix: "k+", label: "Happy Learner", icon: "smile" as const },
  { id: "awards", value: 72, suffix: "+", label: "Winning Awards", icon: "award" as const },
  { id: "courses", value: 218, suffix: "+", label: "Online Courses", icon: "video" as const },
  { id: "support", value: 24, suffix: "/7", label: "Live Support", icon: "headset" as const },
];

export const STUDENT_AVATARS = [
  { initials: "AM", name: "Aarav Mehta", bg: "#0066CC", lightText: true },
  { initials: "SL", name: "Sophia Lin", bg: "#122442", lightText: true },
  { initials: "DK", name: "Daniel Kim", bg: "#F66A06", lightText: true },
  { initials: "PR", name: "Priya Rao", bg: "#D9E9FB" },
];

export const COURSES: Course[] = [
  {
    slug: "full-stack-nextjs-architecture",
    title: "Full-Stack Next.js & Motion Architecture",
    subtitle: "Build production web apps with React Server Components, App Router, and fluid Motion choreography.",
    category: "Development",
    level: "Intermediate",
    rating: 4.9,
    reviewsCount: 428,
    studentsCount: "6.4k",
    duration: "18h 40m",
    lessonsCount: 64,
    price: 89,
    originalPrice: 149,
    badge: "Bestseller",
    accentBg: "#E6F1FC",
    instructor: {
      name: "Elena Vance",
      role: "Principal Frontend Architect",
      initials: "EV",
      bio: "Former staff engineer leading design systems and high-traffic Next.js storefronts across Europe and North America.",
    },
    description:
      "Go beyond basic tutorials and learn how modern product teams architect resilient full-stack Next.js applications. You will master streaming server components, type-safe mutations, edge caching, and accessible micro-interactions powered by Motion.",
    highlights: [
      "Architect scalable App Router layouts with Server & Client boundaries",
      "Choreograph shared-element transitions and scroll-linked Motion animations",
      "Implement end-to-end authentication, RBAC, and optimistic UI updates",
      "Deploy production-ready builds with Lighthouse 99 performance",
    ],
    syllabus: [
      {
        title: "Module 1: Modern App Router Foundations",
        duration: "3h 20m",
        lessons: [
          { title: "Mental Model of Server vs Client Components", duration: "18:40", preview: true },
          { title: "Nested Layouts, Loading Boundaries & Streaming", duration: "24:15", preview: true },
          { title: "Data Caching & Revalidation Patterns", duration: "29:10" },
        ],
      },
      {
        title: "Module 2: Motion & Interactive UI Systems",
        duration: "4h 50m",
        lessons: [
          { title: "Spring Physics & Layout Animations with layoutId", duration: "26:30" },
          { title: "Scroll-Linked Progress & Viewport Reveals", duration: "22:45" },
          { title: "Accessible Reduced Motion Choreography", duration: "19:20" },
        ],
      },
      {
        title: "Module 3: Full-Stack Persistence & Auth",
        duration: "5h 15m",
        lessons: [
          { title: "Server Actions with Zod Validation", duration: "31:00" },
          { title: "Session Security & Protected Route Middleware", duration: "28:15" },
          { title: "Optimistic Cart & Enrollment Flows", duration: "25:40" },
        ],
      },
      {
        title: "Module 4: Capstone Launch & Telemetry",
        duration: "5h 15m",
        lessons: [
          { title: "Core Web Vitals Profiling & Bundle Splitting", duration: "27:50" },
          { title: "Automated Testing with Playwright", duration: "34:10" },
        ],
      },
    ],
  },
  {
    slug: "product-ui-design-systems",
    title: "Product Design & Scalable UI Systems",
    subtitle: "Craft expressive interfaces, design tokens, typography hierarchies, and interactive Figma prototypes.",
    category: "UI/UX Design",
    level: "Beginner",
    rating: 4.9,
    reviewsCount: 312,
    studentsCount: "5.1k",
    duration: "14h 15m",
    lessonsCount: 48,
    price: 74,
    originalPrice: 129,
    badge: "Top Rated",
    accentBg: "#FFF1E6",
    instructor: {
      name: "Marcus Thorne",
      role: "Head of Product Design",
      initials: "MT",
      bio: "12 years shaping flagship consumer learning products, brand systems, and accessible multi-platform UI kits.",
    },
    description:
      "Learn the craft behind warm, human-centered digital products. From grid systems and color contrast math to multi-brand Figma token pipelines, this course bridges visual polish with developer handoff.",
    highlights: [
      "Design cohesive color palettes, glassmorphic layers, and editorial grids",
      "Build variable-driven Figma component libraries from scratch",
      "Run structured usability critiques and micro-copy audits",
      "Deliver pixel-accurate specs and motion curves to engineering",
    ],
    syllabus: [
      {
        title: "Module 1: Visual Hierarchy & Editorial Grids",
        duration: "3h 10m",
        lessons: [
          { title: "Rhythm, Whitespace & Typographic Contrast", duration: "21:10", preview: true },
          { title: "Balancing Warm Neutrals with High-Ink Accents", duration: "19:45" },
        ],
      },
      {
        title: "Module 2: Tokenized Component Libraries",
        duration: "5h 30m",
        lessons: [
          { title: "Semantic Color, Radius & Elevation Tokens", duration: "28:00" },
          { title: "Responsive Auto-Layout Patterns", duration: "32:15" },
        ],
      },
      {
        title: "Module 3: Prototyping & Motion Specs",
        duration: "5h 35m",
        lessons: [
          { title: "Timing Curves & Stateful Component Transitions", duration: "24:30" },
          { title: "Portfolio Case Study Capstone", duration: "38:00" },
        ],
      },
    ],
  },
  {
    slug: "applied-ai-product-engineering",
    title: "Applied AI & LLM Product Engineering",
    subtitle: "Design retrieval pipelines, structured tool-calling agents, evaluations, and streaming UX.",
    category: "Data & AI",
    level: "Advanced",
    rating: 4.8,
    reviewsCount: 276,
    studentsCount: "4.3k",
    duration: "21h 10m",
    lessonsCount: 72,
    price: 109,
    originalPrice: 179,
    badge: "New Cohort",
    accentBg: "#E8EFFD",
    instructor: {
      name: "Dr. Priya Nair",
      role: "Applied AI Lead",
      initials: "PN",
      bio: "PhD in Computational Linguistics with 8+ years shipping enterprise search, tutor bots, and multimodal workflows.",
    },
    description:
      "Move past toy prompt wrappers and ship dependable AI-powered features. Learn vector retrieval, hybrid ranking, deterministic JSON schemas, latency optimization, and automated eval suites.",
    highlights: [
      "Build hybrid semantic + keyword retrieval pipelines with citations",
      "Implement streaming responses and safe tool-execution boundaries",
      "Measure hallucination rates with automated evaluation harnesses",
      "Design transparent, human-in-the-loop AI interfaces",
    ],
    syllabus: [
      {
        title: "Module 1: Foundations of Structured Generation",
        duration: "4h 40m",
        lessons: [
          { title: "Prompt Contracts & Deterministic Schemas", duration: "23:15", preview: true },
          { title: "Streaming Tokens & Latency Budgets", duration: "26:50" },
        ],
      },
      {
        title: "Module 2: Retrieval & Grounded Knowledge",
        duration: "8h 15m",
        lessons: [
          { title: "Chunking Strategies for Course & PDF Corpora", duration: "31:40" },
          { title: "Reranking & Citation Verification", duration: "29:20" },
        ],
      },
      {
        title: "Module 3: Evaluations & Production Guardrails",
        duration: "8h 15m",
        lessons: [
          { title: "Building Golden Eval Datasets", duration: "34:10" },
          { title: "Cost Telemetry & Fallback Routing", duration: "27:05" },
        ],
      },
    ],
  },
  {
    slug: "product-strategy-growth-analytics",
    title: "Product Strategy & Growth Analytics",
    subtitle: "Turn cohort retention data, funnel telemetry, and pricing experiments into compounding growth.",
    category: "Business",
    level: "Intermediate",
    rating: 4.8,
    reviewsCount: 194,
    studentsCount: "3.7k",
    duration: "12h 30m",
    lessonsCount: 40,
    price: 69,
    originalPrice: 119,
    accentBg: "#E5F5FA",
    instructor: {
      name: "Julian Brooks",
      role: "VP of Product Strategy",
      initials: "JB",
      bio: "Advised 30+ SaaS and EdTech startups on activation loops, subscription pricing, and B2B expansion.",
    },
    description:
      "Master the analytical toolkit used by top product leaders. Learn how to define north-star metrics, structure A/B tests with statistical rigor, and communicate strategy crisply to executives.",
    highlights: [
      "Map activation moments and build cohort retention matrices",
      "Design ethical, high-converting onboarding and pricing tiers",
      "Run clean A/B experiments without false-positive traps",
      "Write concise product strategy memos that align teams",
    ],
    syllabus: [
      {
        title: "Module 1: Metrics That Actually Move Revenue",
        duration: "3h 45m",
        lessons: [
          { title: "North Star Frameworks for Learning Platforms", duration: "19:30", preview: true },
          { title: "Cohort Retention & Engagement Curves", duration: "25:10" },
        ],
      },
      {
        title: "Module 2: Experimentation & Pricing",
        duration: "4h 30m",
        lessons: [
          { title: "Packaging Tiers & Value Metrics", duration: "28:40" },
          { title: "Hypothesis Design & Sample Size Math", duration: "24:20" },
        ],
      },
      {
        title: "Module 3: Executive Storytelling",
        duration: "4h 15m",
        lessons: [
          { title: "Writing Decision-Ready Strategy Docs", duration: "22:50" },
        ],
      },
    ],
  },
  {
    slug: "cloud-kubernetes-platform-ops",
    title: "Cloud Infrastructure & Zero-Downtime DevOps",
    subtitle: "Automate containerized deployments, observability pipelines, and resilient edge infrastructure.",
    category: "Cloud & DevOps",
    level: "Intermediate",
    rating: 4.7,
    reviewsCount: 165,
    studentsCount: "2.9k",
    duration: "16h 20m",
    lessonsCount: 54,
    price: 84,
    originalPrice: 139,
    accentBg: "#EEF2FB",
    instructor: {
      name: "Kenji Takahashi",
      role: "Staff Infrastructure Engineer",
      initials: "KT",
      bio: "Maintainer of open-source deployment tooling and architect of multi-region platforms serving 50M+ monthly learners.",
    },
    description:
      "Bridge the gap between writing application code and operating it reliably at scale. Practice Terraform modules, Docker multi-stage builds, GitHub Actions CI/CD, and OpenTelemetry tracing.",
    highlights: [
      "Write reproducible Infrastructure-as-Code with Terraform",
      "Optimize Docker images and zero-downtime blue/green rollouts",
      "Instrument distributed logs, metrics, and alert runbooks",
      "Harden secrets management and IAM least-privilege policies",
    ],
    syllabus: [
      {
        title: "Module 1: Containers & Reproducible Builds",
        duration: "4h 50m",
        lessons: [
          { title: "Multi-Stage Dockerfiles & Layer Caching", duration: "22:15", preview: true },
          { title: "Local Compose Environments That Mirror Prod", duration: "26:00" },
        ],
      },
      {
        title: "Module 2: CI/CD & Orchestration",
        duration: "6h 10m",
        lessons: [
          { title: "Automated Preview Environments", duration: "27:45" },
          { title: "Rolling Updates & Instant Rollbacks", duration: "29:30" },
        ],
      },
      {
        title: "Module 3: Observability & Incident Response",
        duration: "5h 20m",
        lessons: [
          { title: "OpenTelemetry Tracing from Browser to DB", duration: "30:10" },
        ],
      },
    ],
  },
  {
    slug: "typescript-patterns-for-scale",
    title: "Advanced TypeScript & API Craft",
    subtitle: "Eliminate entire classes of runtime bugs with discriminated unions, generics, and schema-first APIs.",
    category: "Development",
    level: "Advanced",
    rating: 4.9,
    reviewsCount: 241,
    studentsCount: "4.8k",
    duration: "11h 45m",
    lessonsCount: 38,
    price: 64,
    originalPrice: 109,
    accentBg: "#FFF3EB",
    instructor: {
      name: "Elena Vance",
      role: "Principal Frontend Architect",
      initials: "EV",
      bio: "Former staff engineer leading design systems and high-traffic Next.js storefronts across Europe and North America.",
    },
    description:
      "Stop fighting red squiggly lines and turn TypeScript's type system into your favorite architectural superpower. Real-world patterns for SDKs, state machines, and shared monorepo contracts.",
    highlights: [
      "Model complex UI & async workflows with discriminated unions",
      "Build type-safe form builders and API clients without codegen bloat",
      "Use conditional & mapped types cleanly without hurting IDE speed",
      "Structure monorepo package boundaries cleanly",
    ],
    syllabus: [
      {
        title: "Module 1: Expressive Domain Modeling",
        duration: "3h 55m",
        lessons: [
          { title: "Making Impossible States Unrepresentable", duration: "21:40", preview: true },
          { title: "Exhaustiveness Checking & Result Types", duration: "24:10" },
        ],
      },
      {
        title: "Module 2: Generic Utilities & Inference",
        duration: "4h 10m",
        lessons: [
          { title: "Inference-First Function Signatures", duration: "27:25" },
          { title: "Template Literal Types for Routing & CSS", duration: "22:50" },
        ],
      },
      {
        title: "Module 3: End-to-End API Contracts",
        duration: "3h 40m",
        lessons: [
          { title: "Runtime Validation Meets Compile-Time Types", duration: "26:30" },
        ],
      },
    ],
  },
  {
    slug: "motion-choreography-web-ux",
    title: "Interactive Motion & Micro-Interactions",
    subtitle: "Bring interfaces to life using physics-based springs, shared layout transitions, and gesture UX.",
    category: "UI/UX Design",
    level: "Intermediate",
    rating: 5.0,
    reviewsCount: 189,
    studentsCount: "3.4k",
    duration: "9h 50m",
    lessonsCount: 34,
    price: 59,
    originalPrice: 99,
    badge: "Staff Pick",
    accentBg: "#EAF3FD",
    instructor: {
      name: "Marcus Thorne",
      role: "Head of Product Design",
      initials: "MT",
      bio: "12 years shaping flagship consumer learning products, brand systems, and accessible multi-platform UI kits.",
    },
    description:
      "Great animation isn't decoration—it clarifies spatial hierarchy and makes software feel tactile. Master Motion for React from foundational springs to complex multi-step interactive flows.",
    highlights: [
      "Choose between spring physics and duration-based easing intentionally",
      "Master AnimatePresence, exit animations, and layoutId magic",
      "Build buttery-smooth drawers, tabs, modals, and drag interactions",
      "Keep every animation 60fps and accessible with reduced-motion support",
    ],
    syllabus: [
      {
        title: "Module 1: Principles of Tactile UI Motion",
        duration: "2h 40m",
        lessons: [
          { title: "Stiffness, Damping & Natural Physics", duration: "18:20", preview: true },
          { title: "Spatial Continuity Between Views", duration: "21:15" },
        ],
      },
      {
        title: "Module 2: Layout & Shared Element Transitions",
        duration: "3h 45m",
        lessons: [
          { title: "Animated Tabs & Filter Pills with layoutId", duration: "24:40" },
          { title: "Expanding Cards & Modal Choreography", duration: "27:00" },
        ],
      },
      {
        title: "Module 3: Scroll & Gesture Driven Storytelling",
        duration: "3h 25m",
        lessons: [
          { title: "useScroll & useTransform Parallax Patterns", duration: "25:10" },
        ],
      },
    ],
  },
  {
    slug: "data-storytelling-python-sql",
    title: "Data Storytelling with Python & Modern SQL",
    subtitle: "Clean messy real-world datasets, uncover insight, and present compelling executive dashboards.",
    category: "Data & AI",
    level: "Beginner",
    rating: 4.8,
    reviewsCount: 221,
    studentsCount: "4.1k",
    duration: "15h 05m",
    lessonsCount: 50,
    price: 72,
    originalPrice: 125,
    accentBg: "#EDF4FB",
    instructor: {
      name: "Dr. Priya Nair",
      role: "Applied AI Lead",
      initials: "PN",
      bio: "PhD in Computational Linguistics with 8+ years shipping enterprise search, tutor bots, and multimodal workflows.",
    },
    description:
      "Numbers only change decisions when people understand them. Combine analytical SQL window functions and Python pandas/Polars workflows with visual storytelling best practices.",
    highlights: [
      "Write expressive SQL CTEs, window functions, and cohort queries",
      "Clean, reshape, and summarize multi-million row datasets in Python",
      "Choose the right chart encoding to prevent misinterpretation",
      "Present findings clearly to non-technical stakeholders",
    ],
    syllabus: [
      {
        title: "Module 1: Analytical SQL Mastery",
        duration: "5h 10m",
        lessons: [
          { title: "Window Functions & Running Totals", duration: "24:30", preview: true },
          { title: "Funnel & Retention Queries from Event Logs", duration: "29:15" },
        ],
      },
      {
        title: "Module 2: Python Data Wrangling",
        duration: "5h 25m",
        lessons: [
          { title: "Tidy Data Principles & Missing Value Audits", duration: "23:45" },
        ],
      },
      {
        title: "Module 3: Narrative Visualization",
        duration: "4h 30m",
        lessons: [
          { title: "Designing Clear Executive Charts", duration: "26:20" },
        ],
      },
    ],
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "why-cohort-based-lms-outperforms-passive-video",
    title: "Why Cohort-Based Learning Outperforms Passive Video Libraries",
    excerpt:
      "Completion rates jump from 7% to 84% when structured weekly milestones meet live mentor feedback and peer accountability.",
    category: "Learning Science",
    publishedAt: "November 18, 2026",
    readTime: "6 min read",
    featured: true,
    coverBg: "#E6F1FC",
    author: {
      name: "Amara Okafor",
      role: "Director of Curriculum",
      initials: "AO",
    },
    sections: [
      {
        heading: "The Passive Consumption Trap",
        body: [
          "Over the past decade, millions of learners purchased 40-hour video courses only to stop watching around hour three. The bottleneck was never content quality—it was isolation and lack of structured feedback loops.",
          "When learners watch alone without deadlines, projects, or peers, motivation decays rapidly the moment an unfamiliar bug or concept stalls progress.",
        ],
      },
      {
        heading: "Designing for Momentum and Mastery",
        body: [
          "At EduEncrafters, every course blends crisp, bite-sized studio lessons with weekly project checkpoints. Instead of passively absorbing syntax, learners ship tangible artifacts and receive actionable review within 24 hours.",
          "Small-group accountability turns intimidating topics—like distributed architecture or design systems—into collaborative studio sessions where questions are celebrated.",
        ],
      },
      {
        heading: "Measurable Outcomes for Career Switchers",
        body: [
          "Across 21,000+ graduates, learners who complete at least two peer-reviewed capstones are 3.4x more likely to pass technical portfolio interviews within 90 days of graduation.",
        ],
      },
    ],
    takeaways: [
      "Pair concise 15-minute lessons with immediate hands-on exercises.",
      "Build weekly cohort rituals so learners never debug in isolation.",
      "Evaluate mastery through real shipped projects, not multiple-choice quizzes.",
    ],
  },
  {
    slug: "designing-calm-high-focus-learning-interfaces",
    title: "Designing Calm, High-Focus Interfaces for Deep Study",
    excerpt:
      "How warm cream canvases, disciplined typography, and subtle Motion cues reduce cognitive load during complex lessons.",
    category: "Product Design",
    publishedAt: "November 09, 2026",
    readTime: "5 min read",
    coverBg: "#FFF1E6",
    author: {
      name: "Marcus Thorne",
      role: "Head of Product Design",
      initials: "MT",
    },
    sections: [
      {
        heading: "Why Stark White Isn't Always Optimal",
        body: [
          "Glaring pure-white screens and neon dashboards compete for visual attention when a student is trying to focus on difficult material. Warm butter-cream tones paired with deep charcoal ink create print-like warmth on digital displays.",
        ],
      },
      {
        heading: "Motion With Purpose, Never Noise",
        body: [
          "Micro-interactions should reinforce spatial relationships: expanding a syllabus module should feel grounded and smooth, while tab indicators should glide naturally between categories so your eye never loses its place.",
        ],
      },
    ],
    takeaways: [
      "Use warm neutral surfaces to soften eye fatigue in long study sessions.",
      "Reserve high-contrast ink exclusively for primary actions and headings.",
      "Let Motion guide spatial focus rather than distract with decorative loops.",
    ],
  },
  {
    slug: "shipping-60fps-animations-in-nextjs-app-router",
    title: "Shipping 60fps Interactive Transitions in Next.js App Router",
    excerpt:
      "Practical patterns for combining React Server Components with Motion layoutId transitions and reduced-motion ergonomics.",
    category: "Engineering",
    publishedAt: "October 28, 2026",
    readTime: "7 min read",
    coverBg: "#E8EFFD",
    author: {
      name: "Elena Vance",
      role: "Principal Frontend Architect",
      initials: "EV",
    },
    sections: [
      {
        heading: "Keep Server Boundaries Thin and Clean",
        body: [
          "A common misconception is that adopting Motion forces your entire application into client-side rendering. By wrapping only interactive islands—like filterable course grids, tabs, and modals—you retain instant server-rendered HTML and tiny client bundles.",
        ],
      },
      {
        heading: "GPU-Composited Properties First",
        body: [
          "Stick to transform, opacity, and clip-path for continuous transitions. Paired with Motion's layout engine, even complex reordering across filter tabs runs effortlessly at 60fps across mobile and desktop viewports.",
        ],
      },
    ],
    takeaways: [
      "Isolate 'use client' boundaries to interactive animation components.",
      "Respect prefers-reduced-motion globally via MotionConfig.",
      "Use layoutId sparingly on small navigation and tab elements for silky continuity.",
    ],
  },
  {
    slug: "from-junior-developer-to-product-minded-engineer",
    title: "From Junior Developer to Product-Minded Engineer",
    excerpt:
      "The five communication and architectural habits that distinguish engineers who shape product direction.",
    category: "Career Growth",
    publishedAt: "October 14, 2026",
    readTime: "5 min read",
    coverBg: "#E5F5FA",
    author: {
      name: "Julian Brooks",
      role: "VP of Product Strategy",
      initials: "JB",
    },
    sections: [
      {
        heading: "Understand the User Problem Before the Ticket",
        body: [
          "Product-minded engineers ask why a workflow exists before picking a state management library. Often a five-minute conversation with design eliminates three days of unnecessary edge-case complexity.",
        ],
      },
      {
        heading: "Instrument Outcomes, Not Just Uptime",
        body: [
          "Shipping a feature is the midpoint, not the finish line. Following up on real learner completion telemetry teaches you which UI decisions genuinely helped users succeed.",
        ],
      },
    ],
    takeaways: [
      "Always connect technical choices to concrete learner or user outcomes.",
      "Write clear, concise demos when handing off work to teammates.",
      "Treat design polish and error states as first-class engineering craft.",
    ],
  },
  {
    slug: "building-ai-tutors-that-encourage-critical-thinking",
    title: "Building AI Study Assistants That Teach Instead of Spoiling Answers",
    excerpt:
      "How Socratic prompting and structured rubric feedback turn LLMs into patient mentors rather than shortcut machines.",
    category: "Learning Science",
    publishedAt: "September 30, 2026",
    readTime: "8 min read",
    coverBg: "#FFF3EB",
    author: {
      name: "Dr. Priya Nair",
      role: "Applied AI Lead",
      initials: "PN",
    },
    sections: [
      {
        heading: "Scaffolding Over Instant Solutions",
        body: [
          "Handing a learner the final code snippet removes the productive struggle where real retention happens. Our pedagogical prompts guide assistants to ask one clarifying question or highlight the relevant mental model first.",
        ],
      },
    ],
    takeaways: [
      "Guide learners toward discovering root causes with targeted hints.",
      "Anchor assistant responses strictly to verified course materials.",
    ],
  },
  {
    slug: "typography-pairings-for-modern-edtech-platforms",
    title: "Typography Pairings That Elevate Modern EdTech Platforms",
    excerpt:
      "Choosing geometric sans-serifs with generous x-height and crisp tabular numerals for readable dashboards and lessons.",
    category: "Product Design",
    publishedAt: "September 12, 2026",
    readTime: "4 min read",
    coverBg: "#EAF3FD",
    author: {
      name: "Marcus Thorne",
      role: "Head of Product Design",
      initials: "MT",
    },
    sections: [
      {
        heading: "Legibility Across Code, Prose, and Metrics",
        body: [
          "An LMS mixes editorial headlines, long-form reading, KPI badges, and code snippets. Pairing Plus Jakarta Sans with JetBrains Mono balances friendly geometric warmth with razor-sharp technical clarity.",
        ],
      },
    ],
    takeaways: [
      "Favor open apertures and generous line-height (1.6+) for body prose.",
      "Use tabular figures for lesson durations, pricing, and learner stats.",
    ],
  },
];

export const TESTIMONIALS = [
  {
    name: "Nadia Benali",
    role: "Senior Product Designer at Figma Partner Studio",
    quote:
      "The cohort structure and mentor critiques completely transformed my portfolio. I landed two senior offers within six weeks of finishing the UI Systems track.",
    initials: "NB",
    rating: 5,
  },
  {
    name: "Rohan Deshmukh",
    role: "Full-Stack Engineer at FinScale",
    quote:
      "Best Next.js & Motion curriculum on the web. Every lesson focuses on real architectural trade-offs you actually face in production.",
    initials: "RD",
    rating: 5,
  },
  {
    name: "Claire Lindqvist",
    role: "ML Product Lead at NordCloud",
    quote:
      "Having 24/7 mentor support and structured evaluation rubrics made complex LLM engineering feel approachable and practical from day one.",
    initials: "CL",
    rating: 5,
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Amara Okafor",
    role: "Co-Founder & Chief Learning Officer",
    bio: "Previously built university-scale digital curricula across 40+ countries. Obsessed with joyful, outcome-driven education.",
    initials: "AO",
    accentBg: "#E6F1FC",
  },
  {
    name: "Elena Vance",
    role: "VP of Engineering & Lead Instructor",
    bio: "Staff frontend architect specializing in React, Next.js performance, and accessible interactive design systems.",
    initials: "EV",
    accentBg: "#FFF1E6",
  },
  {
    name: "Marcus Thorne",
    role: "Head of Product Design",
    bio: "Shapes EduEncrafters's warm editorial interface and teaches product design systems to thousands of rising designers.",
    initials: "MT",
    accentBg: "#E8EFFD",
  },
  {
    name: "Dr. Priya Nair",
    role: "Director of Applied AI Curriculum",
    bio: "Researches Socratic AI tutoring and leads hands-on courses in retrieval systems and production ML evaluation.",
    initials: "PN",
    accentBg: "#E5F5FA",
  },
];
