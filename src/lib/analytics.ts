import { track as vercelTrack } from "@vercel/analytics";

type Props = Record<string, string>;

/**
 * Vercel only serves /_vercel/insights/* on its own deployments (once Web Analytics is switched on
 * for the project). Vercel exposes VITE_VERCEL_ENV to Vite builds; locally it's undefined.
 */
export const ANALYTICS_ENABLED = Boolean(import.meta.env.VITE_VERCEL_ENV);

/** Custom events. Note: Vercel records custom events on Pro/Enterprise plans; page views work on Hobby. */
export const track = (event: string, props?: Props) => {
  if (ANALYTICS_ENABLED) vercelTrack(event, props);
};

/**
 * One delegated listener for every element with data-track="event", so links stay plain <a> tags.
 * Extra data-track-* attributes become event properties (e.g. data-track-project="coding-agent").
 */
export const installClickTracking = () => {
  document.addEventListener(
    "click",
    (e) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>("[data-track]");
      if (!el) return;
      const props: Props = {};
      for (const [key, value] of Object.entries(el.dataset)) {
        if (key.startsWith("track") && key !== "track" && value) {
          props[key.slice(5, 6).toLowerCase() + key.slice(6)] = value;
        }
      }
      track(el.dataset.track!, props);
    },
    { capture: true },
  );
};
