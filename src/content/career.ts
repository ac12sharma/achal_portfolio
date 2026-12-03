import { TODO, type Todo } from "./todo";

/** Text may mark metrics with **double asterisks**; they render bold. */
export interface Role {
  role: string;
  company: string;
  location?: string;
  dates: string;
  points: string[];
  tech?: string[];
}

export const experience: Role[] = [
  {
    role: "Web Developer Intern",
    company: "TechMarbles Web Solutions Pvt. Ltd.",
    location: "Remote",
    dates: "Jun – Aug 2025",
    points: [
      "Developed and maintained **4+ responsive web applications** using modern JavaScript, HTML5, and CSS3.",
      "Optimized front-end performance, improving page load times by **15%**.",
      "Built and integrated RESTful APIs to enhance application functionality and data flow.",
      "Collaborated in an Agile team using Git and took part in code reviews.",
    ],
    tech: ["JavaScript", "HTML5", "CSS3", "REST APIs", "Git"],
  },
  {
    role: "Machine Learning Research Intern",
    company: "National Institute of Technology (NIT) Manipur",
    location: "Imphal, India",
    dates: "Oct – Dec 2023",
    points: [
      "Researched medical image analysis on a dataset of **500+ MRI scans**.",
      "Built a machine learning pipeline: preprocessing, feature extraction, and model training.",
      "Implemented a K-Nearest Neighbours brain-tumour classifier reaching **91.5% classification accuracy**.",
      "Reduced false positives through cross-validation and model tuning.",
    ],
    tech: ["Python", "scikit-learn", "NumPy", "Pandas"],
  },
];

/** Shorter, non-engineering roles shown as one line each. */
export const otherRoles = [
  {
    role: "Sales Associate",
    company: "Classdale Limited",
    location: "Dundrum, Dublin",
    dates: "May – Aug 2025",
    summary: "Client-facing retail role: helping a diverse range of customers and running day-to-day store operations.",
  },
];

export type SkillIcon =
  | "python" | "typescript" | "javascript" | "sql" | "c" | "cplusplus" | "arm"
  | "flask" | "react" | "postgresql" | "mysql" | "redis" | "docker" | "cicd" | "linux" | "aws"
  | "claude" | "ollama" | "rag" | "scikitlearn";

export const skillGroups: { title: string; skills: { name: string; icon: SkillIcon }[] }[] = [
  {
    title: "Languages",
    skills: [
      { name: "Python", icon: "python" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "SQL", icon: "sql" },
      { name: "C", icon: "c" },
      { name: "C++", icon: "cplusplus" },
      { name: "ARM Assembly", icon: "arm" },
    ],
  },
  {
    title: "Frameworks",
    skills: [
      { name: "Flask", icon: "flask" },
      { name: "React", icon: "react" },
      { name: "React Native", icon: "react" },
    ],
  },
  {
    title: "Data & infra",
    skills: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "mysql" },
      { name: "Redis", icon: "redis" },
      { name: "Docker", icon: "docker" },
      { name: "CI/CD", icon: "cicd" },
      { name: "Linux", icon: "linux" },
      { name: "AWS", icon: "aws" },
    ],
  },
  {
    title: "AI",
    skills: [
      { name: "Claude API", icon: "claude" },
      { name: "Ollama", icon: "ollama" },
      { name: "RAG", icon: "rag" },
      { name: "scikit-learn", icon: "scikitlearn" },
    ],
  },
];

export const beyondCode: { title: string; detail: string | Todo }[] = [
  {
    title: "Volunteer: English conversation classes for refugees",
    detail: TODO("Where / which organisation, and when"),
  },
  {
    title: "Certificate of Appreciation, Trinity College Dublin",
    detail: TODO("What it recognised, and the year"),
  },
];
