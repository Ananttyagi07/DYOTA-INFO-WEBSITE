// Fails if any secret VALUE from .env.local (or any private-key shaped string) appears in files that are shipped to browsers.
// usage: node scripts/secret-scan.mjs   (run after `next build`)
import fs from "node:fs";
import path from "node:path";

const PUBLIC_VARS = /^(NEXT_PUBLIC_|BETTER_AUTH_URL|ADMIN_EMAILS|ALLOW_DEMO_ENROLL)/;
const secrets = [];
if (fs.existsSync(".env.local"))
  for (const l of fs.readFileSync(".env.local", "utf8").split("\n")) {
    const m = l.match(/^([A-Z0-9_]+)=(.+)$/);
    if (m && !PUBLIC_VARS.test(m[1]) && m[2].length >= 8 && m[1] !== "RAZORPAY_KEY_ID") secrets.push([m[1], m[2].replace(/^"|"$/g, "")]);
    if (m && m[1] === "DATABASE_URL") { try { const u = new URL(m[2]); if (u.password) secrets.push(["DATABASE_PASSWORD", u.password]); } catch {} }
  }
const patterns = [/postgres(ql)?:\/\/[^\s"']+:[^\s"']+@/i, /-----BEGIN [A-Z ]*PRIVATE KEY-----/, /rzp_(live|test)_[A-Za-z0-9]{10,}.{0,40}secret/i, /npg_[A-Za-z0-9]{10,}/];
const roots = [".next/static", "public"];
let files = 0; const hits = [];
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/\.(js|css|html|json|map|txt|svg)$/.test(e.name)) scan(p); } };
function scan(p) { files++; const s = fs.readFileSync(p, "utf8"); for (const [k, v] of secrets) if (s.includes(v)) hits.push(`${p}: contains value of ${k}`); for (const r of patterns) if (r.test(s)) hits.push(`${p}: matches ${r}`); if (/\.map$/.test(p)) hits.push(`${p}: source map shipped`); }
for (const r of roots) if (fs.existsSync(r)) walk(r);
console.log(`scanned ${files} public files for ${secrets.length} secret values`);
if (hits.length) { console.log("LEAKS:\n" + hits.join("\n")); process.exit(1); }
console.log("no secrets found in browser-visible files");
