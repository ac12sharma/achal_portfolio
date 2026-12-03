import Section from "@/components/Section";
import { about } from "@/content/profile";

const AboutSection = () => (
  <Section id="about" title="About">
    <div className="max-w-[65ch] space-y-5 text-lead text-muted-foreground">
      {about.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  </Section>
);

export default AboutSection;
