import { NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { getSession } from "@/lib/session";
import { progressSchema } from "@/lib/validation";
import { forbidden, readJson, sameOrigin } from "@/lib/security";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return forbidden();
  const s = await getSession();
  if (!s) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  const p = progressSchema.safeParse(await readJson(req, 500));
  if (!p.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  // only enrolled learners may record progress, and only on lessons of that course
  const { rows } = await pool.query(`SELECT 1 FROM lessons l JOIN enrollments e ON e.course_id = l.course_id WHERE l.id = $1 AND e.user_id = $2`, [p.data.lessonId, s.user.id]);
  if (!rows[0]) return NextResponse.json({ error: "Not enrolled." }, { status: 403 });
  if (p.data.done) await pool.query(`INSERT INTO lesson_progress (user_id, lesson_id) VALUES ($1,$2) ON CONFLICT DO NOTHING`, [s.user.id, p.data.lessonId]);
  else await pool.query(`DELETE FROM lesson_progress WHERE user_id = $1 AND lesson_id = $2`, [s.user.id, p.data.lessonId]);
  return NextResponse.json({ ok: true });
}
