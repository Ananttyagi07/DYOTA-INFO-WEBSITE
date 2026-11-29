import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import Markdown from "@/components/ui/Markdown";
import EnrollButton from "@/components/courses/EnrollButton";
import { photoFor } from "@/data/photos";
import { getCourse, isEnrolled, listLessons } from "@/lib/content";
import { getSessionSafe } from "@/lib/session-safe";
import { priceLabel } from "@/lib/format";
import { SITE_URL } from "@/lib/site";
import { BRAND } from "@/lib/brand";

export async function generateMetadata({ params }: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const c = await getCourse((await params).slug);
  return c ? { title: c.title, description: c.subtitle, alternates: { canonical: `/courses/${c.slug}` } } : {};
}

export default async function CoursePage({ params }: PageProps<"/courses/[slug]">) {
  const course = await getCourse((await params).slug);
  if (!course) notFound();
  const [lessons, session] = await Promise.all([listLessons(course.id), getSessionSafe()]);
  const enrolled = session ? await isEnrolled(session.user.id, course.id) : false;
  const mins = lessons.reduce((s, l) => s + l.duration_min, 0);
  const ld = {
    "@context": "https://schema.org", "@type": "Course", name: course.title, description: course.subtitle, provider: { "@type": "Organization", name: BRAND.name, url: SITE_URL },
    offers: { "@type": "Offer", price: course.price_inr, priceCurrency: "INR", category: "Paid" },
  };
  return (
    <>
      <PageHero image={photoFor(course.category, course.title)} eyebrow={`${course.category} · ${course.level}`} title={course.title} outline={[course.title.split(" ").pop()!]} lede={course.subtitle}>
        <div>
            <p className="eyebrow mb-4 text-steel-700">{lessons.length} lessons · {mins ? `${Math.round(mins / 6) / 10}h` : `${course.hours}h`} · By {course.instructor_name}</p>
            <div className="flex flex-wrap items-center gap-6"><span className="font-display rounded-full bg-accent px-5 py-2 text-3xl font-bold text-ink">{priceLabel(course.price_inr)}</span>
              <EnrollButton courseId={course.id} slug={course.slug} title={course.title} price={course.price_inr} signedIn={!!session} enrolled={enrolled} /></div>
          </div>
      </PageHero>
      <Section className="!pt-4">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div className="grid gap-12">
            <div><p className="eyebrow mb-3">What you&apos;ll learn</p><ul className="grid gap-3 sm:grid-cols-2">{course.outcomes.map((o) => <li key={o} className="panel flex gap-3 rounded-xl p-4"><span aria-hidden className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-blue text-white text-sm">✓</span>{o}</li>)}</ul></div>
            <div><p className="eyebrow mb-3">Curriculum</p>
              <ol className="border-t border-line">{lessons.map((l, i) => (
                <li key={l.id} className="flex items-center justify-between gap-4 border-b border-line py-4">
                  <span className="flex items-center gap-4"><span className="eyebrow w-6">{String(i + 1).padStart(2, "0")}</span>
                    {l.is_preview || enrolled ? <Link href={`/learn/${course.slug}?lesson=${l.id}`} className="font-semibold underline-offset-4 hover:underline">{l.title}</Link> : <span className="font-semibold">{l.title}</span>}</span>
                  <span className="flex items-center gap-3 text-sm text-steel-700">{l.is_preview && !enrolled && <span className="eyebrow rounded-full bg-accent px-2 py-0.5 text-ink">Free preview</span>}{!l.is_preview && !enrolled && <span aria-label="Locked">🔒</span>}{l.duration_min} min</span>
                </li>))}</ol></div>
            {course.description_md && <div><p className="eyebrow mb-3">About this course</p><Markdown>{course.description_md}</Markdown></div>}
          </div>
          <aside className="grid content-start gap-6">
            <div className="panel rounded-2xl p-6"><p className="eyebrow mb-2">Requirements</p><ul className="grid gap-2 text-steel-700">{course.requirements.map((r) => <li key={r}>• {r}</li>)}</ul></div>
            <div className="panel rounded-2xl p-6"><p className="eyebrow mb-2">Instructor</p><p className="font-display text-xl font-semibold">{course.instructor_name}</p><p className="text-steel-700">{course.instructor_role}</p></div>
          </aside>
        </div>
      </Section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
