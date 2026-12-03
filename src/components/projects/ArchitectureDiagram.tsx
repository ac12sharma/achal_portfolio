import { ArrowDown, ArrowRight } from "lucide-react";
import TodoNote from "@/components/TodoNote";
import type { Architecture, DiagramNode } from "@/content/projects";
import { cn } from "@/lib/utils";

const Node = ({ node, dashed }: { node: DiagramNode; dashed?: boolean }) => (
  <div className="relative">
    {node.parallel && (
      <>
        <span aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2 rounded-lg border border-border bg-card/40" />
        <span aria-hidden="true" className="absolute inset-0 translate-x-1 translate-y-1 rounded-lg border border-border bg-card/60" />
      </>
    )}
    <div
      className={cn(
        "relative rounded-lg border bg-card px-4 py-3",
        dashed ? "border-dashed border-border" : "border-primary/40",
      )}
    >
      <p className="font-medium leading-snug text-foreground">
        {node.label}
        {node.parallel && <span className="ml-1.5 font-mono text-xs text-primary">×N</span>}
      </p>
      {node.detail && <p className="mt-0.5 font-mono text-xs text-muted-foreground">{node.detail}</p>}
    </div>
  </div>
);

/** A responsive flow diagram: left-to-right on wide screens, top-to-bottom on phones. */
const ArchitectureDiagram = ({ architecture, title }: { architecture: Architecture; title: string }) => {
  const description = architecture.flow.map((n) => n.label).join(", then ");

  return (
    <figure>
      <div className="overflow-x-auto rounded-xl border border-border bg-background/60 p-5 md:p-6">
        <ol aria-label={`${title} architecture: ${description}`} className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
          {architecture.flow.map((node, i) => (
            <li key={node.label} className="flex flex-col items-stretch gap-2 lg:min-w-0 lg:flex-1 lg:flex-row lg:items-center">
              <div className="lg:min-w-0 lg:flex-1">
                <Node node={node} />
              </div>
              {i < architecture.flow.length - 1 && (
                <span aria-hidden="true" className="flex justify-center text-muted-foreground">
                  <ArrowDown size={16} className="lg:hidden" />
                  <ArrowRight size={16} className="hidden lg:block" />
                </span>
              )}
            </li>
          ))}
        </ol>
        {architecture.alongside && architecture.alongside.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-dashed border-border pt-5">
            <span className="text-sm text-muted-foreground">Alongside:</span>
            {architecture.alongside.map((node) => (
              <Node key={node.label} node={node} dashed />
            ))}
          </div>
        )}
      </div>
      <figcaption className="mt-3 text-sm text-muted-foreground">
        How the pieces fit together.
        <TodoNote item={architecture.verified} className="ml-2" />
      </figcaption>
    </figure>
  );
};

export default ArchitectureDiagram;
