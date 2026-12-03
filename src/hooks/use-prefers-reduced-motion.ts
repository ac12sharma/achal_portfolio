import { useEffect, useState } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

/** False during server rendering and the first client render, so hydration matches. */
export const usePrefersReducedMotion = () => {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const update = () => setReduce(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduce;
};
