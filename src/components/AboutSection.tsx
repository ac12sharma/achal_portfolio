import Section from "@/components/Section";
import { about } from "@/content/profile";

const AboutSection = () => (
  <Section id="about" title="About">
    <p className="max-w-[72ch] text-pretty text-lead text-muted-foreground md:text-xl md:leading-relaxed">{about}</p>
  </Section>
);

export default AboutSection;
