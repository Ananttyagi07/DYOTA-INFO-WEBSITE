# Dyota Infotech website

Premium animated site for Dyota Infotech: company pages, a **₹19 course platform**, and an **admin-written blog**.
Next.js (App Router) · React · TypeScript · Tailwind v4 · GSAP + ScrollTrigger · Lenis · zustand · zod · Neon Postgres · Better Auth · vitest · Playwright.

## Run it
```bash
npm install
cp .env.example .env.local      # fill in the values (see below)
npm run db:migrate && npm run db:seed
npm run dev -- -p 3100
```
Sign up on `/login`, using an email listed in `ADMIN_EMAILS`, then open `/admin`.

## Environment (`.env.local`, never committed)
| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Neon pooled connection string |
| `BETTER_AUTH_SECRET` | long random string (`openssl rand -hex 32`) |
| `BETTER_AUTH_URL`, `NEXT_PUBLIC_SITE_URL` | public URL of the site |
| `ADMIN_EMAILS` | comma-separated emails allowed into `/admin` |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` | enable real ₹ payments. Without them, **paid enrolment is disabled in production** |
| `RAZORPAY_WEBHOOK_SECRET` | optional backup: Razorpay dashboard → Webhooks → `https://<domain>/api/razorpay/webhook`, event `order.paid` |
| `ALLOW_DEMO_ENROLL=true` | dev/test only: enrol without paying |

## What's where
- `/` home (logo intro, 360vh scroll hero, pinned sections) · `/services` (services and solutions are one section; content from the company profile deck) `/about` (+`/leadership`, `/how-we-work`) `/technologies` (platforms) `/careers` `/contact` `/support` `/partner` `/register` + legal
- `/courses`, `/courses/[slug]`, `/learn/[slug]` (player + progress), `/my-learning`, `/login`
- `/blog`, `/blog/[slug]` (table of contents, Article JSON-LD)
- `/admin`: blog editor (Markdown + live preview), course + lesson editor, orders, leads, grant access
- Content lives in `src/data/*`; brand constants in `src/lib/brand.ts`; the logo is vector (`npm`-free build in `scripts/brand`)

## Admin: publish a blog or a course
- **Blog:** `/admin/blog/new`. Write Markdown (`##` headings become the table of contents), set tags and author, tick *Published*.
- **Course:** `/admin/courses/new`, then add lessons: paste a YouTube/Vimeo (unlisted) or `https://…mp4` link and/or Markdown notes. Mark a few as *Free preview*.

## Checks
```bash
npm run typecheck && npm run lint && npm test && npm run build
npm run scan        # fails if any secret value appears in browser-visible files
BASE=http://localhost:3100 node e2e/smoke.mjs   # browser smoke test (needs ADMIN_EMAILS=e2e-admin@example.com, EXPECT_DEMO=1 + ALLOW_DEMO_ENROLL=true to test enrolment)
```

## Security notes
CSP, HSTS, frame/referrer/permissions/COOP/CORP headers; Origin (CSRF) checks and size caps on every JSON API; zod validation on the server; honeypot + rate limits on forms; Better Auth rate limits login/sign-up; admin re-checked in every admin page and server action; no secrets reach the browser (`npm run scan`). Razorpay's *key id* is public by design; the *secret* stays on the server.

## Honest limits
Course videos are linked (YouTube/Vimeo/mp4), not hosted: an unlisted YouTube link can be shared by a paying learner. For real protection use a DRM/signed-URL host (Bunny Stream, Mux, Vimeo with domain lock). The in-memory rate limiter is per server instance; use Redis/Upstash for strict limits at scale. All `[PLACEHOLDER]` text must be replaced before launch.
