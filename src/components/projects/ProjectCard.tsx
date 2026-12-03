import { ExternalLink, Github } from "lucide-react";
import TiltCard from "@/components/TiltCard";
import TodoNote from "@/components/TodoNote";
import Pills from "@/components/projects/Pills";
import type { Project } from "@/content/projects";
import { filled } from "@/content/todo";

const iconLink =
  "-m-1.5 rounded p-1.5 text-muted-foreground transition-colors hover:text-foreground";

const ProjectCard = ({ project }: { project: Project }) => {
  const github = filled(project.github);
  const live = filled(project.live);

  return (
    <TiltCard className="relative h-full rounded-lg border border-border bg-card/70 p-6 transition-colors duration-300 focus-within:border-primary/50 hover:border-primary/40">
      <div className="relative flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h4 className="font-heading text-lg font-semibold leading-snug text-foreground">{project.title}</h4>
            {project.badge && (
              <p className="mt-1.5 inline-block rounded-full bg-primary/15 px-2 py-0.5 font-mono text-xs text-primary">
                {project.badge}
              </p>
            )}
          </div>
          {(github || live) && (
            <div className="flex shrink-0 items-center gap-4 pt-0.5">
              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="GitHub"
                  aria-label={`${project.title} on GitHub (opens in a new tab)`}
                  data-track="project_github_click"
                  data-track-project={project.title}
                  className={iconLink}
                >
                  <Github size={18} aria-hidden="true" />
                </a>
              )}
              {live && (
                <a
                  href={live}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Live demo"
                  aria-label={`${project.title} live demo (opens in a new tab)`}
                  data-track="project_demo_click"
                  data-track-project={project.title}
                  className={iconLink}
                >
                  <ExternalLink size={18} aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
        <p className="mt-3 flex-1 text-pretty leading-relaxed text-muted-foreground">{project.description}</p>
        <div className="mt-2 flex flex-col items-start gap-1">
          <TodoNote item={project.detail} />
          <TodoNote item={project.github} />
          <TodoNote item={project.live} />
        </div>
        <Pills items={project.tech} label="Tech stack" className="mt-5" />
      </div>
    </TiltCard>
  );
};

export default ProjectCard;
