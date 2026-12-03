/**
 * Placeholder for a fact that isn't known yet. Never replace one with a guess.
 * TODOs are visible (dashed amber badges) in `npm run dev` or when VITE_SHOW_TODOS=true,
 * and hidden in production builds so the live site never shows "TODO".
 */
export interface Todo {
  readonly todo: string;
}

export type Maybe<T> = T | Todo;

export const TODO = (note: string): Todo => ({ todo: note });

export const isTodo = (value: unknown): value is Todo =>
  typeof value === "object" && value !== null && "todo" in value;

/** The value if it has been filled in, otherwise undefined. */
export const filled = <T>(value: Maybe<T> | undefined): T | undefined =>
  value === undefined || isTodo(value) ? undefined : value;

export const SHOW_TODOS = import.meta.env.DEV || import.meta.env.VITE_SHOW_TODOS === "true";
