import { Download, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import TodoNote from "@/components/TodoNote";
import { education, profile, proofPoints } from "@/content/profile";
import { isTodo } from "@/content/todo";

const iconLink =
  "inline-flex h-11 w-11 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground";

const HeroSection = () => {
  const proofs = proofPoints.filter((p) => !isTodo(p.value));
  const missing = proofPoints.filter((p) => isTodo(p.value));

  return (
    <section className="relative flex min-h-[100svh] items-end pb-10 pt-24 md:pb-14">
      <div className="container mx-auto">
        <p className="hero-fade mb-5 inline-flex max-w-full items-center gap-2 rounded-2xl sm:rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground sm:text-sm">
          <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
          <span>{profile.status.join(" · ")}</span>
        </p>

        <h1 className="font-heading text-display font-bold text-foreground">
          <span className="block overflow-hidden pb-[0.08em] pt-[0.04em]">
            <span className="hero-line block">Achal</span>
          </span>
          <span className="block overflow-hidden pb-[0.08em] pt-[0.04em]">
            <span className="hero-line hero-line-2 block text-primary">Sharma</span>
          </span>
        </h1>

        <div className="hero-fade hero-fade-late mt-6 grid gap-7 md:mt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
          <div className="max-w-[56ch]">
            <p className="text-lead text-foreground md:text-xl md:leading-relaxed">{profile.positioning}</p>
            <p className="mt-2 text-muted-foreground">
              {education.degree}, {education.school} · {education.graduated.split(" ").pop()}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <a href="#work">View my work</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="gap-2">
              <a href={profile.cv.href} download={profile.cv.downloadName} data-track="cv_download" data-track-location="hero">
                <Download size={16} aria-hidden="true" />
                Download CV
              </a>
            </Button>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className={iconLink}>
              <Github size={18} aria-hidden="true" />
              <span className="sr-only">GitHub profile (opens in a new tab)</span>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={iconLink}>
              <Linkedin size={18} aria-hidden="true" />
              <span className="sr-only">LinkedIn profile (opens in a new tab)</span>
            </a>
          </div>

          <dl className="grid gap-x-10 gap-y-5 border-t border-border pt-5 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-3">
            {proofs.map(({ value, label }) => (
              <div key={label as string} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm text-muted-foreground">{label as string}</dt>
                <dd className="font-heading text-3xl font-semibold text-foreground">{value as string}</dd>
              </div>
            ))}
            {missing.map((p, i) => (
              <div key={i}>
                <TodoNote item={p.value} />
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
