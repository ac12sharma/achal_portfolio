import { SHOW_TODOS, isTodo, type Todo } from "@/content/todo";
import { cn } from "@/lib/utils";

interface TodoNoteProps {
  item: unknown;
  className?: string;
}

/** Renders a visible marker for an unfilled TODO in dev; renders nothing in production. */
const TodoNote = ({ item, className }: TodoNoteProps) => {
  if (!SHOW_TODOS || !isTodo(item)) return null;
  return (
    <span
      className={cn(
        "inline-block rounded border border-dashed border-amber-400/70 bg-amber-400/10 px-2 py-0.5 font-mono text-xs text-amber-300",
        className,
      )}
    >
      TODO: {(item as Todo).todo}
    </span>
  );
};

export default TodoNote;
