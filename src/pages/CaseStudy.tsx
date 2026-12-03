import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Download, ExternalLink, Github, Mail } from "lucide-react";
import Layout from "@/components/Layout";
import Section from "@/components/Section";
import TodoNote from "@/components/TodoNote";
import { Button } from "@/components/ui/button";
import ArchitectureDiagram from "@/components/projects/ArchitectureDiagram";
import Pills from "@/components/projects/Pills";
import ProjectMedia from "@/components/projects/ProjectMedia";
import { caseStudyMeta, findFeatured, hasCaseStudy, publishedCaseStudies, type FeaturedProject } from "@/content/projects";
import { SHOW_TODOS, filled, type Maybe } from "@/content/todo";
import { profile } from "@/content/profile";
import { useDocumentMeta } from "@/hooks/use-document-meta";
import NotFound from "./NotFound";

/** Renders a section only when it has content, or as a TODO in dev. */
const Block = ({ id, title, value, children }: { id: string; title: string; value: Maybe<unknown>; children: (v: never) => React.ReactNode }) => {
  const content = filled(value);
  if (content === undefined && !SHOW_TODOS) return null;
  return (
    <Section id={id} title={title} compact>
      {content === undefined ? <TodoNote item={value} /> : children(content as never)}
    </Section>
  );
};

const List = ({ items }: { items: string[] }) => (
  <ul className="max-w-[65ch] list-disc space-y-2 pl-5 text-lead text-muted-foreground marker:text-primary/60">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

/** Reader-facing next steps, built only from links that exist. */
const NextSteps = ({ project }: { project: FeaturedProject }) => {
  const github = filled(project.github);
  const live = filled(project.live);
  const steps = [
    live && { href: live, label: "Try the live demo", detail: new URL(live).host, external: true, track: "project_demo_click", icon: ExternalLink },
    github && { href: github, label: "Read the code", detail: github.replace(/^https?:\/\//, ""), external: true, track: "project_github_click", icon: Github },
    {
      href: `mailto:${profile.email}?subject=${encodeURIComponent(project.title)}`,
      label: "Ask me about it",
      detail: "Happy to walk through the design and tradeoffs",
      external: false,
      icon: Mail,
    },
    { href: profile.cv.href, label: "Download my CV", detail: "PDF", external: false, track: "cv_download", icon: Download },
  ].filter(Boolean) as { href: string; label: string; detail: string; external: boolean; track?: string; icon: typeof Mail }[];

  return (
    <ul className={`grid gap-3 sm:grid-cols-2 ${steps.length === 3 ? "xl:grid-cols-3" : ""}`}>
      {steps.map(({ href, label, detail, external, track, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            {...(track === "cv_download" ? { download: profile.cv.downloadName } : {})}
            data-track={track}
            data-track-project={track && track !== "cv_download" ? project.slug : undefined}
            data-track-location={track === "cv_download" ? "case_study" : undefined}
            className="group flex h-full items-start gap-3 rounded-lg border border-border bg-card/60 p-4 transition-colors hover:border-primary/50"
          >
            <Icon size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
            <span className="min-w-0">
              <span className="flex items-center gap-1 font-medium text-foreground">
                {label}
                <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="mt-0.5 block truncate text-sm text-muted-foreground">{detail}</span>
              {external && <span className="sr-only">(opens in a new tab)</span>}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
};

const CaseStudyPage = ({ project }: { project: FeaturedProject }) => {
  const live = filled(project.live);
  const github = filled(project.github);
  const problem = filled(project.problem);
  const result = filled(project.result);
  const { title, description } = caseStudyMeta(project);
  useDocumentMeta(title, description);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [project.slug]);

  const published = publishedCaseStudies();
  const index = published.findIndex((p) => p.slug === project.slug);
  const next = published.length > 1 && index >= 0 ? published[(index + 1) % published.length] : undefined;
  const decisions = filled(project.caseStudy.decisions);
  const results = filled(project.caseStudy.results);
  const roadmap = filled(project.caseStudy.next);
  const shownDecisions = decisions?.filter((d) => SHOW_TODOS || filled(d.tradeoff));

  return (
    <Layout>
      <header className="pb-4 pt-28 md:pt-32">
        <div className="container mx-auto">
          <a href="/#work" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
            <ArrowLeft size={15} aria-hidden="true" />
            All work
          </a>
          <p className="mt-8 font-mono text-sm text-primary">Case study</p>
          <h1 className="mt-2 font-heading text-[clamp(2.5rem,7vw,5rem)] font-bold leading-[0.95] tracking-tight text-foreground">
            {project.title}
          </h1>
          <p className="mt-6 max-w-[60ch] text-lead text-foreground md:text-xl md:leading-relaxed">{project.built}</p>
          {result && <p className="mt-3 max-w-[60ch] font-medium text-primary">{result}</p>}
          <Pills items={project.tags} label="Architecture" className="mt-6" />
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {live && (
              <Button asChild className="gap-2">
                <a href={live} target="_blank" rel="noopener noreferrer" data-track="project_demo_click" data-track-project={project.slug}>
                  <ExternalLink size={16} aria-hidden="true" />
                  Live demo
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </Button>
            )}
            {github && (
              <Button asChild variant="outline" className="gap-2">
                <a href={github} target="_blank" rel="noopener noreferrer" data-track="project_github_click" data-track-project={project.slug}>
                  <Github size={16} aria-hidden="true" />
                  GitHub
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </Button>
            )}
            <TodoNote item={project.live} />
            <TodoNote item={project.github} />
          </div>
          <ProjectMedia
            media={project.media}
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="mt-12 rounded-xl border border-border"
          />
        </div>
      </header>

      {(problem || SHOW_TODOS) && (
        <Section id="problem" title="Problem" compact>
          {problem ? <p className="max-w-[65ch] text-lead text-muted-foreground">{problem}</p> : <TodoNote item={project.problem} />}
        </Section>
      )}

      <Block id="approach" title="Approach" value={project.caseStudy.approach}>
        {(items: string[]) => <List items={items} />}
      </Block>

      <Block id="architecture" title="Architecture" value={project.caseStudy.architecture}>
        {(architecture) => <ArchitectureDiagram architecture={architecture} title={project.title} />}
      </Block>

      {(Boolean(shownDecisions?.length) || (SHOW_TODOS && !decisions)) && (
        <Section id="decisions" title="Decisions & tradeoffs" compact>
          {shownDecisions ? (
            <dl className="max-w-[70ch] divide-y divide-border">
              {shownDecisions.map((d) => (
                <div key={d.choice} className="py-4 first:pt-0">
                  <dt className="font-medium text-foreground">{d.choice}</dt>
                  <dd className="mt-1 text-muted-foreground">{filled(d.tradeoff) ?? <TodoNote item={d.tradeoff} />}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <TodoNote item={project.caseStudy.decisions} />
          )}
        </Section>
      )}

      {results && (
        <Section id="results" title="Results" compact>
          <List items={results} />
        </Section>
      )}

      {/* Without measured results, close on next steps rather than stopping after the design notes. */}
      {(roadmap || !results) && (
        <Section id="next" title={results ? "What I'd do next" : "Next steps"} compact>
          {roadmap ? <List items={roadmap} /> : <NextSteps project={project} />}
          {!results && <TodoNote item={project.caseStudy.results} className="mt-4" />}
          {!roadmap && <TodoNote item={project.caseStudy.next} className="mt-2" />}
        </Section>
      )}

      <nav aria-label="More case studies" className="section-padding">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-4 border-t border-border pt-10">
          <a href="/#work" className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground">
            <ArrowLeft size={16} aria-hidden="true" />
            All work
          </a>
          {next && (
            <Link to={`/projects/${next.slug}`} className="inline-flex items-center gap-1.5 font-heading text-lg font-semibold text-foreground hover:text-primary">
              Next: {next.title}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          )}
        </div>
      </nav>
    </Layout>
  );
};

const CaseStudy = () => {
  const { slug = "" } = useParams();
  const project = findFeatured(slug);
  if (!project || (!hasCaseStudy(project) && !SHOW_TODOS)) return <NotFound />;
  return <CaseStudyPage project={project} />;
};

export default CaseStudy;
