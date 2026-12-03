import { skillGroups } from "@/content/career";
import { SITE_URL, education, meta, profile } from "@/content/profile";
import { caseStudyMeta, findFeatured, hasCaseStudy, publishedCaseStudies } from "@/content/projects";
import { filled } from "@/content/todo";

export { SITE_URL };

export interface Head {
  title: string;
  description: string;
  path: string;
  type: "website" | "article";
  jsonLd: Record<string, unknown>[];
  noindex?: boolean;
}

const OG_IMAGE = { path: "/og.png", width: 1200, height: 630, alt: `${profile.name} — ${profile.positioning}` };

/** Every route written to static HTML at build time (and listed in the sitemap). */
export const prerenderPaths = () => ["/", ...publishedCaseStudies().map((p) => `/projects/${p.slug}`)];

const personId = `${SITE_URL}/#person`;

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": personId,
  name: profile.name,
  url: `${SITE_URL}/`,
  image: `${SITE_URL}${OG_IMAGE.path}`,
  jobTitle: profile.jobTitle,
  description: meta.description,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: profile.locality, addressCountry: "IE" },
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  knowsAbout: skillGroups.flatMap((g) => g.skills.map((s) => s.name)),
  sameAs: [profile.github, profile.linkedin],
};

export const headFor = (path: string): Head => {
  if (path === "/") {
    return {
      title: meta.title,
      description: meta.description,
      path: "/",
      type: "website",
      jsonLd: [person, { "@context": "https://schema.org", "@type": "WebSite", name: profile.name, url: `${SITE_URL}/` }],
    };
  }

  const slug = path.match(/^\/projects\/([^/]+)$/)?.[1];
  const project = slug ? findFeatured(slug) : undefined;
  if (project && hasCaseStudy(project)) {
    const { title, description } = caseStudyMeta(project);
    const repo = filled(project.github);
    return {
      title,
      description,
      path,
      type: "article",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description,
          url: `${SITE_URL}${path}`,
          keywords: project.tags.join(", "),
          author: { "@type": "Person", "@id": personId, name: profile.name },
          ...(repo ? { sameAs: repo } : {}),
        },
      ],
    };
  }

  return { title: "Page not found | Achal Sharma", description: "This page doesn't exist.", path, type: "website", jsonLd: [], noindex: true };
};

const attr = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** <head> tags for a route: title, description, canonical, Open Graph, Twitter, JSON-LD. */
export const renderHead = (head: Head) => {
  const url = `${SITE_URL}${head.path === "/" ? "/" : head.path}`;
  const image = `${SITE_URL}${OG_IMAGE.path}`;
  const tags = [
    `<title>${attr(head.title)}</title>`,
    `<meta name="description" content="${attr(head.description)}" />`,
    head.noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${head.type}" />`,
    `<meta property="og:site_name" content="${attr(profile.name)}" />`,
    `<meta property="og:locale" content="en_IE" />`,
    `<meta property="og:title" content="${attr(head.title)}" />`,
    `<meta property="og:description" content="${attr(head.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:type" content="image/png" />`,
    `<meta property="og:image:width" content="${OG_IMAGE.width}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE.height}" />`,
    `<meta property="og:image:alt" content="${attr(OG_IMAGE.alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${attr(head.title)}" />`,
    `<meta name="twitter:description" content="${attr(head.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${attr(OG_IMAGE.alt)}" />`,
    ...head.jsonLd.map(
      (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`,
    ),
  ];
  return tags.join("\n    ");
};
