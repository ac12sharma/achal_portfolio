import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
  /** Tighter spacing for short, consecutive sections (case studies). */
  compact?: boolean;
}

const Section = ({ id, title, children, compact }: SectionProps) => (
  <section id={id} aria-labelledby={`${id}-title`} className={compact ? "py-6 md:py-8" : "section-padding"}>
    <div className="container mx-auto">
      <div className={`grid gap-6 border-t border-border lg:grid-cols-[13rem_1fr] lg:gap-12 ${compact ? "pt-8" : "pt-10 md:pt-12"}`}>
        <h2
          id={`${id}-title`}
          className="font-heading text-title font-semibold text-foreground lg:sticky lg:top-24 lg:self-start"
        >
          {title}
        </h2>
        <div className="min-w-0" data-reveal>
          {children}
        </div>
      </div>
    </div>
  </section>
);

export default Section;
