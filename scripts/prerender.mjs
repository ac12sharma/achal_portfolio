// Writes static HTML for every route after `vite build`, so content, meta tags and
// JSON-LD are in the HTML before any JavaScript runs (fast first paint, link previews, SEO).
import fs from "node:fs/promises";
import fsSync from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const { render, headFor, renderHead, prerenderPaths, SITE_URL } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);

const template = await fs.readFile(path.join(dist, "index.html"), "utf8");
const HEAD = /<!--head:start-->[\s\S]*?<!--head:end-->/;
if (!HEAD.test(template) || !template.includes("<!--app-->")) {
  throw new Error("index.html is missing the <!--head:start/end--> or <!--app--> markers");
}

// Preload the two fonts visible above the fold so text paints in its final face sooner.
const assets = await fs.readdir(path.join(dist, "assets"));
const preloads = ["bricolage-grotesque-latin-opsz-normal-", "ibm-plex-sans-latin-400-normal-"]
  .map((prefix) => assets.find((f) => f.startsWith(prefix) && f.endsWith(".woff2")))
  .filter(Boolean)
  .map((file) => `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />`);

// Inline the (small) stylesheet so first paint doesn't wait for a second request.
const CSS_LINK = /<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/;
const cssHref = template.match(CSS_LINK)?.[1];
const shell = cssHref
  ? template.replace(CSS_LINK, () => `<style>${fsSync.readFileSync(path.join(dist, cssHref), "utf8")}</style>`)
  : template;

const page = (url) =>
  shell
    .replace(HEAD, [renderHead(headFor(url)), ...preloads].join("\n    "))
    .replace("<!--app-->", render(url));

const write = async (file, html) => {
  const target = path.join(dist, file);
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, html);
  console.log(`  prerendered ${file}`);
};

const paths = prerenderPaths();
for (const url of paths) {
  // vercel.json sets cleanUrls, so /projects/x is served from projects/x.html
  await write(url === "/" ? "index.html" : `${url.slice(1)}.html`, page(url));
}
await write("404.html", page("/404"));

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${SITE_URL}${p}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`;
await write("sitemap.xml", sitemap);

await fs.rm(ssrDir, { recursive: true, force: true });
