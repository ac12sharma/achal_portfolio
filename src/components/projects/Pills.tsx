import { cn } from "@/lib/utils";

interface PillsProps {
  items: string[];
  label: string;
  className?: string;
}

const Pills = ({ items, label, className }: PillsProps) => (
  <ul aria-label={label} className={cn("flex flex-wrap gap-1.5", className)}>
    {items.map((item) => (
      <li
        key={item}
        className="whitespace-nowrap rounded-full border border-border px-2 py-0.5 font-mono text-xs text-muted-foreground"
      >
        {item}
      </li>
    ))}
  </ul>
);

export default Pills;
