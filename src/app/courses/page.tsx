import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import CourseCard from "@/components/courses/CourseCard";
import Reveal from "@/components/fx/Reveal";
import CoursesShowcase from "@/components/courses/CoursesShowcase";
import { listCourses } from "@/lib/content";

export const revalidate = 60;
export const metadata: Metadata = { title: "Courses", description: "Hands-on IT courses from ₹x: Linux, cloud, DevOps and more. Pay once, learn at your own pace.", alternates: { canonical: "/courses" } };

export default async function CoursesPage({ searchParams }: PageProps<"/courses">) {
  const sp = await searchParams;
  const all = await listCourses();
  const cats = [...new Set(all.map((c) => c.category))];
  const cat = typeof sp.category === "string" ? sp.category : "";
  const courses = cat ? all.filter((c) => c.category === cat) : all;
  return (
    <>
      <PageHero image={"learner"} eyebrow="Courses" title="Learn IT skills for ₹x." outline={["₹x."]} lede="Short, practical courses from working engineers. One payment, lifetime access, learn at your own pace.">
        <div className="flex flex-wrap gap-2" aria-label="Filter by category">
          <Link href="/courses" className={`eyebrow rounded-full border border-line px-4 py-2 ${!cat ? "bg-ink text-steel-50" : "hover:bg-tint"}`}>All</Link>
          {cats.map((c) => <Link key={c} href={`/courses?category=${encodeURIComponent(c)}`} className={`eyebrow rounded-full border border-line px-4 py-2 ${cat === c ? "bg-ink text-steel-50" : "hover:bg-tint"}`}>{c}</Link>)}
        </div>
      </PageHero>
      <section className="px-6 pb-24"><div className="mx-auto max-w-[1500px]">
        {courses.length === 0 ? <p className="panel rounded-2xl p-8">No courses yet. Check back soon.</p> : (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{courses.map((c, i) => <li key={c.id}><Reveal delay={(i % 3) * 0.07}><CourseCard c={c} /></Reveal></li>)}</ul>
        )}
        <CoursesShowcase />
      </div></section>
      <CtaBand title="Teach with us." text="Are you an engineer who can teach? Publish a course on our platform." href="/contact" label="Get in touch" />
    </>
  );
}
