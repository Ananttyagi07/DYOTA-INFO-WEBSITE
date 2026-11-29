// Usage: node scripts/db.mjs migrate | seed   (reads DATABASE_URL from .env.local)
import fs from "node:fs";
import pg from "pg";

for (const l of fs.existsSync(".env.local") ? fs.readFileSync(".env.local", "utf8").split("\n") : []) {
  const m = l.match(/^([A-Z_]+)=(.*)$/); if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
}
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const cmd = process.argv[2];

if (cmd === "migrate") {
  await pool.query(fs.readFileSync("db/schema.sql", "utf8"));
  console.log("schema applied");
} else if (cmd === "seed") {
  const { seedPosts } = await import("../src/data/seed-blog.ts");
  const { seedCourses } = await import("../src/data/seed-courses.ts");
  for (const p of seedPosts) {
    await pool.query(
      `INSERT INTO blog_posts (slug,title,excerpt,cover_url,body_md,tags,author_name,author_role,published,published_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,true,$9) ON CONFLICT (slug) DO NOTHING`,
      [p.slug, p.title, p.excerpt, p.cover_url, p.body_md, p.tags, p.author_name, p.author_role, p.published_at],
    );
  }
  for (const c of seedCourses) {
    const r = await pool.query(
      `INSERT INTO courses (slug,title,subtitle,description_md,level,category,price_inr,hours,outcomes,requirements,instructor_name,instructor_role,published)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,true) ON CONFLICT (slug) DO NOTHING RETURNING id`,
      [c.slug, c.title, c.subtitle, c.description_md, c.level, c.category, c.price_inr, c.hours, c.outcomes, c.requirements, c.instructor_name, c.instructor_role],
    );
    if (!r.rows[0]) continue;
    for (const [i, l] of c.lessons.entries()) {
      await pool.query(
        `INSERT INTO lessons (course_id,position,title,kind,video_url,body_md,duration_min,is_preview) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
        [r.rows[0].id, i, l.title, l.kind, l.video_url, l.body_md, l.duration_min, l.is_preview],
      );
    }
  }
  console.log("seeded");
} else console.log("usage: migrate | seed");
await pool.end();
