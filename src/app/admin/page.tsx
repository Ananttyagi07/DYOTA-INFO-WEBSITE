import { requireAdmin } from "@/lib/admin";
import Link from "next/link";
import { pool } from "@/lib/db";
import { inr } from "@/lib/format";

export default async function AdminHome() {
  await requireAdmin();
  const q = async (sql: string) => Number((await pool.query(sql)).rows[0].n);
  const [posts, drafts, courses, learners, enrol, revenue, leads] = await Promise.all([
    q(`SELECT count(*) n FROM blog_posts WHERE published`), q(`SELECT count(*) n FROM blog_posts WHERE NOT published`),
    q(`SELECT count(*) n FROM courses`), q(`SELECT count(*) n FROM "user"`), q(`SELECT count(*) n FROM enrollments`),
    q(`SELECT COALESCE(sum(amount_inr),0) n FROM course_orders WHERE status='paid' AND provider='razorpay'`), q(`SELECT count(*) n FROM leads`),
  ]);
  const tiles = [["Published posts", posts, "/admin/blog"], ["Draft posts", drafts, "/admin/blog"], ["Courses", courses, "/admin/courses"], ["Learners", learners, "/admin/orders"], ["Enrolments", enrol, "/admin/orders"], ["Revenue (Razorpay)", inr(revenue), "/admin/orders"], ["Leads", leads, "/admin/leads"]] as const;
  return (
    <div>
      <h1 className="font-display mb-8 text-4xl font-bold">Overview</h1>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{tiles.map(([l, v, h]) => <li key={l}><Link href={h} className="lift panel block rounded-2xl p-5"><p className="eyebrow">{l}</p><p className="font-display mt-2 text-4xl font-bold">{v}</p></Link></li>)}</ul>
      <div className="mt-10 flex flex-wrap gap-3"><Link href="/admin/blog/new" className="btn">Write a blog post</Link><Link href="/admin/courses/new" className="btn btn-ghost">Add a course</Link></div>
    </div>
  );
}
