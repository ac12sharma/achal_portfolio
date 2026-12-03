import Section from "@/components/Section";
import TodoNote from "@/components/TodoNote";
import { education } from "@/content/profile";
import { filled } from "@/content/todo";

const EducationSection = () => {
  const classification = filled(education.classification);
  return (
    <Section id="education" title="Education">
      <div className="grid gap-2 lg:grid-cols-[9rem_1fr] lg:gap-8">
        <p className="pt-1.5 font-mono text-sm text-muted-foreground">
          Graduated {education.graduated}
        </p>
        <div>
          <h3 className="font-heading text-xl font-semibold text-foreground">{education.school}</h3>
          <p className="mt-1 text-muted-foreground">
            {education.degree}
            {classification && ` · ${classification}`}
          </p>
          <TodoNote item={education.classification} className="mt-2" />
        </div>
      </div>
    </Section>
  );
};

export default EducationSection;
