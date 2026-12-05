// All site copy lives here, so content changes never touch layout code.

export const site = {
  name: "Teklay Gereziher",
  role: "Senior Full-Stack Engineer",
  focus: ".NET & React",
  url: "https://teklay-gereziher.vercel.app",
  email: "tkgereziher@gmail.com",
  phoneDisplay: "+251 963 537 662",
  phoneHref: "tel:+251963537662",
  linkedin: "https://linkedin.com/in/tkgereziher",
  github: "https://github.com/tkgereziher",
  sourceRepo: "https://github.com/tkgereziher/teklay-gereziher",
  resume: "/Teklay_Gereziher_Resume.pdf",
  location: "Addis Ababa, Ethiopia",
  availability: "Open to Senior .NET & React Roles",
};

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Case Studies" },
  { href: "#process", label: "How I Work" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export const heroStats = [
  { value: "6+", label: "Years Experience", accent: true },
  { value: "15+", label: "Systems Delivered", accent: false },
  { value: "10k+", label: "Daily Transactions Supported", accent: true },
];

export type CapabilityIcon = "server" | "layers" | "mobile" | "database";

export const capabilities: {
  icon: CapabilityIcon;
  title: string;
  subtitle: string;
  pitch: string;
  tags: string[];
  deliverables: string[];
}[] = [
  {
    icon: "server",
    title: "Enterprise Backend & Microservices",
    subtitle: "Scalability · Resilient APIs · Clean Architecture",
    pitch:
      "Designing fault-tolerant microservices and RESTful APIs in C# and ASP.NET Core that handle 10,000+ daily operational transactions.",
    tags: ["ASP.NET Core", "C#", "Microservices", "Clean Architecture", "Docker"],
    deliverables: [
      "Clean Architecture & Domain-Driven Design (DDD)",
      "High-throughput RESTful & gRPC API engineering",
      "Containerization & automated CI/CD deployment pipelines",
    ],
  },
  {
    icon: "layers",
    title: "High-Performance Web Platforms",
    subtitle: "Real-time Dashboards · State Architecture · SPAs",
    pitch:
      "Building responsive web applications and real-time operational portals with React and TypeScript that load fast and keep user workflows simple.",
    tags: ["React", "Next.js", "TypeScript", "Angular", "Vue.js"],
    deliverables: [
      "Component-driven front-ends with predictable state management",
      "Real-time telemetry, tracking & logistics visualization",
      "Modular component design & cross-browser optimization",
    ],
  },
  {
    icon: "mobile",
    title: "Cross-Platform Mobile Apps",
    subtitle: "iOS & Android · Offline-First · Single Codebase",
    pitch:
      "Developing production-ready mobile apps with Flutter that reduce engineering cost without sacrificing native-feeling performance.",
    tags: ["Flutter", "Dart", "iOS & Android", "BLoC", "Riverpod"],
    deliverables: [
      "Single codebase deployment for both Apple App Store and Google Play",
      "Clean architecture with BLoC and Riverpod state patterns",
      "Offline caching, push notifications, and biometric authentication",
    ],
  },
  {
    icon: "database",
    title: "Database & Latency Optimization",
    subtitle: "Query Profiling · Caching Layers · Indexing",
    pitch:
      "Identifying slow query bottlenecks and refactoring data layers to reduce response times, memory footprint, and hosting overhead.",
    tags: ["SQL Server", "PostgreSQL", "MySQL", "Redis Caching", "Performance Tuning"],
    deliverables: [
      "Profiling query execution plans, indexing, and connection pools",
      "Redis caching strategies and database migration auditing",
      "25–30% faster responses on optimized Laravel/MySQL data access",
    ],
  },
];

export const caseStudies = [
  {
    title: "Trucksload",
    subtitle: "Enterprise Freight Shipping Platform",
    summary:
      "Mission-critical logistics platform coordinating freight shipments, automated rate bidding, and high-frequency live tracking.",
    date: "Jan 2025 - Present",
    tags: ["ASP.NET Core", "Spring Boot", "React", "Microservices"],
    challenge:
      "Legacy freight systems struggled with severe latency degradation during peak booking hours, causing desynchronized shipment records and order bottlenecks.",
    solution:
      "Built resilient services in ASP.NET Core and Spring Boot with Clean Architecture boundaries, backed by a React front-end for real-time fleet synchronization.",
    impact:
      "Consistently supports 10,000+ daily transactions and 500+ concurrent active operators with sub-second API response times.",
    highlights: ["10,000+ Daily Transactions", "500+ Concurrent Users", "99.9% Uptime"],
  },
  {
    title: "Ahazawi",
    subtitle: "Scalable Digital Learning Platform",
    summary:
      "Comprehensive educational platform delivering interactive digital courses, assessments, and multi-channel student collaboration.",
    date: "Jul 2023 - Jan 2025",
    tags: ["ASP.NET Core", "React", "Flutter"],
    challenge:
      "Unpredictable traffic surges during exam periods triggered backend database stalls and inconsistent performance across separate web and mobile codebases.",
    solution:
      "Refactored the core backend architecture in ASP.NET Core, overhauled database indexing, and built a unified cross-platform experience using React for web and Flutter for mobile.",
    impact:
      "Increased total system scalability by 40%, streamlined release cycles with automated testing, and reduced session drop-offs during peak concurrent usage.",
    highlights: ["+40% Scalability Boost", "Web & Mobile Parity", "Automated CI/CD"],
  },
  {
    title: "Moohro",
    subtitle: "Smart School Payment System",
    summary:
      "High-security institutional financial portal automating fee collection, digital receipts, and real-time reconciliation.",
    date: "Jun 2022 - Jun 2023",
    tags: ["Laravel", "Vue.js", "Payment APIs", "MySQL"],
    challenge:
      "Peak tuition payment periods overwhelmed legacy payment endpoints, leading to payment timeouts, duplicate charges, and tedious manual accounting verification.",
    solution:
      "Engineered idempotent payment gateway integrations in Laravel with automated transaction retry pipelines, paired with a reactive, user-friendly Vue.js interface.",
    impact:
      "Decreased transaction processing errors by 25%, supported 500+ daily active users, and provided full audit transparency for school administrators.",
    highlights: ["-25% Transaction Errors", "500+ Daily Active Users", "Instant Audit Trails"],
  },
];

export type ProcessIcon = "search" | "code" | "shield" | "star";

export const processSteps: {
  icon: ProcessIcon;
  title: string;
  text: string;
  deliverables: string[];
}[] = [
  {
    icon: "search",
    title: "Architecture & Scope Review",
    text: "In-depth review of business objectives, system bottlenecks, data flows, and non-functional requirements to set clear technical boundaries and KPIs.",
    deliverables: [
      "System Architecture Blueprint",
      "Technology & Risk Assessment",
      "Milestone Alignment",
    ],
  },
  {
    icon: "code",
    title: "Milestone-Driven Sprints",
    text: "Structured 1–2 week sprints delivering iterative, testable features with continuous staging deployments and clear demos.",
    deliverables: [
      "Working Staging Previews",
      "Regular Sprint Demos",
      "Transparent Task Tracking",
    ],
  },
  {
    icon: "shield",
    title: "Clean Code & Rigorous QA",
    text: "Clean Architecture, SOLID principles, unit and integration test suites, and automated CI/CD checks on every change.",
    deliverables: [
      "Automated Test Coverage",
      "CI/CD Automated Pipelines",
      "Code Review on Every Change",
    ],
  },
  {
    icon: "star",
    title: "Low-Risk Rollout",
    text: "Canary or blue/green production deployment with real-time performance telemetry and thorough system documentation.",
    deliverables: [
      "Staged Production Deployment",
      "Full Architecture Docs",
      "Post-Launch Support & Handoff",
    ],
  },
];

export const experience = [
  {
    title: "Technical Lead",
    company: "Niyat Consultancy",
    date: "May 2026 - Present",
    bullets: [
      "Lead architecture and technical decisions for a multi-tenant SaaS platform built with .NET, React, and PostgreSQL.",
      "Set development standards, review designs and code, and mentor engineers on building scalable, maintainable services.",
    ],
    tags: [".NET", "React", "PostgreSQL", "Technical Leadership"],
  },
  {
    title: "Senior Software Engineer",
    company: "Niyat Consultancy",
    date: "Jan 2025 - May 2026",
    bullets: [
      "Developed and maintained Trucksload, a digital freight platform, using ASP.NET Core, Spring Boot, and React, supporting 10,000+ daily transactions and 500+ concurrent users.",
      "Built REST APIs, secure role-based workflows, and third-party integrations.",
    ],
    tags: ["ASP.NET Core", "Spring Boot", "React", "REST APIs"],
  },
  {
    title: "Software Engineer / Flutter (Contract)",
    company: "Aelaf Engineering",
    date: "Mar 2024 - Present",
    bullets: [
      "Engineered cross-platform mobile apps for iOS & Android with Flutter and Dart, integrating BLoC/Riverpod state patterns and offline sync.",
      "Partnered with UI/UX and backend teams to build native-speed interfaces, seamless authentication, and reliable REST API data pipelines.",
    ],
    tags: ["Flutter", "Dart", "iOS & Android", "State Management"],
  },
  {
    title: "Software Engineer II",
    company: "Ahaz Platforms",
    date: "Jul 2024 - Jan 2025",
    bullets: [
      "Led full-stack development of the Ahazawi digital learning platform using ASP.NET Core and React.",
      "Introduced automated testing, performance monitoring, and code quality practices; contributed to performance improvements supporting 10,000+ concurrent users.",
    ],
    tags: ["ASP.NET Core", "React", "Automated Testing"],
  },
  {
    title: "Software Engineer I",
    company: "Ahaz Platforms",
    date: "Jul 2023 - Jun 2024",
    bullets: [
      "Built RESTful APIs, backend business modules, and full-stack features for Ahazawi using ASP.NET Core and React.",
      "Contributed to performance optimization, testing, and production reliability.",
    ],
    tags: ["ASP.NET Core", "React", "REST APIs"],
  },
  {
    title: "Software Engineer",
    company: "IQ Business Group",
    date: "Jan 2021 - Jun 2023",
    bullets: [
      "Developed secure Laravel REST APIs and optimized MySQL data access, reducing response times by 25% and load times by 30%.",
      "Built Vue.js modules that improved user onboarding completion by 15%.",
    ],
    tags: ["Laravel", "Vue.js", "MySQL", "REST APIs"],
  },
  {
    title: "Apprentice Software Developer",
    company: "Pentech Trading",
    date: "Mar 2020 - Dec 2020",
    bullets: [
      "Contributed to Angular frontend development across 4+ projects, reducing user-reported bugs by 20%.",
      "Performed unit testing, debugging, and production-readiness improvements in a Git and Agile workflow.",
    ],
    tags: ["Angular", "Unit Testing", "Git", "Agile"],
  },
];

export const education = {
  degree: "B.S. in Information Technology",
  school: "Mekelle Institute of Technology, Mekelle University",
  date: "Sep 2015 - Dec 2020",
  distinction: "Graduated with Distinction · CGPA: 3.94 / 4.0",
  coursework: [
    "Software Engineering & Distributed Systems",
    "Advanced Database Architecture & Indexing",
    "Object-Oriented Programming & Design Patterns",
    "Data Structures, Algorithms & System Reliability",
  ],
  certifications: [
    "Udacity — Programming Fundamentals",
    "Coursera — Intro to Data Science (Python)",
    "HackerRank — Problem Solving & Python (Advanced)",
  ],
  languages: ["English (Professional)", "Amharic (Native)", "Tigrinya (Native)"],
};
