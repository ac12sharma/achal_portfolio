import { useEffect, useState } from "react";

/** False on the server and during hydration; true after the first client render. */
export const useMounted = () => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
};
