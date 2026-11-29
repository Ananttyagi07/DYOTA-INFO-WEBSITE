import Link from "next/link";
import type { Metadata } from "next";
import { requireAdmin } from "@/lib/admin";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const s = await requireAdmin();
  const nav = [["Overview", "/admin"], ["Blog", "/admin/blog"], ["Courses", "/admin/courses"], ["Orders", "/admin/orders"], ["Leads", "/admin/leads"]];
  return (
    <div className="mx-auto max-w-[1500px] px-6 pb-24 pt-28">
      <div className="mb-8 border-b border-line pb-4">
        <p className="eyebrow text-steel-700">Dyota admin · {s.user.email}</p>
        <nav aria-label="Admin" className="mt-2 flex flex-wrap gap-6">{nav.map(([l, h]) => <Link key={h} href={h} className="font-display text-lg font-semibold underline-offset-4 hover:underline">{l}</Link>)}</nav>
      </div>
      {children}
    </div>
  );
}
