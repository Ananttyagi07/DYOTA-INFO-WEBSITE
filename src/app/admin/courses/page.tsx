import { requireAdmin } from "@/lib/admin";
import Link from "next/link";
import { listCourses } from "@/lib/content";
import { inr } from "@/lib/format";

export default async function AdminCourses() {
  await requireAdmin();
  const courses = await listCourses({ includeDrafts: true });
  return (
    <div>
      <div className="mb-6 flex items-center justify-between"><h1 className="font-display text-4xl font-bold">Courses</h1><Link href="/admin/courses/new" className="btn">New course</Link></div>
      <div className="overflow-x-auto"><table className="w-full border-collapse text-left text-sm">
        <thead><tr className="eyebrow border-b border-line"><th className="py-3">Title</th><th>Category</th><th>Price</th><th>Lessons</th><th>Status</th><th /></tr></thead>
        <tbody>{courses.map((c) => (
          <tr key={c.id} className="border-b border-steel-300"><td className="py-3 font-semibold">{c.title}</td><td>{c.category}</td><td>{inr(c.price_inr)}</td><td>{c.lesson_count}</td>
            <td><span className={`eyebrow rounded-full border border-line px-2 py-0.5 ${c.published ? "bg-accent" : ""}`}>{c.published ? "Published" : "Draft"}</span></td>
            <td className="space-x-4 text-right"><Link className="underline" href={`/admin/courses/${c.id}`}>Edit</Link><Link className="underline" href={`/courses/${c.slug}`}>View</Link></td></tr>))}</tbody>
      </table></div>
    </div>
  );
}
