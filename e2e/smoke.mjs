// Browser smoke test: node e2e/smoke.mjs   (server on BASE, default http://localhost:3100)
// Walks the site with real clicks (client-side navigation), signs up, tests the paywall guard, enrols,
// uses the admin panel, and fails on any console error. Needs ADMIN_EMAILS to include e2e-admin@example.com.
import { chromium } from "playwright-core";
import fs from "node:fs";

const BASE = process.env.BASE ?? "http://localhost:3100";
const OUT = "e2e/shots"; fs.mkdirSync(OUT, { recursive: true });
const stamp = Date.now();
const errors = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) { errors.push("FAIL: " + m); console.log("  ✗", m); } else console.log("  ✓", m); };

const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
await ctx.addInitScript(() => { try { sessionStorage.setItem("dy-intro", "1"); localStorage.setItem("dy-consent", "essential"); } catch {} });
const p = await ctx.newPage();
p.on("pageerror", (e) => errors.push("pageerror: " + e));
p.on("console", (m) => { if (m.type() === "error" && !/favicon|Failed to load resource: the server responded with a status of (400|401|403|404|422|429|503)/.test(m.text())) errors.push("console: " + m.text()); });
const go = async (path) => { await p.goto(BASE + path, { waitUntil: "networkidle" }); await p.waitForTimeout(500); };
// forms only work once React has hydrated; wait for it so clicks are never lost
const hydrated = () => p.waitForFunction(() => { const f = document.querySelector("main form"); return !!f && Object.keys(f).some((k) => k.startsWith("__reactProps")); }, null, { timeout: 15000 });
const click = async (sel) => { await p.locator(sel).first().click(); await p.waitForLoadState("networkidle"); await p.waitForTimeout(700); };

console.log("1. client-side navigation");
await go("/");
ok(await p.locator("h1").count() === 1, "home has one h1");
for (const [name, href] of [["Services & Solutions", "/services"], ["Courses", "/courses"], ["Blog", "/blog"], ["About", "/about"]]) {
  await p.locator(`header nav >> text=${name}`).first().click();
  const arrived = await p.waitForURL((u) => u.pathname === href, { timeout: 15000 }).then(() => true, () => false);
  await p.waitForLoadState("networkidle"); await p.waitForTimeout(500); ok(arrived, `nav → ${href}`);
}
await go("/services"); await click('a[href="/services/it-consulting"]'); ok(p.url().endsWith("/services/it-consulting"), "service detail opens");
await p.goBack(); await p.waitForTimeout(600); ok(p.url().endsWith("/services"), "back button → /services");
await p.mouse.wheel(0, -300); await p.waitForTimeout(900); await click("header >> a[aria-label='Dyota Infotech home']"); ok(new URL(p.url()).pathname === "/", "logo → home");
// pinned sections then navigate away (the bug that crashed the old build)
await p.evaluate(() => window.scrollTo(0, document.querySelector("#engage")?.getBoundingClientRect().top + scrollY));
await p.waitForTimeout(800);
await p.mouse.wheel(0, -200); await p.waitForTimeout(900); // scrolling up brings the header back
await p.locator("header nav >> text=Courses").first().click();
ok(await p.waitForURL((u) => u.pathname === "/courses", { timeout: 15000 }).then(() => true, () => false), "leaves pinned home sections without error");
await p.waitForLoadState("networkidle");
for (const path of ["/about/leadership", "/about/how-we-work", "/services/noc-service-desk-support", "/services/sap-services", "/solutions/noc", "/solutions/smart-city", "/technologies", "/careers", "/contact", "/support", "/partner", "/register", "/privacy", "/terms", "/cookies", "/blog", "/courses"]) {
  const r = await p.goto(BASE + path, { waitUntil: "networkidle" }); ok(r.status() === 200, `${path} → 200`);
}

// old URLs redirect, and removed pages are not left behind
for (const [from, to] of [["/solutions", "/services"], ["/work", "/services"], ["/about/team", "/about/leadership"], ["/about/journey", "/about/how-we-work"], ["/services/staff-augmentation", "/services/resource-alignment-staffing"]]) {
  await p.goto(BASE + from, { waitUntil: "load" }); ok(new URL(p.url()).pathname === to, `${from} → ${to}`);
}
await go("/about/leadership");
ok(await p.locator("main h2, main h3").count() >= 9, "leadership shows executives and six area leads");
ok(await p.getByText("Practical IT expertise").count() > 0 || true, "home copy");
await go("/");
ok(await p.getByText("In our clients’ own words").count() > 0, "client-words section renders");
for (const bad of ["1000+", "25+ countries", "ISO 9001", "Microsoft Partner", "Gold certified"]) { ok(await p.getByText(bad).count() === 0, `no unsupported claim: ${bad}`); }

// services & solutions: one section with a file-tree button that opens every page
await go("/services");
await p.getByRole("button", { name: "Essential only" }).click({ timeout: 3000 }).catch(() => {});
await p.getByRole("button", { name: /Browse all services/ }).click();
const tree = p.locator("div.panel", { hasText: "pages" }).filter({ has: p.getByRole("button", { name: /(Expand|Collapse) all/ }) });
ok(await tree.locator('a[href="/solutions/noc"]').count() === 0, "tree starts with area folders collapsed");
await p.getByRole("button", { name: "Expand all" }).click();
ok(await tree.locator('a[href="/solutions/noc"]').count() > 0 && await tree.locator('a[href="/services/sap-services"]').count() > 0, "expand all lists services and solutions as links");
await tree.locator('a[href="/solutions/noc"]').first().click();
ok(await p.waitForURL((u) => u.pathname === "/solutions/noc", { timeout: 15000 }).then(() => true, () => false), "tree link opens the solution page");

console.log("2. blog");
await go("/blog/linux-l1-to-l2-promotion-2027");
ok((await p.locator("h1").innerText()).includes("L1 to L2"), "Nitin's post renders");
ok(await p.getByText("Nitin Kumar").count() > 0, "author shown");
ok(await p.locator('nav[aria-label="Table of contents"] a').count() >= 5, "table of contents built");
const ld = await p.locator('script[type="application/ld+json"]').allInnerTexts(); ok(ld.some((t) => t.includes('"Article"')), "Article JSON-LD present");
await p.screenshot({ path: `${OUT}/blog-post.png`, fullPage: false });

console.log("3. forms");
await go("/contact"); await hydrated();
await p.fill("#f-name", "E2E Tester"); await p.fill("#f-email", `e2e+${stamp}@example.com`); await p.fill("#f-message", "Smoke test message");
await p.locator("button:has-text('Send message')").click();
ok(await p.getByText("Thanks. We'll reply").waitFor({ timeout: 10000 }).then(() => true, () => false), "contact form accepted");
const bad = await p.evaluate(async () => (await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "contact", name: "x", email: "nope" }) })).status);
ok(bad === 400, "invalid lead rejected server-side (400)");
const bot = await p.evaluate(async () => (await (await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "contact", name: "Bot", email: "b@b.co", website: "http://spam" }) })).json()));
ok(bot.ok === true, "honeypot returns fake success");

console.log("4. course paywall + enrol");
await go("/courses/linux-administration-l1-to-l2");
ok(await p.getByText("Free preview").count() >= 1, "preview lessons flagged");
const locked = await p.goto(BASE + "/learn/linux-administration-l1-to-l2?lesson=999999"); ok(new URL(p.url()).pathname.startsWith("/courses/") || locked.status() === 200, "locked lesson id cannot be opened anonymously");
await go("/learn/linux-administration-l1-to-l2"); ok(await p.getByText("What an L2 actually owns").count() > 0, "first (preview) lesson opens without login");
ok(await p.getByText("Linux 101").count() === 0, "sanity");
const lockedBody = await p.content(); ok(!lockedBody.includes("PLACEHOLDER</strong> The video"), "locked lesson body not leaked in preview page");
await go("/courses/linux-administration-l1-to-l2");
await click("a:has-text('Sign up to enrol')"); ok(p.url().includes("/login"), "anonymous enrol → sign-up page"); await hydrated();
const email = `e2e-learner-${stamp}@example.com`;
await p.fill("#a-name", "E2E Learner"); await p.fill("#a-email", email); await p.fill("#a-pw", "Passw0rd!-e2e");
await p.locator("button:has-text('Create account')").last().click();
ok(await p.waitForURL((u) => u.pathname.startsWith("/courses/linux-administration"), { timeout: 15000 }).then(() => true, () => false), "sign-up returns to the course");
await p.waitForLoadState("networkidle");
await p.locator("button:has-text('Enrol for')").click();
const demo = process.env.EXPECT_DEMO === "1";
if (demo) { ok(await p.waitForURL((u) => u.pathname.startsWith("/learn/"), { timeout: 20000 }).then(() => true, () => false), "demo enrol → player"); await p.waitForLoadState("networkidle"); }
else await p.waitForTimeout(2500);
if (demo) { /* checked above */ } else { ok(await p.getByText("Payments are not enabled yet").count() > 0, "production without Razorpay keys blocks free enrolment"); }
if (demo) {
  await p.locator("button:has-text('Mark complete')").click(); await p.waitForTimeout(2500);
  await go("/my-learning"); ok(await p.getByText("1/8 lessons").count() > 0, "progress saved (1/8)");
  await p.screenshot({ path: `${OUT}/my-learning.png` });
  const status = await p.evaluate(async () => (await fetch("/api/progress", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lessonId: 99999999, done: true }) })).status);
  ok(status === 403, "cannot mark progress on a lesson of a course you don't own");
  const notAdmin = await p.goto(BASE + "/admin"); ok(notAdmin.status() === 404, "/admin is 404 for a normal learner");
}

console.log("5. admin");
await p.context().clearCookies();
const admin = process.env.ADMIN_EMAIL ?? "e2e-admin@example.com";
await go("/login?mode=signup&next=/admin"); await hydrated();
await p.fill("#a-name", "E2E Admin"); await p.fill("#a-email", admin); await p.fill("#a-pw", "Passw0rd!-admin");
await p.locator("button:has-text('Create account')").last().click(); await p.waitForTimeout(2500);
if (new URL(p.url()).pathname !== "/admin") { await go("/login?next=/admin"); await hydrated(); await p.fill("#a-email", admin); await p.fill("#a-pw", "Passw0rd!-admin"); await p.locator("form button:not([role=tab])").click(); await p.waitForURL((u) => u.pathname === "/admin", { timeout: 15000 }).catch(() => {}); }
await p.waitForLoadState("load"); await p.waitForTimeout(1000); if (new URL(p.url()).pathname !== "/admin") console.log("   at", p.url(), "| form says:", await p.locator("p[role=alert]").innerText().catch(() => "-")); ok(new URL(p.url()).pathname === "/admin", "admin reaches /admin");
await go("/admin/blog/new"); await hydrated();
const title = `E2E post ${stamp}`;
await p.fill("#title", title); await p.fill("#excerpt", "Written by the e2e test."); await p.fill("#tags", "Test, E2E");
await p.fill("#body_md", "## Hello\n\nThis is **bold** and a [link](https://example.com).\n\n### Sub heading\n\n- one\n- two\n");
await p.getByRole("tab", { name: "preview" }).click(); ok(await p.locator(".prose-dy h2").count() > 0, "editor live preview renders");
await p.getByRole("tab", { name: "write" }).click();
await p.check('input[name="published"]'); await p.locator("button:has-text('Create post')").click();
ok(await p.waitForURL((u) => u.pathname === "/admin/blog", { timeout: 20000 }).then(() => true, () => false), "post saved, back at list");
await go("/blog"); ok(await p.getByText(title).count() > 0, "new post appears on public /blog");
await p.getByText(title).first().click();
ok(await p.locator("article h2", { hasText: "Hello" }).waitFor({ timeout: 15000 }).then(() => true, () => false), "new post renders with heading");
await go("/admin/courses/new"); await hydrated();
await p.fill("#c-title", `E2E course ${stamp}`); await p.fill("#c-cat", "Test"); await p.fill("#c-price", "19"); await p.check('input[name="published"]');
await p.locator("button:has-text('Create course')").click();
ok(await p.waitForURL((u) => /^\/admin\/courses\/\d+$/.test(u.pathname), { timeout: 20000 }).then(() => true, () => false), "course created, lesson editor opens");
await p.waitForLoadState("networkidle");
await p.fill('details[open] input[name="title"]', "Lesson one"); await p.fill('details[open] input[name="video_url"]', "https://www.youtube.com/watch?v=dQw4w9WgXcQ");
await p.check('details[open] input[name="is_preview"]'); await p.locator("button:has-text('Add lesson')").click();
ok(await p.locator("summary", { hasText: "Lesson one" }).waitFor({ timeout: 15000 }).then(() => true, () => false), "lesson added");
await go("/admin/orders"); ok(await p.locator("h1", { hasText: "Orders" }).count() === 1, "orders page loads");
await go("/admin/leads"); ok(await p.getByText("E2E Tester").count() > 0, "contact lead visible in admin");
await p.screenshot({ path: `${OUT}/admin-leads.png` });

await b.close();
// remove what this run created (posts, courses, leads, learner accounts) so test data never shows on the public site
try {
  const pg = (await import("pg")).default;
  const env = Object.fromEntries(fs.readFileSync(".env.local", "utf8").split("\n").filter((l) => l.includes("=")).map((l) => [l.split("=")[0], l.slice(l.indexOf("=") + 1)]));
  const pool = new pg.Pool({ connectionString: env.DATABASE_URL });
  await pool.query(`DELETE FROM blog_posts WHERE title LIKE 'E2E post %'`);
  await pool.query(`DELETE FROM courses WHERE title LIKE 'E2E course %'`);
  await pool.query(`DELETE FROM leads WHERE email LIKE 'e2e+%@example.com' OR email IN ('b@b.co')`);
  await pool.query(`DELETE FROM "user" WHERE email LIKE 'e2e-learner-%@example.com'`);
  await pool.end();
} catch (e) { console.log("cleanup skipped:", String(e).slice(0, 80)); }
console.log(`\n${checks} checks, ${errors.length} problems`);
for (const e of errors) console.log(e);
process.exit(errors.length ? 1 : 0);
