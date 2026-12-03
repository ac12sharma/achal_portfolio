import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import ProjectCard from "@/components/projects/ProjectCard";
import { categories, moreProjectCards, type Category } from "@/content/projects";
import { SHOW_TODOS } from "@/content/todo";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

type Filter = Category | "All";

const MoreProjects = () => {
  const [filter, setFilter] = useState<Filter>("All");
  const moreProjects = moreProjectCards(SHOW_TODOS);
  const visible = filter === "All" ? moreProjects : moreProjects.filter((p) => p.categories.includes(filter));
  const options: Filter[] = ["All", ...categories.filter((c) => moreProjects.some((p) => p.categories.includes(c)))];

  return (
    <div className="mt-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h3 id="more-projects-title" className="font-heading text-xl font-semibold text-foreground">
          More projects
        </h3>
        <div role="group" aria-label="Filter projects by type" className="flex flex-wrap gap-2">
          {options.map((option) => {
            const count = option === "All" ? moreProjects.length : moreProjects.filter((p) => p.categories.includes(option)).length;
            const active = filter === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(option)}
                className={cn(
                  "min-h-9 rounded-full border px-3 py-1 text-sm transition-colors",
                  active
                    ? "border-primary/60 bg-primary/15 text-foreground"
                    : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground",
                )}
              >
                {option}
                <span className="ml-1.5 font-mono text-xs text-muted-foreground">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {filter === "All" ? `Showing all ${visible.length} projects` : `Showing ${visible.length} ${filter} projects`}
      </p>

      <ul aria-labelledby="more-projects-title" className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((project) => (
          <li key={project.title}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>

      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        Everything else on GitHub
        <ArrowUpRight size={15} aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </div>
  );
};

export default MoreProjects;
