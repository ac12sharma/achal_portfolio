import Section from "@/components/Section";
import SkillIcon from "@/components/SkillIcon";
import { skillGroups } from "@/content/career";

const SkillsSection = () => (
  <Section id="skills" title="Skills">
    <dl className="divide-y divide-border">
      {skillGroups.map((group) => (
        <div key={group.title} className="grid gap-3 py-5 first:pt-1 lg:grid-cols-[9rem_1fr] lg:gap-8">
          <dt className="pt-1 text-sm text-muted-foreground">{group.title}</dt>
          <dd>
            <ul className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="inline-flex items-center gap-2 rounded-md border border-border bg-card/50 px-2.5 py-1.5 text-sm text-foreground"
                >
                  <span className="text-muted-foreground">
                    <SkillIcon name={skill.icon} size={15} />
                  </span>
                  {skill.name}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  </Section>
);

export default SkillsSection;
