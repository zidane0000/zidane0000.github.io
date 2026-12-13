import aistyleImg from "../assets/projects/aistyle.jpg";
import aiInterviewImg from "../assets/projects/ai-interview.jpg";
import cloudAccountImg from "../assets/projects/cloud-account.jpg";
import deepSecurityImg from "../assets/projects/deep-security.jpg";
import fileStorageImg from "../assets/projects/file-storage.jpg";
import multiTaskImg from "../assets/projects/multi-task-learning.jpg";
import socialPostsImg from "../assets/projects/social-posts.jpg";

export interface MetricItem {
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  desc: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: { tag: string; text: string }[];
}

export interface SkillItem {
  name: string;
  category: "Languages" | "Backend & Cloud" | "AI & Agents";
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "AI & Product" | "Cloud & Systems" | "Research";
  description: string;
  image: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export const PROFILE = {
  brand: "Dave Lin",
  fullName: "JHE-LI (Dave) LIN",
  location: "Taipei, Taiwan",
  email: "zidane0917@gmail.com",
  github: "https://github.com/zidane0000",
  linkedin: "https://www.linkedin.com/in/dave-jhe-li-lin/",
  roles: [
    "Backend & Cloud Engineer",
    "AI-First System Builder",
    "Cross-Team Delivery Lead",
  ],
  summary:
    "Backend engineer with 4+ years in Go, C++, and Python across cloud, identity, and edge systems. Strongest in cross-team delivery and end-to-end engineering, from fleet-wide rollouts to large-scale migrations. Builds AI-first, delegating implementation to coding agents while owning design, quality gates, and release sign-off.",
  languages: [
    "English (Professional working proficiency)",
    "Mandarin (Native)",
    "Hokkien (Native)",
  ],
  education: [
    {
      school: "National Taipei University of Technology (NTUT)",
      degree: "M.S. in Computer Science",
      period: "Sep 2020 – Aug 2022",
      note: "Published 2 IEEE conference papers (ICCE-Taiwan 2023 & ISPACS 2021).",
    },
    {
      school: "National Ilan University (NIU)",
      degree: "B.Eng. in Computer Science",
      period: "Sep 2016 – Jan 2020",
      note: "Core systems, algorithms, and software engineering foundations.",
    },
  ],
};

export const METRICS: MetricItem[] = [
  {
    value: 4,
    suffix: "+",
    label: "Years Engineering",
    desc: "Production systems across Go, C++, Python, and TypeScript.",
  },
  {
    value: 16,
    suffix: " Teams",
    label: "Cross-Team Rollout",
    desc: "Ring-based release model scaling 80 to ~2,000 of 11,000 customers in 5 weeks.",
  },
  {
    value: 700,
    suffix: "K",
    label: "Endpoint Agents",
    desc: "Zero-downtime 1-click product onboarding and migration tooling.",
  },
  {
    value: 2300,
    prefix: "~",
    suffix: "",
    label: "Automated Tests",
    desc: "Vitest + Playwright E2E gate guarding AIStyle across 6 languages & 8 brands.",
  },
];

export const PILLARS = [
  {
    title: "Production Backend & Cloud",
    body: "Designed ring-based release models, shared MQTT/Protobuf IPC layers, and event-driven AWS Lambda + EventBridge migrations across 27 cloud regions.",
  },
  {
    title: "AI-First SDLC & Quality Gates",
    body: "Delegates implementation to coding agents like Claude Code, Google Antigravity, and Devin while owning architecture, automated Playwright/Vitest gates, and sign-off.",
  },
  {
    title: "0-to-1 Product Delivery",
    body: "Shipped AIStyle in a 3-person core team with a live Gemini pipeline on Supabase Edge Functions and a PM-tunable PostgreSQL recommendation engine.",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "Dell Technologies",
    role: "Software Engineer II",
    period: "Jun 2026 – Present",
    location: "Taipei, Taiwan",
    bullets: [
      {
        tag: "Release Validation",
        text: "Automated manual release validation UI workflows with Playwright, catching 7 product defects and cutting manual UI verification from 1+ day per cycle to on-demand.",
      },
    ],
  },
  {
    company: "Trend Micro",
    role: "Senior Software Engineer (Jan 2026 – May 2026) · Software Engineer (Nov 2022 – Dec 2025)",
    period: "Nov 2022 – May 2026",
    location: "Taipei, Taiwan",
    bullets: [
      {
        tag: "AI & SDLC",
        text: "Built an AI-driven vulnerability remediation workflow in Python that auto-generates fix PRs from security scanner reports (Trivy, Black Duck); resolved 100+ vulnerability tickets across 3+ engineering teams.",
      },
      {
        tag: "Release Architecture",
        text: "Designed and delivered a ring-based update model across 16 teams, scaling early rollout from 80 to ~2,000 of 11,000 customers in 5 weeks and finishing rollout in 6 months.",
      },
      {
        tag: "Architecture",
        text: "Built a shared MQTT and Protobuf messaging layer for endpoint agents, cutting per-plugin integration time from weeks to minutes across 2 plugins (with 7+ planned).",
      },
      {
        tag: "Product Impact",
        text: "Led 1-click product onboarding and migration tooling across 700K endpoint agents without service disruption.",
      },
      {
        tag: "Identity & Cloud",
        text: "Implemented event-driven IAM migration workflows on AWS Lambda, EventBridge, and DynamoDB supporting authentication across 27 regions.",
      },
      {
        tag: "Cloud Storage",
        text: "Integrated encrypted-PDF scanning across AWS, Azure, and GCP storage pipelines.",
      },
    ],
  },
  {
    company: "AzureWave Technologies",
    role: "Software Engineer",
    period: "Feb 2020 – Aug 2020",
    location: "New Taipei, Taiwan",
    bullets: [
      {
        tag: "Performance",
        text: "Rewrote hardware factory test software in C++/Qt with automated firmware checks, reducing memory usage by 50% and doubling execution speed.",
      },
    ],
  },
];

export const SKILLS: SkillItem[] = [
  { name: "Go", category: "Languages" },
  { name: "C++", category: "Languages" },
  { name: "Python", category: "Languages" },
  { name: "TypeScript", category: "Languages" },
  { name: "Lua", category: "Languages" },
  { name: "AWS (Lambda, EventBridge, DynamoDB)", category: "Backend & Cloud" },
  { name: "Azure", category: "Backend & Cloud" },
  { name: "GCP", category: "Backend & Cloud" },
  { name: "PostgreSQL", category: "Backend & Cloud" },
  { name: "MQTT & Protobuf", category: "Backend & Cloud" },
  { name: "GitHub Actions", category: "Backend & Cloud" },
  { name: "Playwright", category: "Backend & Cloud" },
  { name: "LLM APIs (Gemini in production)", category: "AI & Agents" },
  { name: "Claude Code", category: "AI & Agents" },
  { name: "Google Antigravity", category: "AI & Agents" },
  { name: "Devin", category: "AI & Agents" },
  { name: "MCP", category: "AI & Agents" },
  { name: "A2A", category: "AI & Agents" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "aistyle",
    title: "AIStyle (theaistyle.com)",
    category: "AI & Product",
    description:
      "Lead engineer in a 3-person team shipping a live AI styling app across 6 languages and 8 partner brands (842 products). Powered by Gemini on Supabase Edge Functions, a PM-tunable PostgreSQL rule engine, and ~2,300 Vitest + Playwright tests.",
    image: aistyleImg,
    tags: ["TypeScript", "Gemini API", "Supabase", "PostgreSQL", "Playwright"],
    liveUrl: "https://theaistyle.com",
  },
  {
    id: "ai-interview",
    title: "AI Interview Platform",
    category: "AI & Product",
    description:
      "Full-stack coding interview workspace pairing real-time code execution with structured AI-assisted evaluation workflows.",
    image: aiInterviewImg,
    tags: ["TypeScript", "React", "AI Workflow"],
    githubUrl: "https://github.com/zidane0000/ai_interview_platform",
  },
  {
    id: "deep-security",
    title: "Endpoint Agent IPC & Ring Rollout",
    category: "Cloud & Systems",
    description:
      "Shared MQTT + Protobuf IPC layer and 16-team ring-based rollout system scaling across 11,000 customers and 700K endpoint agents.",
    image: deepSecurityImg,
    tags: ["Go", "C++", "MQTT", "Protobuf"],
  },
  {
    id: "cloud-account",
    title: "Event-Driven Cloud IAM Migration",
    category: "Cloud & Systems",
    description:
      "Implemented event-driven AWS Lambda, EventBridge, and DynamoDB migration workflows serving cloud authentication across 27 regions.",
    image: cloudAccountImg,
    tags: ["AWS Lambda", "EventBridge", "DynamoDB", "Python"],
  },
  {
    id: "file-storage",
    title: "Multi-Cloud Encrypted File Scanning",
    category: "Cloud & Systems",
    description:
      "Integrated encrypted-PDF scanning into cloud storage security pipelines across AWS, Azure, and GCP.",
    image: fileStorageImg,
    tags: ["AWS", "Azure", "GCP", "Security"],
  },
  {
    id: "social-posts",
    title: "AI Social Posts Generator",
    category: "AI & Product",
    description:
      "Automated LLM content generation and formatting workflow built for fast multi-channel social publishing.",
    image: socialPostsImg,
    tags: ["Python", "LLM API", "Automation"],
    githubUrl: "https://github.com/zidane0000/posts_generator",
  },
  {
    id: "multi-task",
    title: "Multi-Task Learning (IEEE Papers)",
    category: "Research",
    description:
      "Master's thesis research at NTUT on multi-task deep learning, published at IEEE ICCE-Taiwan 2023 and ISPACS 2021.",
    image: multiTaskImg,
    tags: ["Python", "Deep Learning", "IEEE"],
    githubUrl: "https://github.com/zidane0000/MT",
  },
];
