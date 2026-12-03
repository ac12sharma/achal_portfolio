import { TODO } from "./todo";

export const SITE_URL = "https://achal-portfolio-xi.vercel.app";

export const profile = {
  name: "Achal Sharma",
  initials: "AS",
  jobTitle: "Full-stack Software Engineer",
  positioning:
    "Full-stack engineer building AI-powered tools — from scrapers and agents to production APIs.",
  status: ["Open to graduate SWE roles", "Dublin", "Available now"],
  availability: "Based in Dublin, available to start immediately.",
  locality: "Dublin",
  country: "Ireland",
  email: "achalsharma975@gmail.com",
  github: "https://github.com/ac12sharma",
  githubHandle: "ac12sharma",
  linkedin: "https://www.linkedin.com/in/achal-sharma-8032822a1",
  cv: {
    href: "/resume.pdf",
    downloadName: "Achal-Sharma-CV.pdf",
    // The PDF in public/resume.pdf is from Oct 2025: it still says "student" and lists a home address and phone number.
    todo: TODO("Replace public/resume.pdf with your current CV (graduate wording; consider removing home address/phone)"),
  },
};

export const proofPoints = [
  { value: "91.5%", label: "accuracy on 500+ MRI scans (NIT Manipur research)" },
  { value: "15%", label: "faster page loads shipped at TechMarbles" },
  {
    value: TODO("One real number from JobRadar or the coding agent (e.g. listings scored, issues resolved)"),
    label: TODO("Short label for that number"),
  },
];

export const meta = {
  title: "Achal Sharma — Full-stack Software Engineer, Dublin",
  description:
    "Full-stack engineer and Trinity College Dublin Computer Engineering graduate (2026) building AI-powered tools. Open to graduate SWE roles in Dublin.",
};

export const education = {
  degree: "BAI (Hons) Computer Engineering",
  school: "Trinity College Dublin",
  graduated: "May 2026",
  classification: TODO("Optional: degree classification (e.g. First Class Honours) once confirmed"),
};

export const about = [
  "I'm a Computer Engineering graduate from Trinity College Dublin with experience in full-stack development, machine learning, distributed systems, and embedded programming.",
  "I have worked on medical imaging AI systems, distributed network simulations, embedded hardware firmware, and scalable backend web applications.",
];
