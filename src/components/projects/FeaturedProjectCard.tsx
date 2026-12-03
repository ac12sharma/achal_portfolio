import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import TodoNote from "@/components/TodoNote";
import ProjectMedia from "@/components/projects/ProjectMedia";
import ProjectVisual from "@/components/projects/ProjectVisual";
import Pills from "@/components/projects/Pills";
import { hasCaseStudy, type FeaturedProject } from "@/content/projects";
import { SHOW_TODOS, filled } from "@/content/todo";
import { pictureFor } from "@/lib/pictures";

const FeaturedProjectCard = ({ project }: { project: FeaturedProject }) => {
  const caseStudy = hasCaseStudy(project) || SHOW_TODOS;
  const problem = filled(project.problem);
  const result = filled(project.result);
  const live = filled(project.live);
  const github = filled(project.github);
  const hasScreenshot = Boolean(pictureFor(filled(project.media.image)) || filled(project.media.video));
  const caseStudyHref = `/projects/${project.slug}`;

  return (
    <article
      aria-labelledby={`${project.slug}-title`}
      className="overflow-hidden rounded-xl border border-border bg-card/70 transition-colors duration-300 hover:border-primary/40 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]"
    >
      <div className="relative border-b border-border lg:border-b-0 lg:border-r">
        {hasScreenshot ? (
          <ProjectMedia media={project.media} sizes="(min-width: 1280px) 520px, (min-width: 1024px) 45vw, 100vw" className="h-full" />
        ) : (
          <ProjectVisual project={project} className="h-full" />
        )}
        {!hasScreenshot && SHOW_TODOS && (
          <div className="absolute bottom-3 right-3 max-w-[80%]">
            <TodoNote item={project.media.image} />
          </div>
        )}
      </div>

      <div className="flex flex-col p-6 md:p-8">
        <h3 id={`${project.slug}-title`} className="font-heading text-2xl font-semibold text-foreground">
          {caseStudy ? (
            <Link to={caseStudyHref} className="transition-colors hover:text-primary">
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </h3>

        <p className="mt-3 text-pretty text-lead text-foreground">{project.built}</p>

        {problem ? (
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            <span className="mr-2 font-mono text-xs text-primary">Problem</span>
            {problem}
          </p>
        ) : (
          <TodoNote item={project.problem} className="mt-4" />
        )}

        {result ? (
          <p className="mt-3 font-medium text-foreground">{result}</p>
        ) : (
          <TodoNote item={project.result} className="mt-3" />
        )}

        <Pills items={project.tags} label={`${project.title} stack`} className="mt-5" />

        <div className="mt-6 flex flex-wrap items-center gap-3 lg:mt-auto lg:pt-6">
          {live && (
            <Button asChild size="sm" className="gap-2">
              <a href={live} target="_blank" rel="noopener noreferrer" data-track="project_demo_click" data-track-project={project.slug}>
                <ExternalLink size={15} aria-hidden="true" />
                Live demo
                <span className="sr-only">: {project.title} (opens in a new tab)</span>
              </a>
            </Button>
          )}
          {caseStudy && (
            <Button asChild size="sm" variant={live ? "outline" : "default"} className="gap-1.5">
              <Link to={caseStudyHref}>
                Read case study
                <span className="sr-only">: {project.title}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </Button>
          )}
          {github && (
            <Button asChild size="sm" variant="outline" className="gap-2">
              <a href={github} target="_blank" rel="noopener noreferrer" data-track="project_github_click" data-track-project={project.slug}>
                <Github size={15} aria-hidden="true" />
                GitHub
                <span className="sr-only">: {project.title} (opens in a new tab)</span>
              </a>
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
