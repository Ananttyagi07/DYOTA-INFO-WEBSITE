import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import Thumb from "@/components/courses/Thumb";
import SignOut from "@/components/courses/SignOut";
import { myCourses } from "@/lib/content";
import { getSessionSafe } from "@/lib/session-safe";
import { isAdminEmail } from "@/lib/admin";

export const metadata: Metadata = { title: "My learning", robots: { index: false } };

export default async function MyLearning() {
  const s = await getSessionSafe();
  if (!s) redirect("/login?next=/my-learning");
  const courses = await myCourses(s.user.id);
  return (
    <>
      <PageHero eyebrow="My learning" title={`Hi, ${s.user.name.split(" ")[0]}.`} outline={[s.user.name.split(" ")[0] + "."]} lede="Pick up where you left off.">
        <div className="flex flex-wrap gap-3">{isAdminEmail(s.user.email) && <Link href="/admin" className="btn">Open admin</Link>}<SignOut /></div>
      </PageHero>
      <section className="px-6 pb-24"><div className="mx-auto max-w-[1500px]">
        {courses.length === 0 ? (
          <div className="panel rounded-2xl p-8"><p className="font-display text-2xl font-semibold">No courses yet.</p><p className="mt-2 text-steel-700">Courses start at ₹x.</p><Link href="/courses" className="btn mt-6">Browse courses</Link></div>
        ) : (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{courses.map((c) => {
            const pct = c.lesson_count ? Math.round((c.done_count / c.lesson_count) * 100) : 0;
            return (
              <li key={c.id} className="lift panel overflow-hidden rounded-3xl"><Link href={`/learn/${c.slug}`} className="block">
                <Thumb url={c.thumbnail_url} hints={[c.category, c.title]} className="aspect-[16/9]" />
                <div className="p-5"><h2 className="font-display text-xl font-semibold">{c.title}</h2>
                  <div className="mt-4 h-2 overflow-hidden rounded-full border border-line"><div className="h-full bg-accent" style={{ width: `${pct}%` }} /></div>
                  <p className="mt-2 text-sm text-steel-700">{c.done_count}/{c.lesson_count} lessons · {pct}%</p></div></Link></li>
            );
          })}</ul>
        )}
      </div></section>
    </>
  );
}
