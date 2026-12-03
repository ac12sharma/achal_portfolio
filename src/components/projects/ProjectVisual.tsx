import type { DiagramNode, FeaturedProject } from "@/content/projects";
import { filled } from "@/content/todo";
import { cn } from "@/lib/utils";

/**
 * Stand-in for a screenshot: a compact architecture view drawn from the project's own diagram
 * data and stack tags (nothing invented). Replaced automatically once a screenshot exists.
 */
const ProjectVisual = ({ project, className }: { project: FeaturedProject; className?: string }) => {
  const architecture = filled(project.caseStudy.architecture);
  const flow: DiagramNode[] = architecture?.flow ?? project.tags.map((label) => ({ label }));
  const alongside = architecture?.alongside ?? [];
  const label = `${project.title} architecture: ${flow.map((n) => n.label).join(", then ")}`;

  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "relative flex min-h-[18rem] flex-col overflow-hidden bg-background",
        "bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.14),transparent_60%)]",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(hsl(var(--primary)/0.13)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />

      <div aria-hidden="true" className="relative flex items-center gap-2 border-b border-border/80 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="ml-2 truncate font-mono text-xs text-muted-foreground">
          {project.slug} <span className="text-border">/</span> architecture
        </span>
      </div>

      <ol aria-hidden="true" className="relative flex-1 px-5 py-5 sm:px-7">
        {flow.map((node, i) => (
          <li key={node.label} className="relative flex gap-4 pb-3 last:pb-0">
            {i < flow.length - 1 && (
              <span className="absolute left-[5px] top-4 h-full w-px bg-gradient-to-b from-primary/60 to-primary/15" />
            )}
            <span className="relative mt-1.5 h-[11px] w-[11px] shrink-0 rounded-full border-2 border-primary bg-background shadow-[0_0_10px_hsl(var(--primary)/0.6)]" />
            <div className={cn("min-w-0 flex-1 max-w-[19rem] rounded-md border border-border bg-card/80 px-3 py-1.5", node.parallel && "shadow-[3px_3px_0_hsl(var(--border)),6px_6px_0_hsl(var(--border)/0.6)]")}>
              <p className="truncate text-sm font-medium text-foreground">
                {node.label}
                {node.parallel && <span className="ml-1.5 font-mono text-xs text-primary">×N</span>}
              </p>
              {node.detail && <p className="truncate font-mono text-[11px] text-muted-foreground">{node.detail}</p>}
            </div>
          </li>
        ))}
      </ol>

      <div aria-hidden="true" className="relative flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-dashed border-border/80 px-5 py-3 font-mono text-[11px] text-muted-foreground sm:px-7">
        {alongside.map((node) => (
          <span key={node.label}>
            <span className="text-primary">+</span> {node.label}
          </span>
        ))}
        <span className="truncate">
          <span className="text-primary">$</span> {project.tags.slice(0, 5).join(" · ").toLowerCase()}
        </span>
      </div>
    </div>
  );
};

export default ProjectVisual;
