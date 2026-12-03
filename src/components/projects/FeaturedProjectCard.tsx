import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import TodoNote from "@/components/TodoNote";
import ProjectMedia from "@/components/projects/ProjectMedia";
import { pictureFor } from "@/lib/pictures";
import Pills from "@/components/projects/Pills";
import { hasCaseStudy, type FeaturedProject } from "@/content/projects";
import { SHOW_TODOS, filled } from "@/content/todo";
import { cn } from "@/lib/utils";

interface FeaturedProjectCardProps {
  project: FeaturedProject;
}

const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="grid gap-1 sm:grid-cols-[4.5rem_1fr] sm:gap-4">
    <dt className="pt-0.5 font-mono text-xs text-muted-foreground">{label}</dt>
    <dd className="text-pretty leading-relaxed">{children}</dd>
  </div>
);

const FeaturedProjectCard = ({ project }: FeaturedProjectCardProps) => {
  const caseStudy = hasCaseStudy(project) || SHOW_TODOS;
  const problem = filled(project.problem);
  const result = filled(project.result);
  const live = filled(project.live);
  const github = filled(project.github);
  const hasMedia = Boolean(pictureFor(filled(project.media.image)) || filled(project.media.video)) || SHOW_TODOS;

  return (
    <article
      aria-labelledby={`${project.slug}-title`}
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card/70 transition-colors duration-300 hover:border-primary/40",
        hasMedia && "lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]",
      )}
    >
      {hasMedia && (
        <ProjectMedia
          media={project.media}
          sizes="(min-width: 1280px) 560px, (min-width: 1024px) 50vw, 100vw"
          className="border-b border-border lg:h-full lg:border-b-0 lg:border-r"
        />
      )}

      <div className="flex flex-col p-6 md:p-8">
        <h3 id={`${project.slug}-title`} className="font-heading text-2xl font-semibold text-foreground">
          {caseStudy ? (
            <Link to={`/projects/${project.slug}`} className="transition-colors hover:text-primary">
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </h3>

        <dl className="mt-5 space-y-3 text-muted-foreground">
          {(problem || SHOW_TODOS) && (
            <Row label="Problem">{problem ?? <TodoNote item={project.problem} />}</Row>
          )}
          <Row label="Built">{project.built}</Row>
          {(result || SHOW_TODOS) && (
            <Row label="Result">
              {result ? <span className="font-medium text-foreground">{result}</span> : <TodoNote item={project.result} />}
            </Row>
          )}
        </dl>

        <Pills items={project.tags} label={`${project.title} architecture`} className="mt-5" />

        <div className="mt-6 flex flex-wrap items-center gap-3 pt-1 lg:mt-auto lg:pt-6">
          {live && (
            <Button asChild size="sm" className="gap-2">
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                data-track="project_demo_click"
                data-track-project={project.slug}
              >
                <ExternalLink size={15} aria-hidden="true" />
                Live demo
                <span className="sr-only">: {project.title} (opens in a new tab)</span>
              </a>
            </Button>
          )}
          {github && (
            <Button asChild size="sm" variant="outline" className="gap-2">
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                data-track="project_github_click"
                data-track-project={project.slug}
              >
                <Github size={15} aria-hidden="true" />
                GitHub
                <span className="sr-only">: {project.title} (opens in a new tab)</span>
              </a>
            </Button>
          )}
          {caseStudy && (
            <Button asChild size="sm" variant="ghost" className="gap-1.5 text-muted-foreground hover:text-foreground">
              <Link to={`/projects/${project.slug}`}>
                Case study
                <span className="sr-only">: {project.title}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </Button>
          )}
          <TodoNote item={project.live} />
          <TodoNote item={project.github} />
        </div>
      </div>
    </article>
  );
};

export default FeaturedProjectCard;
