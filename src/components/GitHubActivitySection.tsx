import Section from "@/components/Section";
import { profile } from "@/content/profile";

const GitHubActivitySection = () => (
  <Section id="github" title="GitHub activity">
    <figure>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="GitHub contribution graph (scrolls horizontally on small screens)">
        <img
          src={`https://ghchart.rshah.org/3b82f6/${profile.githubHandle}`}
          alt="ac12sharma's GitHub contribution graph for the past year"
          width={663}
          height={104}
          className="h-auto w-full min-w-[640px] max-w-4xl"
          loading="lazy"
          decoding="async"
        />
      </div>
      <figcaption className="mt-4 text-sm text-muted-foreground">
        Contributions over the past year ·{" "}
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-primary"
        >
          @ac12sharma
        </a>
      </figcaption>
    </figure>
  </Section>
);

export default GitHubActivitySection;
