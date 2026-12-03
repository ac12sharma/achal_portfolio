import Section from "@/components/Section";
import TodoNote from "@/components/TodoNote";
import { beyondCode } from "@/content/career";
import { filled } from "@/content/todo";

const BeyondCodeSection = () => (
  <Section id="beyond-code" title="Beyond code">
    <ul className="max-w-[65ch] space-y-4">
      {beyondCode.map((item) => {
        const detail = filled(item.detail);
        return (
          <li key={item.title}>
            <p className="font-medium text-foreground">{item.title}</p>
            {detail && <p className="mt-0.5 text-muted-foreground">{detail}</p>}
            <TodoNote item={item.detail} className="mt-1" />
          </li>
        );
      })}
    </ul>
  </Section>
);

export default BeyondCodeSection;
