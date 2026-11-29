"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { pool } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";
import { slugify } from "@/lib/format";

const list = (s: string) => s.split(/[\n,]/).map((x) => x.trim()).filter(Boolean).slice(0, 30);
const url = z.string().trim().max(500).refine((v) => !v || /^https:\/\//.test(v), "URLs must start with https://");

const postSchema = z.object({
  id: z.coerce.number().optional(),
  title: z.string().trim().min(3).max(200),
  slug: z.string().trim().max(100).optional(),
  excerpt: z.string().trim().max(400),
  cover_url: url,
  tags: z.string().max(300),
  author_name: z.string().trim().min(2).max(100),
  author_role: z.string().trim().max(120),
  body_md: z.string().max(100_000),
  published: z.string().optional(),
});

export async function savePost(_: unknown, fd: FormData): Promise<{ error?: string }> {
  await requireAdmin();
  const p = postSchema.safeParse(Object.fromEntries(fd));
  if (!p.success) return { error: p.error.issues[0]?.message ?? "Invalid input" };
  const d = p.data; const slug = slugify(d.slug || d.title); const published = d.published === "on";
  if (!slug) return { error: "Slug is empty." };
  try {
    if (d.id) {
      await pool.query(
        `UPDATE blog_posts SET slug=$2,title=$3,excerpt=$4,cover_url=$5,body_md=$6,tags=$7,author_name=$8,author_role=$9,published=$10,
           published_at = CASE WHEN $10 AND published_at IS NULL THEN now() ELSE published_at END, updated_at=now() WHERE id=$1`,
        [d.id, slug, d.title, d.excerpt, d.cover_url || null, d.body_md, list(d.tags), d.author_name, d.author_role, published]);
    } else {
      await pool.query(
        `INSERT INTO blog_posts (slug,title,excerpt,cover_url,body_md,tags,author_name,author_role,published,published_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,CASE WHEN $9 THEN now() END)`,
        [slug, d.title, d.excerpt, d.cover_url || null, d.body_md, list(d.tags), d.author_name, d.author_role, published]);
    }
  } catch (e) {
    if ((e as { code?: string }).code === "23505") return { error: "Another post already uses that slug." };
    throw e;
  }
  revalidatePath("/blog"); revalidatePath(`/blog/${slug}`); revalidatePath("/");
  redirect("/admin/blog");
}

export async function deletePost(fd: FormData) {
  await requireAdmin();
  const id = Number(fd.get("id"));
  if (id) await pool.query(`DELETE FROM blog_posts WHERE id=$1`, [id]);
  revalidatePath("/blog"); revalidatePath("/");
  redirect("/admin/blog");
}

const courseSchema = z.object({
  id: z.coerce.number().optional(),
  title: z.string().trim().min(3).max(160), slug: z.string().trim().max(100).optional(),
  subtitle: z.string().trim().max(300), description_md: z.string().max(50_000),
  level: z.string().trim().max(60), category: z.string().trim().min(2).max(60),
  price_inr: z.coerce.number().int().min(0).max(1_000_000), hours: z.coerce.number().min(0).max(999),
  thumbnail_url: url, outcomes: z.string().max(2000), requirements: z.string().max(1000),
  instructor_name: z.string().trim().min(2).max(100), instructor_role: z.string().trim().max(120), published: z.string().optional(),
});

export async function saveCourse(_: unknown, fd: FormData): Promise<{ error?: string }> {
  await requireAdmin();
  const p = courseSchema.safeParse(Object.fromEntries(fd));
  if (!p.success) return { error: p.error.issues[0]?.message ?? "Invalid input" };
  const d = p.data; const slug = slugify(d.slug || d.title); const published = d.published === "on";
  let id = d.id;
  try {
    if (id) {
      await pool.query(`UPDATE courses SET slug=$2,title=$3,subtitle=$4,description_md=$5,level=$6,category=$7,price_inr=$8,hours=$9,thumbnail_url=$10,outcomes=$11,requirements=$12,instructor_name=$13,instructor_role=$14,published=$15,updated_at=now() WHERE id=$1`,
        [id, slug, d.title, d.subtitle, d.description_md, d.level, d.category, d.price_inr, d.hours, d.thumbnail_url || null, list(d.outcomes), list(d.requirements), d.instructor_name, d.instructor_role, published]);
    } else {
      const r = await pool.query(`INSERT INTO courses (slug,title,subtitle,description_md,level,category,price_inr,hours,thumbnail_url,outcomes,requirements,instructor_name,instructor_role,published) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14) RETURNING id`,
        [slug, d.title, d.subtitle, d.description_md, d.level, d.category, d.price_inr, d.hours, d.thumbnail_url || null, list(d.outcomes), list(d.requirements), d.instructor_name, d.instructor_role, published]);
      id = r.rows[0].id;
    }
  } catch (e) {
    if ((e as { code?: string }).code === "23505") return { error: "Another course already uses that slug." };
    throw e;
  }
  revalidatePath("/courses"); revalidatePath(`/courses/${slug}`); revalidatePath("/");
  redirect(`/admin/courses/${id}`);
}

export async function deleteCourse(fd: FormData) {
  await requireAdmin();
  const id = Number(fd.get("id"));
  if (id) await pool.query(`DELETE FROM courses WHERE id=$1`, [id]);
  revalidatePath("/courses"); revalidatePath("/");
  redirect("/admin/courses");
}

const lessonSchema = z.object({
  id: z.coerce.number().optional(), course_id: z.coerce.number(),
  title: z.string().trim().min(2).max(200), kind: z.enum(["video", "text"]),
  video_url: url, body_md: z.string().max(100_000),
  duration_min: z.coerce.number().int().min(0).max(1000), position: z.coerce.number().int().min(0).max(9999),
  is_preview: z.string().optional(),
});

export async function saveLesson(fd: FormData) {
  await requireAdmin();
  const p = lessonSchema.safeParse(Object.fromEntries(fd));
  if (!p.success) redirect(`/admin/courses/${fd.get("course_id")}?err=${encodeURIComponent(p.error.issues[0]?.message ?? "Invalid lesson")}`);
  const d = p.data;
  if (d.id) await pool.query(`UPDATE lessons SET title=$2,kind=$3,video_url=$4,body_md=$5,duration_min=$6,position=$7,is_preview=$8 WHERE id=$1 AND course_id=$9`,
    [d.id, d.title, d.kind, d.video_url || null, d.body_md, d.duration_min, d.position, d.is_preview === "on", d.course_id]);
  else await pool.query(`INSERT INTO lessons (course_id,title,kind,video_url,body_md,duration_min,position,is_preview) VALUES ($1,$2,$3,$4,$5,$6,(SELECT COALESCE(max(position)+1,0) FROM lessons WHERE course_id=$1),$7)`,
    [d.course_id, d.title, d.kind, d.video_url || null, d.body_md, d.duration_min, d.is_preview === "on"]);
  revalidatePath("/courses"); revalidatePath("/learn", "layout");
  redirect(`/admin/courses/${d.course_id}`);
}

export async function deleteLesson(fd: FormData) {
  await requireAdmin();
  const id = Number(fd.get("id")), course = Number(fd.get("course_id"));
  if (id) await pool.query(`DELETE FROM lessons WHERE id=$1 AND course_id=$2`, [id, course]);
  revalidatePath("/courses");
  redirect(`/admin/courses/${course}`);
}

export async function grantAccess(fd: FormData) {
  await requireAdmin();
  const email = String(fd.get("email") ?? "").trim().toLowerCase(); const course = Number(fd.get("course_id"));
  const u = await pool.query(`SELECT id FROM "user" WHERE lower(email)=$1`, [email]);
  if (!u.rows[0]) redirect(`/admin/courses/${course}?err=${encodeURIComponent("No user with that email. They must sign up first.")}`);
  await pool.query(`INSERT INTO enrollments (user_id,course_id) VALUES ($1,$2) ON CONFLICT DO NOTHING`, [u.rows[0].id, course]);
  redirect(`/admin/courses/${course}?ok=${encodeURIComponent("Access granted to " + email)}`);
}
