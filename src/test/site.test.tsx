import { describe, expect, it } from "vitest";
import { headFor, prerenderPaths, render, renderHead } from "@/entry-server";
import { featured, featuredProjects, moreProjectCards, moreProjects, publishedCaseStudies } from "@/content/projects";
import { proofPoints } from "@/content/profile";
import { isTodo } from "@/content/todo";
import { SITE_URL } from "@/content/profile";

describe("routes", () => {
  it("prerenders the home page and every published case study", () => {
    expect(prerenderPaths()).toEqual(["/", ...publishedCaseStudies().map((p) => `/projects/${p.slug}`)]);
  });

  it("has unique project slugs and titles", () => {
    const slugs = featuredProjects.map((p) => p.slug);
    const titles = [...featuredProjects, ...moreProjects].map((p) => p.title);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(new Set(titles).size).toBe(titles.length);
  });
});

describe("server rendering", () => {
  const home = render("/");

  it("renders the hero and projects into static HTML", () => {
    expect(home).toContain("Achal");
    expect(home).toContain("Open to graduate SWE roles");
    expect(home).toContain("JobRadar Dublin");
    expect(home).toContain('id="contact"');
  });

  it("no longer describes Achal as a student", () => {
    expect(home).not.toMatch(/\bstudent\b|expected (graduation|2026)/i);
  });

  it("renders each published case study with its own heading", () => {
    for (const project of publishedCaseStudies()) {
      expect(render(`/projects/${project.slug}`)).toContain(`>${project.title}</h1>`);
    }
  });

  it("renders the 404 page for unknown routes", () => {
    expect(render("/definitely-not-a-page")).toContain("Page not found");
  });
});

describe("head tags", () => {
  it("has canonical, Open Graph, Twitter and Person JSON-LD on the home page", () => {
    const head = renderHead(headFor("/"));
    expect(head).toContain(`<link rel="canonical" href="${SITE_URL}/" />`);
    expect(head).toContain(`<meta property="og:image" content="${SITE_URL}/og.png" />`);
    expect(head).toContain('<meta name="twitter:card" content="summary_large_image" />');
    const jsonLd = [...head.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    expect(jsonLd.find((d) => d["@type"] === "Person")).toMatchObject({ name: "Achal Sharma" });
  });

  it("gives case studies their own title and canonical URL", () => {
    const project = publishedCaseStudies()[0];
    const head = renderHead(headFor(`/projects/${project.slug}`));
    expect(head).toContain(`<link rel="canonical" href="${SITE_URL}/projects/${project.slug}" />`);
    expect(head).toContain(`<title>${project.title}`);
  });

  it("marks unknown pages noindex", () => {
    expect(renderHead(headFor("/nope"))).toContain('<meta name="robots" content="noindex" />');
  });
});

describe("what's shown", () => {
  it("features only finished projects; in-progress work goes to More projects with a badge", () => {
    expect(featured().map((p) => p.slug)).toEqual(["jobradar-dublin", "coding-agent"]);
    const cloud = moreProjectCards(false).find((p) => p.title === "CloudSentinel");
    expect(cloud?.badge).toBe("In progress");
  });

  it("hides projects without a description or link in production, but shows them in dev", () => {
    expect(moreProjectCards(false).some((p) => p.title === "Daily Stride")).toBe(false);
    expect(moreProjectCards(true).some((p) => p.title === "Daily Stride")).toBe(true);
  });

  it("has three proof points, all filled with real values", () => {
    expect(proofPoints).toHaveLength(3);
    expect(proofPoints.every((p) => !isTodo(p.value) && !isTodo(p.label))).toBe(true);
  });

  it("puts About right after the hero", () => {
    const html = render("/");
    expect(html.indexOf('id="about"')).toBeLessThan(html.indexOf('id="work"'));
  });

  it("ends case studies with Results or Next steps", () => {
    for (const project of publishedCaseStudies()) {
      expect(render(`/projects/${project.slug}`)).toMatch(/id="(results|next)"/);
    }
  });
});
