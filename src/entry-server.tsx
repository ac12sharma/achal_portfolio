import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";

export { SITE_URL, headFor, prerenderPaths, renderHead } from "./seo";

/** Used only at build time by scripts/prerender.mjs. */
export const render = (url: string) =>
  renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
