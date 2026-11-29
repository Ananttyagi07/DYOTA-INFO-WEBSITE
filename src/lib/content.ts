import "server-only";
import { pool } from "./db";
import { hasDb } from "./site";
import { seedPosts } from "@/data/seed-blog";
import { seedCourses } from "@/data/seed-courses";
import { readMinutes } from "./format";

export type Post = {
  id: number; slug: string; title: string; excerpt: string; cover_url: string | null; body_md: string; tags: string[];
  author_name: string; author_role: string; published: boolean; published_at: string | null; updated_at: string; minutes: number;
};
export type Lesson = { id: number; position: number; title: string; kind: "video" | "text"; video_url: string | null; body_md: string; duration_min: number; is_preview: boolean };
export type Course = {
  id: number; slug: string; title: string; subtitle: string; description_md: string; level: string; category: string; price_inr: number; hours: number;
  thumbnail_url: string | null; outcomes: string[]; requirements: string[]; instructor_name: string; instructor_role: string; published: boolean; lesson_count: number;
};

const toPost = (r: Record<string, unknown>): Post => ({
  ...(r as unknown as Post),
  id: Number(r.id),
  published_at: r.published_at ? new Date(r.published_at as string).toISOString() : null,
  updated_at: new Date((r.updated_at ?? r.published_at ?? Date.now()) as string).toISOString(),
  minutes: readMinutes(String(r.body_md ?? "")),
});
const toCourse = (r: Record<string, unknown>): Course => ({ ...(r as unknown as Course), id: Number(r.id), hours: Number(r.hours), lesson_count: Number(r.lesson_count ?? 0) });

// ---- blog ----
const seedAsPosts = (): Post[] => seedPosts.map((p, i) => toPost({ ...p, id: i + 1, published: true }));

export async function listPosts(opts: { includeDrafts?: boolean } = {}): Promise<Post[]> {
  if (!hasDb()) return seedAsPosts();
  const { rows } = await pool.query(
    `SELECT * FROM blog_posts ${opts.includeDrafts ? "" : "WHERE published"} ORDER BY COALESCE(published_at, created_at) DESC`,
  );
  return rows.map(toPost);
}
export async function getPost(slug: string, opts: { includeDrafts?: boolean } = {}): Promise<Post | null> {
  if (!hasDb()) return seedAsPosts().find((p) => p.slug === slug) ?? null;
  const { rows } = await pool.query(`SELECT * FROM blog_posts WHERE slug = $1 ${opts.includeDrafts ? "" : "AND published"}`, [slug]);
  return rows[0] ? toPost(rows[0]) : null;
}
export async function getPostById(id: number): Promise<Post | null> {
  const { rows } = await pool.query(`SELECT * FROM blog_posts WHERE id = $1`, [id]);
  return rows[0] ? toPost(rows[0]) : null;
}

// ---- courses ----
const COURSE_SQL = `SELECT c.*, (SELECT count(*) FROM lessons l WHERE l.course_id = c.id) AS lesson_count FROM courses c`;
const seedAsCourses = (): Course[] =>
  seedCourses.map((c, i) => toCourse({ ...c, id: i + 1, thumbnail_url: null, published: true, lesson_count: c.lessons.length }));

export async function listCourses(opts: { includeDrafts?: boolean } = {}): Promise<Course[]> {
  if (!hasDb()) return seedAsCourses();
  const { rows } = await pool.query(`${COURSE_SQL} ${opts.includeDrafts ? "" : "WHERE c.published"} ORDER BY c.created_at ASC`);
  return rows.map(toCourse);
}
export async function getCourse(slug: string, opts: { includeDrafts?: boolean } = {}): Promise<Course | null> {
  if (!hasDb()) return seedAsCourses().find((c) => c.slug === slug) ?? null;
  const { rows } = await pool.query(`${COURSE_SQL} WHERE c.slug = $1 ${opts.includeDrafts ? "" : "AND c.published"}`, [slug]);
  return rows[0] ? toCourse(rows[0]) : null;
}
export async function getCourseById(id: number): Promise<Course | null> {
  const { rows } = await pool.query(`${COURSE_SQL} WHERE c.id = $1`, [id]);
  return rows[0] ? toCourse(rows[0]) : null;
}
export async function listLessons(courseId: number): Promise<Lesson[]> {
  if (!hasDb()) return (seedCourses[courseId - 1]?.lessons ?? []).map((l, i) => ({ ...l, id: courseId * 1000 + i, position: i }));
  const { rows } = await pool.query(`SELECT * FROM lessons WHERE course_id = $1 ORDER BY position, id`, [courseId]);
  return rows.map((r) => ({ ...r, id: Number(r.id) }));
}

// ---- access + progress ----
export async function isEnrolled(userId: string, courseId: number): Promise<boolean> {
  if (!hasDb()) return false;
  const { rowCount } = await pool.query(`SELECT 1 FROM enrollments WHERE user_id = $1 AND course_id = $2`, [userId, courseId]);
  return !!rowCount;
}
export async function myCourses(userId: string) {
  const { rows } = await pool.query(
    `SELECT c.*, (SELECT count(*) FROM lessons l WHERE l.course_id = c.id) AS lesson_count,
            (SELECT count(*) FROM lesson_progress p JOIN lessons l ON l.id = p.lesson_id WHERE p.user_id = $1 AND l.course_id = c.id) AS done_count
       FROM enrollments e JOIN courses c ON c.id = e.course_id WHERE e.user_id = $1 ORDER BY e.created_at DESC`, [userId]);
  return rows.map((r) => ({ ...toCourse(r), done_count: Number(r.done_count) }));
}
export async function completedLessonIds(userId: string, courseId: number): Promise<Set<number>> {
  const { rows } = await pool.query(
    `SELECT p.lesson_id FROM lesson_progress p JOIN lessons l ON l.id = p.lesson_id WHERE p.user_id = $1 AND l.course_id = $2`, [userId, courseId]);
  return new Set(rows.map((r) => Number(r.lesson_id)));
}
