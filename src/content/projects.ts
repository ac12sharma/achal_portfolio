import { pictureFor } from "@/lib/pictures";
import { TODO, filled, type Maybe } from "./todo";

export const categories = ["Full-stack", "AI/ML", "Systems", "Embedded"] as const;
export type Category = (typeof categories)[number];

export interface DiagramNode {
  label: string;
  detail?: string;
  /** Rendered as a stack, e.g. N agent workers running in parallel. */
  parallel?: boolean;
}

export interface Architecture {
  /** Left-to-right (top-to-bottom on phones) main data flow. */
  flow: DiagramNode[];
  /** Supporting pieces that sit alongside the flow (dashboards, hosting). */
  alongside?: DiagramNode[];
  /** Left as a TODO until you've confirmed the drawn flow matches the real system. */
  verified: Maybe<true>;
}

export interface Decision {
  choice: string;
  tradeoff: Maybe<string>;
}

export interface Media {
  /** File name in src/assets/projects/ (png/jpg/webp). Converted to AVIF/WebP at build time. */
  image: Maybe<string>;
  /** Optional looping clip in public/media/, e.g. "/media/jobradar-dublin.mp4" (muted, ~10s). */
  video?: Maybe<string>;
  alt: string;
}

export interface FeaturedProject {
  slug: string;
  title: string;
  /**
   * Shown in "More projects" with an "In progress" badge until it has a screenshot and a
   * live or GitHub link; then it moves into Featured automatically.
   */
  inProgress?: { categories: Category[] };
  /** One line: the problem it solves. */
  problem: Maybe<string>;
  /** One line: what I built. */
  built: string;
  tags: string[];
  /** One line with a real number. */
  result: Maybe<string>;
  media: Media;
  live: Maybe<string>;
  github: Maybe<string>;
  caseStudy: {
    approach: Maybe<string[]>;
    architecture: Maybe<Architecture>;
    decisions: Maybe<Decision[]>;
    results: Maybe<string[]>;
    next: Maybe<string[]>;
  };
}

export interface Project {
  title: string;
  badge?: string;
  /** A project stays hidden in production until it has a description or a link. */
  description: Maybe<string>;
  tech: string[];
  categories: Category[];
  github: Maybe<string>;
  live?: Maybe<string>;
}

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "jobradar-dublin",
    title: "JobRadar Dublin",
    // Drafted from the project description; reword in your own voice if you like.
    problem: "Finding the right roles means checking job boards every day and judging each listing by hand.",
    built:
      "A full-stack job tracker: background scrapers collect listings and Claude scores each one.",
    tags: ["Flask", "PostgreSQL", "React", "Docker", "Claude API", "Railway"],
    result: TODO("Result line with a real number, e.g. listings scraped or scored per day"),
    media: {
      image: TODO("Add screenshot as src/assets/projects/jobradar-dublin.png (1600x1000 works well)"),
      video: TODO("Optional: 10s looping clip at public/media/jobradar-dublin.mp4"),
      alt: "JobRadar Dublin dashboard listing scored jobs",
    },
    live: TODO("JobRadar live URL on Railway"),
    github: TODO("JobRadar GitHub repo URL"),
    caseStudy: {
      approach: [
        "Background scrapers collect job listings and store them in PostgreSQL.",
        "Each listing is scored with the Claude API.",
        "A Flask API serves the scored listings to a React front end.",
        "Dockerized and deployed on Railway.",
        "About 3,000 lines of code across 29 files.",
      ],
      architecture: {
        flow: [
          { label: "Background scrapers", detail: "collect listings" },
          { label: "PostgreSQL", detail: "listings + scores" },
          { label: "Claude API", detail: "scores each listing" },
          { label: "Flask API", detail: "REST endpoints" },
          { label: "React UI", detail: "browse & track" },
        ],
        alongside: [{ label: "Docker on Railway", detail: "deployment" }],
        verified: TODO("Check the drawn data flow matches JobRadar (scrape → store → score → serve)"),
      },
      decisions: [
        { choice: "Score listings with an LLM (Claude API)", tradeoff: TODO("Why Claude, and what it costs per listing or in latency") },
        { choice: "Scrape in the background, not on request", tradeoff: TODO("What this bought you and what it complicated") },
        { choice: "Ship as Docker containers on Railway", tradeoff: TODO("Why Railway / what you'd change") },
      ],
      results: TODO("Real outcomes: users, listings processed, time saved, uptime…"),
      next: TODO("What you'd do next"),
    },
  },
  {
    slug: "coding-agent",
    title: "Autonomous Coding Agent",
    // Drafted from the project description; reword in your own voice if you like.
    problem: "Resolving a GitHub issue means finding the relevant code and writing a correct fix, which is slow to do by hand.",
    built:
      "An agent that resolves GitHub issues end to end on a local Qwen2.5-Coder 3B, with retrieval and best-of-N attempts.",
    tags: ["Python", "Ollama", "Qwen2.5-Coder 3B", "RAG", "Redis", "Flask", "React"],
    result: TODO("Result line with a real number, e.g. issues resolved out of N attempted"),
    media: {
      image: TODO("Add screenshot as src/assets/projects/coding-agent.png (the observability dashboard)"),
      video: TODO("Optional: 10s looping clip at public/media/coding-agent.mp4"),
      alt: "Observability dashboard for the coding agent's runs",
    },
    live: TODO("Live demo URL for the coding agent, if any"),
    github: "https://github.com/ac12sharma/coding-agent",
    caseStudy: {
      approach: [
        "A RAG retrieval layer gives the model the relevant repository context for each issue.",
        "A single-agent tool-use loop runs Qwen2.5-Coder 3B locally via Ollama.",
        "A distributed best-of-N orchestrator coordinates several attempts through Redis.",
        "A Flask and React dashboard makes every run observable.",
      ],
      architecture: {
        flow: [
          { label: "GitHub issue" },
          { label: "RAG retrieval", detail: "repository context" },
          { label: "Best-of-N orchestrator", detail: "Redis" },
          { label: "Agent loop", detail: "Qwen2.5-Coder 3B · Ollama · tools", parallel: true },
          { label: "Best attempt", detail: "fix for the issue" },
        ],
        alongside: [{ label: "Observability dashboard", detail: "Flask + React" }],
        verified: TODO("Check the drawn flow matches the agent (issue → retrieve → orchestrate → N loops → pick best)"),
      },
      decisions: [
        { choice: "A local 3B model via Ollama", tradeoff: TODO("Why local/small, and what it cost in capability") },
        { choice: "Best-of-N attempts coordinated through Redis", tradeoff: TODO("Why best-of-N and Redis; how the best attempt is chosen") },
        { choice: "One agent with tools, not several agents", tradeoff: TODO("Why a single-agent loop") },
      ],
      results: TODO("Real outcomes, e.g. resolve rate on a benchmark or your test issues"),
      next: TODO("What you'd do next"),
    },
  },
  {
    slug: "cloudsentinel",
    title: "CloudSentinel",
    inProgress: { categories: ["AI/ML", "Systems"] },
    problem: TODO("One-line problem CloudSentinel solves"),
    built: "An autonomous multi-agent system for AWS incident response.",
    tags: ["AWS", "Multi-agent"],
    result: TODO("Result line with a real number"),
    media: {
      image: TODO("Add screenshot as src/assets/projects/cloudsentinel.png"),
      video: TODO("Optional: 10s looping clip at public/media/cloudsentinel.mp4"),
      alt: "CloudSentinel responding to an AWS incident",
    },
    live: TODO("CloudSentinel live demo URL, if any"),
    github: TODO("CloudSentinel GitHub repo URL"),
    caseStudy: {
      approach: TODO("3–4 bullets: what the agents are, what they watch, what they do (also add the tech stack to tags)"),
      architecture: TODO("Components and data flow for the diagram"),
      decisions: TODO("2–3 key decisions and their tradeoffs"),
      results: TODO("Real outcomes"),
      next: TODO("What you'd do next"),
    },
  },
];

export const moreProjects: Project[] = [
  {
    title: "Privacy-Preserving Lab Occupancy System",
    badge: "Final Year Project",
    description: "Tracks lab and room occupancy over Bluetooth Low Energy while preserving privacy.",
    tech: ["Swift", "CoreBluetooth", "Flask"],
    categories: ["Full-stack", "Systems"],
    github: TODO("Final year project repo URL"),
  },
  {
    title: "Daily Stride",
    description: TODO("One line on what Daily Stride does (tracks what? for whom?); it stays hidden until this or a link is filled in"),
    tech: ["React Native"],
    categories: ["Full-stack"],
    github: TODO("Daily Stride repo URL"),
    live: TODO("Daily Stride store/demo link, if any"),
  },
  {
    title: "MRI Brain Tumour Detection",
    description:
      "ML pipeline (preprocessing, feature extraction, KNN classification) that reached 91.5% accuracy on 500+ MRI scans.",
    tech: ["Python", "scikit-learn", "NumPy", "Pandas"],
    categories: ["AI/ML"],
    github: TODO("MRI project repo URL"),
  },
  {
    title: "Full Stack e-Attendance System",
    description: "Automates attendance tracking with QR-code validation and session management.",
    tech: ["Python", "Flask", "MySQL", "REST API"],
    categories: ["Full-stack"],
    github: TODO("e-Attendance repo URL"),
  },
  {
    title: "Distributed TCP Consensus Simulator",
    description: "Simulates consensus between networked nodes, with retries and timeouts for unreliable links.",
    tech: ["Python", "Sockets"],
    categories: ["Systems"],
    github: TODO("Consensus simulator repo URL"),
  },
  {
    title: "Embedded Morse Code Game",
    description: "Interrupt-driven game firmware on a Raspberry Pi Pico with buttons, LEDs and a buzzer.",
    tech: ["C", "ARM Assembly", "Raspberry Pi Pico"],
    categories: ["Embedded"],
    github: TODO("Morse game repo URL"),
  },
];

const hasScreenshot = (project: FeaturedProject) =>
  Boolean(pictureFor(filled(project.media.image)) || filled(project.media.video));

const hasLink = (project: { live?: Maybe<string>; github: Maybe<string> }) =>
  Boolean(filled(project.live) || filled(project.github));

/** Featured = strong enough to lead: not marked in progress, or in progress but now has a screenshot and a link. */
export const isFeatured = (project: FeaturedProject) =>
  !project.inProgress || (hasScreenshot(project) && hasLink(project));

export const featured = () => featuredProjects.filter(isFeatured);

/** Projects for the compact grid: in-progress featured work first, then the rest. Unfinished entries hide in production. */
export const moreProjectCards = (showTodos: boolean): Project[] => [
  ...featuredProjects
    .filter((p) => !isFeatured(p))
    .map((p) => ({
      title: p.title,
      badge: "In progress",
      description: p.built,
      tech: p.tags,
      categories: p.inProgress!.categories,
      github: p.github,
      live: p.live,
    })),
  ...moreProjects.filter((p) => showTodos || filled(p.description) !== undefined || hasLink(p)),
];

/** A case study page is published only once the project is featured and has real content to show. */
export const hasCaseStudy = (project: FeaturedProject) =>
  isFeatured(project) && filled(project.caseStudy.approach) !== undefined;

export const publishedCaseStudies = () => featuredProjects.filter(hasCaseStudy);

export const caseStudyMeta = (project: FeaturedProject) => ({
  title: `${project.title} — case study | Achal Sharma`,
  description: project.built,
});

export const findFeatured = (slug: string) => featuredProjects.find((p) => p.slug === slug);

