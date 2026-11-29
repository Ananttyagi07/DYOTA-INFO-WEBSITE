// Renders the vector logo files to PNG (favicon, apple icon, OG lockup) with headless Chrome.
// usage: node scripts/brand/render_png.mjs      (needs google-chrome and playwright-core)
import { chromium } from "playwright-core";
import fs from "node:fs";

const mark = fs.readFileSync("public/brand/mark.svg", "utf8");
const lockup = fs.readFileSync("public/brand/lockup.svg", "utf8");
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
async function shot(html, w, h, out, transparent = false) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.setContent(`<body style="margin:0">${html}</body>`);
  await p.screenshot({ path: out, omitBackground: transparent });
  await p.close();
}
const tile = (size, pad) => `<div style="width:${size}px;height:${size}px;background:#e9ebee;display:grid;place-items:center"><div style="width:${size - pad * 2}px;height:${size - pad * 2}px">${mark.replace("<svg ", '<svg width="100%" height="100%" ')}</div></div>`;
await shot(tile(512, 96), 512, 512, "src/app/icon.png");
await shot(tile(180, 34), 180, 180, "src/app/apple-icon.png");
await shot(`<div style="width:900px;height:610px;background:transparent">${lockup.replace("<svg ", '<svg width="900" height="610" ')}</div>`, 900, 610, "public/brand/og-lockup.png", true);
await shot(`<div style="width:512px;height:512px">${mark.replace("<svg ", '<svg width="512" height="512" ')}</div>`, 512, 512, "public/brand/mark.png", true);
await b.close();
console.log("png ok");
