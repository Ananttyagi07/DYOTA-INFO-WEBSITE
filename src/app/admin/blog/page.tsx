import { requireAdmin } from "@/lib/admin";
import Link from "next/link";
import { listPosts } from "@/lib/content";
import { fmtDate } from "@/lib/format";

export default async function AdminBlog() {
  await requireAdmin();
  const posts = await listPosts({ includeDrafts: true });
  return (
    <div>
      <div className="mb-6 flex items-center justify-between"><h1 className="font-display text-4xl font-bold">Blog</h1><Link href="/admin/blog/new" className="btn">New post</Link></div>
      <div className="overflow-x-auto"><table className="w-full border-collapse text-left text-sm">
        <thead><tr className="eyebrow border-b border-line"><th className="py-3">Title</th><th>Author</th><th>Status</th><th>Date</th><th /></tr></thead>
        <tbody>{posts.map((p) => (
          <tr key={p.id} className="border-b border-steel-300"><td className="py-3 font-semibold">{p.title}</td><td>{p.author_name}</td>
            <td><span className={`eyebrow rounded-full border border-line px-2 py-0.5 ${p.published ? "bg-accent" : ""}`}>{p.published ? "Published" : "Draft"}</span></td>
            <td>{p.published_at ? fmtDate(p.published_at) : "—"}</td>
            <td className="space-x-4 text-right"><Link className="underline" href={`/admin/blog/${p.id}`}>Edit</Link>{p.published && <Link className="underline" href={`/blog/${p.slug}`}>View</Link>}</td></tr>))}</tbody>
      </table></div>
    </div>
  );
}
