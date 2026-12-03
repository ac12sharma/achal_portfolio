import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import App from "./App.tsx";
import { ANALYTICS_ENABLED, installClickTracking } from "./lib/analytics";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource/ibm-plex-sans/latin-400.css";
import "@fontsource/ibm-plex-sans/latin-500.css";
import "@fontsource/ibm-plex-sans/latin-600.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./index.css";

const container = document.getElementById("root")!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
      {ANALYTICS_ENABLED && <Analytics />}
    </BrowserRouter>
  </StrictMode>
);

installClickTracking();

// Production pages are prerendered (scripts/prerender.mjs); dev starts from an empty root.
if (container.firstElementChild) hydrateRoot(container, app);
else createRoot(container).render(app);
