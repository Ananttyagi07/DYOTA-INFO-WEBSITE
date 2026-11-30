import { chromium } from "playwright-core";
import fs from "node:fs"; import http from "node:http"; import path from "node:path";
const root = process.cwd(); const out = process.argv[2]; const fps = +process.argv[3]; const T = 16; const only = process.argv[4];
fs.mkdirSync(out, { recursive: true });
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split("?")[0])); fs.readFile(f, (e, d) => { if (e) { r.statusCode = 404; r.end(); return; } r.setHeader("content-type", f.endsWith(".html") ? "text/html" : f.endsWith(".js") || f.endsWith(".mjs") ? "text/javascript" : "application/octet-stream"); r.end(d); }); }).listen(0);
await new Promise((r) => srv.once("listening", r)); const PORT = srv.address().port;
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--enable-webgl"] });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
p.on("console", (m) => { if (m.type() === "error") console.log("PAGE:", m.text()); }); p.on("pageerror", (e) => console.log("PAGEERR:", e.message));
await p.goto(`http://localhost:${PORT}/scene.html`); await p.waitForFunction(() => window.READY, null, { timeout: 60000 });
const times = only ? only.split(",").map(Number) : Array.from({ length: T * fps }, (_, i) => i / fps);
const t0 = Date.now();
for (let i = 0; i < times.length; i++) {
  const d = await p.evaluate((t) => window.renderFrame(t), times[i]);
  fs.writeFileSync(path.join(out, (only ? "t" + times[i] : String(i).padStart(4, "0")) + ".jpg"), Buffer.from(d.split(",")[1], "base64"));
  if (i % 40 === 0) console.log(i, "/", times.length, ((Date.now() - t0) / 1000).toFixed(0) + "s");
}
await b.close(); srv.close();
