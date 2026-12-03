// Renders the Open Graph image and favicon set with the site's own fonts.
// Run after changing the name/positioning line:  npm run images
// Needs a Chromium: uses CHROME_PATH if set, otherwise Playwright's default browser.
import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright-core";

const root = process.cwd();
const pub = path.join(root, "public");
// Inlined as data URLs: a page created with setContent() can't load file:// fonts.
const font = async (p) =>
  `data:font/woff2;base64,${(await fs.readFile(path.join(root, "node_modules", p))).toString("base64")}`;
const [display, sans, mono] = await Promise.all([
  font("@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-opsz-normal.woff2"),
  font("@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2"),
  font("@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2"),
]);

// Kept in sync with src/content/profile.ts by hand (this script runs outside Vite).
const NAME = ["Achal", "Sharma"];
const POSITIONING = "Full-stack engineer building AI-powered tools — from scrapers and agents to production APIs.";
const STATUS = "Open to graduate SWE roles · Dublin · Available now";
const DOMAIN = "achal-portfolio-xi.vercel.app";

const fonts = `
  @font-face { font-family: "Bricolage"; font-weight: 200 800; src: url(${display}) format("woff2"); }
  @font-face { font-family: "Plex"; font-weight: 400; src: url(${sans}) format("woff2"); }
  @font-face { font-family: "Plex Mono"; font-weight: 400; src: url(${mono}) format("woff2"); }
  * { margin: 0; box-sizing: border-box; }
  body { background: #080c16; }
`;

const og = `<!doctype html><html><head><style>${fonts}
  .card { position: relative; width: 1200px; height: 630px; overflow: hidden; padding: 64px 72px; color: #f1f5f9; font-family: Plex;
    background: radial-gradient(900px 500px at 85% 10%, rgba(59,130,246,.16), transparent 60%), #080c16; }
  .grid { position: absolute; inset: 0; background-image: radial-gradient(rgba(96,165,250,.18) 1px, transparent 1px); background-size: 28px 28px;
    mask-image: linear-gradient(110deg, transparent 35%, black 100%); }
  .pill { position: relative; display: inline-flex; align-items: center; gap: 12px; border: 1px solid #1e293b; border-radius: 999px; padding: 8px 18px;
    font-size: 22px; color: #94a3b8; background: rgba(15,23,42,.6); }
  .dot { width: 12px; height: 12px; border-radius: 50%; background: #34d399; }
  h1 { position: relative; margin-top: 30px; font-family: Bricolage; font-weight: 700; font-size: 150px; line-height: .88; letter-spacing: -.025em; }
  h1 span { display: block; } h1 span + span { color: #3b82f6; }
  p { position: relative; margin-top: 34px; max-width: 900px; font-size: 32px; line-height: 1.35; color: #e2e8f0; }
  .foot { position: absolute; left: 72px; right: 72px; bottom: 52px; display: flex; justify-content: space-between; font-family: "Plex Mono"; font-size: 22px; color: #64748b; }
  .bar { position: absolute; left: 0; top: 0; height: 6px; width: 100%; background: linear-gradient(90deg, #3b82f6, #60a5fa 60%, transparent); }
</style></head><body><div class="card"><div class="grid"></div><div class="bar"></div>
  <div class="pill"><span class="dot"></span>${STATUS}</div>
  <h1><span>${NAME[0]}</span><span>${NAME[1]}</span></h1>
  <p>${POSITIONING}</p>
  <div class="foot"><span>${DOMAIN}</span><span>Trinity College Dublin · BAI 2026</span></div>
</div></body></html>`;

const icon = (size) => `<!doctype html><html><head><style>${fonts}
  .i { width: ${size}px; height: ${size}px; display: grid; place-items: center; background: #080c16; border-radius: ${Math.round(size * 0.22)}px;
    font-family: Bricolage; font-weight: 800; font-size: ${Math.round(size * 0.5)}px; letter-spacing: -.04em; color: #f1f5f9; }
  .i b { color: #3b82f6; font-weight: 800; }
  body { background: transparent; }
</style></head><body><div class="i"><span>A<b>S</b></span></div></body></html>`;

// PNG-in-ICO container (supported by every current browser).
const toIco = (pngs) => {
  const header = Buffer.alloc(6 + 16 * pngs.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  let offset = header.length;
  pngs.forEach(({ size, data }, i) => {
    const e = 6 + 16 * i;
    header.writeUInt8(size >= 256 ? 0 : size, e);
    header.writeUInt8(size >= 256 ? 0 : size, e + 1);
    header.writeUInt16LE(1, e + 4);
    header.writeUInt16LE(32, e + 6);
    header.writeUInt32LE(data.length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...pngs.map((p) => p.data)]);
};

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const shoot = async (html, width, height, transparent = false) => {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const buf = await page.screenshot({ type: "png", omitBackground: transparent, clip: { x: 0, y: 0, width, height } });
  await page.close();
  return buf;
};

await fs.writeFile(path.join(pub, "og.png"), await shoot(og, 1200, 630));
const sizes = { 16: null, 32: null, 180: "apple-touch-icon.png", 192: "icon-192.png", 512: "icon-512.png" };
const pngs = {};
for (const [size, file] of Object.entries(sizes)) {
  pngs[size] = await shoot(icon(Number(size)), Number(size), Number(size), true);
  if (file) await fs.writeFile(path.join(pub, file), pngs[size]);
}
await fs.writeFile(path.join(pub, "favicon.ico"), toIco([16, 32].map((s) => ({ size: s, data: pngs[s] }))));
await browser.close();
console.log("wrote public/og.png, favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png");
