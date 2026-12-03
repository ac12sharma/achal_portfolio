type Props = Record<string, string>;

/** Analytics event. Wired to Vercel Analytics in a later step; a no-op until then. */
export const track = (_event: string, _props?: Props) => undefined;
