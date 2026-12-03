import RichText from "@/components/RichText";
import Section from "@/components/Section";
import { experience, otherRoles } from "@/content/career";

const ExperienceSection = () => (
  <Section id="experience" title="Experience">
    <ol className="space-y-14">
      {experience.map((exp) => (
        <li key={exp.role} className="grid gap-2 lg:grid-cols-[9rem_1fr] lg:gap-8">
          <p className="pt-1.5 font-mono text-sm text-muted-foreground">{exp.dates}</p>
          <div>
            <h3 className="font-heading text-xl font-semibold text-foreground">{exp.role}</h3>
            <p className="mt-1 text-muted-foreground">
              {exp.company}
              {exp.location && <span className="text-muted-foreground/80"> · {exp.location}</span>}
            </p>
            <ul className="mt-4 max-w-[62ch] list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-border">
              {exp.points.map((point) => (
                <li key={point}>
                  <RichText text={point} />
                </li>
              ))}
            </ul>
            {exp.tech && <p className="mt-4 font-mono text-xs text-muted-foreground">{exp.tech.join(" · ")}</p>}
          </div>
        </li>
      ))}
      {otherRoles.map((r) => (
        <li key={r.role} className="grid gap-2 lg:grid-cols-[9rem_1fr] lg:gap-8">
          <p className="pt-1 font-mono text-sm text-muted-foreground">{r.dates}</p>
          <div>
            <h3 className="font-heading text-lg font-semibold text-foreground">
              {r.role} <span className="font-body text-base font-normal text-muted-foreground">· {r.company}, {r.location}</span>
            </h3>
            <p className="mt-1 max-w-[62ch] leading-relaxed text-muted-foreground">{r.summary}</p>
          </div>
        </li>
      ))}
    </ol>
  </Section>
);

export default ExperienceSection;
