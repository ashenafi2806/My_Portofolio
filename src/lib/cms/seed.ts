import type {
  Certificate,
  Education,
  Experience,
  Profile,
  Project,
  SkillGroup,
} from "./schemas";

export const SEED_PROFILE: Profile = {
  fullName: "Ashenafi Bizuwork Gebreyohannes",
  roleEyebrow: "Software Engineer · Full-Stack & Mobile Systems",
  headline:
    "I build role-based ERP platforms, scalable web apps, and Flutter mobile systems.",
  subheadline:
    "Computer Science graduate (Addis Ababa University) and A2SV-trained engineer specializing in TypeScript, Next.js, NestJS, and Flutter—turning complex operational workflows into reliable software.",
  availabilityLabel: "Available for Full-Time SWE Roles",
  location: "Addis Ababa, Ethiopia",
  email: "ashenafibizukork@gmail.com",
  githubUrl: "https://github.com",
  linkedinUrl: "https://linkedin.com",
  leetcodeUrl: "https://leetcode.com",
  codeforcesUrl: "https://codeforces.com",
  aboutTitle:
    "Engineering reliable systems from database schema to mobile UI.",
  aboutBio:
    "I am a Computer Science graduate from Addis Ababa University and an A2SV (Africa to Silicon Valley) trained Software Engineer. Across full-stack ERP builds, real-time backends, and cross-platform Flutter apps, I focus on clean TypeScript architecture, role-based security, and strong algorithmic problem solving (700+ problems solved).",
  avatarUrl: null,
  cvUrl: null,
};

export const SEED_PROJECTS: Project[] = [
  {
    slug: "textile-erp-ecosystem",
    title: "Textile Factory ERP Ecosystem (Web + Mobile)",
    badge: "FLAGSHIP · WEB + MOBILE",
    category: "erp",
    featured: true,
    order: 1,
    isPrivateRepo: true,
    role: "Backend & Mobile Lead",
    platforms: "Next.js Web ERP + Flutter Mobile App",
    summary:
      "Unified enterprise factory management platform combining a NestJS, Prisma, MySQL, and Redis backend/web ERP with a companion Flutter operations app for production, inventory, QA inspections, attendance, and leave management.",
    problem:
      "Factory departments—production lines, inventory rooms, quality control inspectors, and HR attendance/leave—relied on disconnected tracking processes, slowing down approvals and leaving floor supervisors without mobile visibility.",
    solution:
      "Architected modular NestJS REST APIs with Prisma, MySQL/MariaDB, Redis caching, and JWT-based RBAC for the Next.js web portal, paired with an independently built Flutter + Firebase mobile app enforcing role-scoped floor workflows.",
    impactHighlight: "Web ERP + Flutter Floor App",
    architectureSteps: [
      "Next.js Web Admin",
      "NestJS REST API + JWT/RBAC",
      "Prisma + MySQL + Redis",
    ],
    architectureNote:
      "+ Companion Flutter Mobile App (Firebase Auth + Cloud Firestore Security Rules)",
    decisions: [
      "Designed granular RBAC guards and backend business logic across production, workforce, attendance, inventory, quality control, and leave management.",
      "Paired MySQL/MariaDB via Prisma with Redis caching and JWT authentication for responsive enterprise queries.",
      "Built the companion Flutter Material 3 operations app backed by Firebase Authentication and strict Firestore Security Rules.",
    ],
    modules: [
      "Production Tracking",
      "Workforce & Attendance",
      "Inventory Management",
      "Quality Control (QA)",
      "Leave Workflows",
      "Role-Based Access Control",
    ],
    stack: [
      "NestJS",
      "TypeScript",
      "Prisma",
      "MySQL/MariaDB",
      "Redis",
      "Next.js",
      "Docker",
      "Flutter",
    ],
    coverImageUrl: null,
    gallery: [],
    repoUrl: null,
    liveUrl: null,
  },
  {
    slug: "alferid-hifz-management",
    title: "AlFerid — Hifz Management System",
    badge: "BACKEND · REAL-TIME",
    category: "backend",
    featured: true,
    order: 2,
    isPrivateRepo: true,
    role: "Backend Developer",
    platforms: "Web Platform + Real-Time Integrations",
    summary:
      "Comprehensive digital platform for Quran memorization school management covering students, academics, attendance, finance, communication, dormitory, and reporting.",
    problem:
      "Quran memorization schools needed a unified digital platform to coordinate student Hifz progress, daily attendance, dormitory management, fee collection, and real-time parent/teacher communication.",
    solution:
      "Built modular Node.js, Express, and TypeScript REST APIs backed by MySQL with JWT RBAC, Socket.IO real-time communication, Telegram notifications, and integrated payment workflows.",
    impactHighlight: "Socket.IO · Telegram · Payments",
    architectureSteps: [
      "Teacher & Admin Web Portal",
      "Node.js + Express + TypeScript API",
      "MySQL + Socket.IO + Telegram",
    ],
    architectureNote:
      "Includes JWT RBAC, real-time Socket.IO events, Telegram updates, and payment integrations",
    decisions: [
      "Structured separate database and API modules for students, academics, attendance, finance, dormitory, and reporting.",
      "Implemented JWT authentication and role-based access control across administrators, teachers, and families.",
      "Integrated Socket.IO for live updates alongside Telegram messaging and third-party payment workflows.",
    ],
    modules: [
      "Students & Academics",
      "Attendance Tracking",
      "Finance & Payments",
      "Dormitory Management",
      "Telegram & Socket.IO",
      "Reporting",
    ],
    stack: [
      "Node.js",
      "Express.js",
      "TypeScript",
      "MySQL",
      "JWT",
      "Socket.IO",
      "Telegram API",
    ],
    coverImageUrl: "/images/projects/alferid-hifz-management/cover.png",
    gallery: [
      {
        url: "/images/projects/alferid-hifz-management/cover.png",
        caption: "AlFerid landing & live center metrics overview",
      },
      {
        url: "/images/projects/alferid-hifz-management/screen-1.png",
        caption: "School management interface view 1",
      },
      {
        url: "/images/projects/alferid-hifz-management/screen-2.png",
        caption: "School management interface view 2",
      },
    ],
    repoUrl: null,
    liveUrl: null,
  },
  {
    slug: "social-spark",
    title: "Social Spark",
    badge: "FULL-STACK · AI",
    category: "frontend",
    featured: true,
    order: 3,
    isPrivateRepo: false,
    role: "Frontend / Full-Stack Contributor (Team of 5)",
    platforms: "Responsive Web Application",
    summary:
      "AI-powered social media content creation toolkit for Instagram & TikTok (English/Amharic) that slashed content creation time by 2 minutes per post, improved image conversion rate to 6%, and increased user content creation by 30%.",
    problem:
      "Small businesses and creators spent excessive manual effort drafting social captions, matching visuals, and iterating on bilingual content.",
    solution:
      "Pioneered a React, Next.js, and Tailwind CSS web application and collaborated with 4 teammates to integrate AI-based content generation directly into a streamlined publishing workflow.",
    impactHighlight: "-2 min/post · 6% conv · +30% output",
    architectureSteps: [
      "Next.js + React + Tailwind UI",
      "AI Content Generation Flow",
      "Bilingual Post & Image Output",
    ],
    architectureNote:
      "Measured impact: -2 min/post creation time · 6% image conversion rate · +30% content creation",
    decisions: [
      "Designed a low-friction Next.js + Tailwind CSS creation flow that reduced post preparation by 2 minutes per post.",
      "Collaborated across a 5-person engineering team to integrate AI-based content generation features.",
      "Optimized visual asset flows, reaching a 6% image conversion rate and a 30% increase in user content creation.",
    ],
    modules: [
      "-2 min/post Creation Time",
      "6% Image Conversion Rate",
      "+30% Content Creation",
      "English / Amharic Support",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "AI Generation"],
    coverImageUrl: "/images/projects/social-spark/cover.png",
    gallery: [
      {
        url: "/images/projects/social-spark/cover.png",
        caption: "SocialSpark hero & bilingual value proposition",
      },
      {
        url: "/images/projects/social-spark/create-content.png",
        caption: "AI-powered content creation workspace",
      },
    ],
    repoUrl: null,
    liveUrl: null,
  },
  {
    slug: "organization-application-platform",
    title: "Organization Application Platform",
    badge: "FRONTEND · WORKFLOWS",
    category: "frontend",
    featured: false,
    order: 4,
    isPrivateRepo: false,
    role: "Frontend Developer",
    platforms: "Next.js Web Application",
    summary:
      "Application management platform handling applicant registration, submissions, reviews, tracking, and administrative workflows across multiple application cycles.",
    problem:
      "Multi-stage fellowship and organization admissions required structured applicant registration, multi-step submissions, reviewer queues, and role-based administrative dashboards.",
    solution:
      "Built responsive, reusable UI components, validated application forms, and role-based dashboards with Next.js 15, React 19, TypeScript, Redux Toolkit/RTK Query, Radix UI, React Hook Form, and NextAuth.js.",
    impactHighlight: "Next.js 15 · React 19 · RTK Query",
    architectureSteps: [
      "Next.js 15 + NextAuth.js",
      "RTK Query + React Hook Form",
      "Accessible Radix UI Dashboards",
    ],
    architectureNote:
      "Role-based views across applicants, reviewers, and administrators",
    decisions: [
      "Built accessible, reusable UI primitives with Radix UI and Tailwind CSS across multiple application cycles.",
      "Managed complex async application state and caching cleanly with Redux Toolkit and RTK Query.",
      "Implemented validated multi-step submission forms using React Hook Form and Axios.",
    ],
    modules: [
      "Applicant Registration",
      "Submission Tracking",
      "Reviewer Workflows",
      "Admin Dashboards",
    ],
    stack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Redux Toolkit",
      "RTK Query",
      "Radix UI",
      "NextAuth.js",
    ],
    coverImageUrl:
      "/images/projects/organization-application-platform/cover.png",
    gallery: [
      {
        url: "/images/projects/organization-application-platform/cover.png",
        caption: "Organization Application Platform hero & application entry",
      },
      {
        url: "/images/projects/organization-application-platform/journey.png",
        caption: "Applicant journey and program overview section",
      },
    ],
    repoUrl: null,
    liveUrl: null,
  },
  {
    slug: "textile-factory-operations-app",
    title: "Textile Factory Operations App",
    badge: "MOBILE · FLUTTER",
    category: "mobile",
    featured: false,
    order: 5,
    isPrivateRepo: true,
    role: "Solo Mobile Engineer",
    platforms: "Flutter Mobile App (Android / iOS)",
    summary:
      "Independently developed role-based textile factory mobile application for production tracking, inventory management, QA inspections, and administration.",
    problem:
      "Factory floor staff and quality inspectors needed a fast mobile interface to record inspections and production updates directly at the line.",
    solution:
      "Built a Flutter and Dart Material 3 application backed by Firebase Authentication, Cloud Firestore, and role-enforced Firestore Security Rules.",
    impactHighlight: "Flutter · Firebase · Security Rules",
    architectureSteps: [
      "Flutter Material 3 UI",
      "Firebase Authentication",
      "Cloud Firestore + Security Rules",
    ],
    architectureNote:
      "Role-based access control enforced in both Flutter UI and Firestore Security Rules",
    decisions: [
      "Implemented dedicated workflows for production, inventory tracking, QA inspections, and administration.",
      "Enforced strict role-based access control using Firebase Authentication and Firestore Security Rules.",
      "Designed responsive Material 3 mobile screens tailored for rapid floor data entry.",
    ],
    modules: [
      "Production Workflows",
      "Inventory Tracking",
      "QA Inspections",
      "Role-Based Access Control",
    ],
    stack: [
      "Flutter",
      "Dart",
      "Firebase Auth",
      "Cloud Firestore",
      "Material 3",
      "Firestore Security Rules",
    ],
    coverImageUrl: null,
    gallery: [],
    repoUrl: null,
    liveUrl: null,
  },
  {
    slug: "medical-device-erp-website",
    title: "Medical Device ERP & Service Management Portfolio",
    badge: "FRONTEND · B2B WEB",
    category: "erp",
    featured: false,
    order: 6,
    isPrivateRepo: true,
    role: "Solo Web Developer",
    platforms: "Responsive B2B Web Portal",
    summary:
      "Independently designed and developed a responsive portfolio website for a medical device ERP and service management company showcasing inventory, sales, maintenance, and compliance solutions.",
    problem:
      "A medical device ERP provider needed a clear, modern web showcase presenting specialized inventory, regulatory compliance, and maintenance capabilities to healthcare buyers.",
    solution:
      "Built dedicated solution pages and responsive layouts with Next.js, React, and TypeScript focused on clarity and B2B credibility.",
    impactHighlight: "Next.js · React · TypeScript",
    architectureSteps: [
      "Next.js App Router",
      "TypeScript UI Sections",
      "Inventory, Compliance & Service Views",
    ],
    architectureNote:
      "Responsive B2B product presentation across desktop and mobile",
    decisions: [
      "Structured clear solution pages covering inventory, sales, maintenance, and regulatory compliance.",
      "Implemented responsive React and TypeScript components for seamless desktop and mobile browsing.",
    ],
    modules: ["Inventory", "Sales", "Maintenance", "Compliance"],
    stack: ["Next.js", "React", "TypeScript", "Responsive UI"],
    coverImageUrl: "/images/projects/medical-device-erp/cover.png",
    gallery: [
      {
        url: "/images/projects/medical-device-erp/cover.png",
        caption: "Innovation Labs — ERP & Service Management hero",
      },
      {
        url: "/images/projects/medical-device-erp/detail.png",
        caption: "Medical device modules & solution breakdown",
      },
    ],
    repoUrl: null,
    liveUrl: null,
  },
];

export const SEED_SKILLS: SkillGroup[] = [
  {
    group: "Languages",
    items: [
      "TypeScript",
      "JavaScript",
      "Dart",
      "Python",
      "Java",
      "C++",
      "C#",
    ],
    order: 1,
  },
  {
    group: "Frontend & Mobile",
    items: [
      "Next.js",
      "React",
      "Flutter",
      "Redux Toolkit",
      "Tailwind CSS",
    ],
    order: 2,
  },
  {
    group: "Backend & APIs",
    items: [
      "Node.js",
      "NestJS",
      "Express.js",
      "Prisma",
      "Socket.IO",
      "JWT / RBAC",
    ],
    order: 3,
  },
  {
    group: "Databases & Tools",
    items: [
      "PostgreSQL",
      "MySQL",
      "Redis",
      "Cloud Firestore",
      "Docker",
      "Git",
      "Figma",
    ],
    order: 4,
  },
];

export const SEED_EXPERIENCES: Experience[] = [
  {
    company: "RedFox ICT Solutions PLC",
    role: "Full Stack Developer",
    location: "Addis Ababa",
    period: "11/2025 – 05/2026",
    highlights: [
      "Designed, developed, and maintained enterprise ERP modules to support core business operations.",
    ],
    order: 1,
  },
  {
    company: "A2SV (Africa to Silicon Valley)",
    role: "Web Developer Intern",
    location: "Addis Ababa",
    period: "06/2025 – 08/2025",
    highlights: [
      "Developed reusable React components and managed application state using tools like Redux and Context API.",
    ],
    order: 2,
  },
];

export const SEED_EDUCATION: Education[] = [
  {
    institution: "Addis Ababa University",
    program: "Bachelor of Science in Computer Science",
    period: "09/2023 – 07/2026",
    description:
      "Coursework: Database Systems, Data Structures and Algorithms, Web Development, Computer Networking, Operating Systems, Object-Oriented Programming, Computer Security, and Introduction to AI.",
    order: 1,
  },
  {
    institution: "Africa to Silicon Valley (A2SV)",
    program: "Data Structures and Algorithms, and Software Development",
    period: "01/2025 – 10/2026",
    description:
      "Non-profit tech academy backed by Google training top African software engineers (800+ trained, 50+ placed at companies such as Google, Amazon, LinkedIn, Bloomberg, and Databricks).",
    order: 2,
  },
];

export const SEED_CERTIFICATES: Certificate[] = [
  {
    title: "Programming Fundamentals",
    issuer: "Ethiopia's 5 Million Coders Initiative",
    description:
      "Completed the national digital skills development program focused on core programming foundations.",
    link: null,
    order: 1,
  },
  {
    title: "Introduction to Git",
    issuer: "Version Control & Collaboration",
    description:
      "Practical training on version control, tracking changes, branching, and collaborating via remote repositories.",
    link: null,
    order: 2,
  },
  {
    title: "Intermediate Git",
    issuer: "Advanced Git Workflows",
    description:
      "Advanced branching strategies, merge conflict resolution, and complex version control workflows.",
    link: null,
    order: 3,
  },
];
