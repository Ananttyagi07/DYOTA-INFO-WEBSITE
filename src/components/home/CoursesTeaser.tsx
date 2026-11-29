import Link from "next/link";
import { Section } from "@/components/ui/Section";
import Reveal from "@/components/fx/Reveal";
import CourseCard from "@/components/courses/CourseCard";
import CoursesShowcase from "@/components/courses/CoursesShowcase";
import Thumb from "@/components/courses/Thumb";
import { priceLabel } from "@/lib/format";
import type { Course } from "@/lib/content";

export default function CoursesTeaser({ courses }: { courses: Course[] }) {
  const [feat, ...rest] = courses;
  return (
    <Section id="courses" eyebrow="Learn with Dyota" title="Courses for ₹x." outline={["₹x."]} lede="Short, hands-on courses taught by working engineers. Pay once, learn at your own pace, keep access.">
      {feat && (
        <Reveal>
          <Link href={`/courses/${feat.slug}`} data-cursor="VIEW" className="lift panel grid overflow-hidden rounded-[32px] lg:grid-cols-[1.1fr_1fr]">
            <Thumb url={feat.thumbnail_url} hints={[feat.category, feat.title]} className="aspect-[16/10] lg:aspect-auto lg:min-h-[420px]" sizes="(min-width:1024px) 55vw, 100vw" />
            <div className="flex flex-col justify-center p-8 md:p-12">
              <p className="eyebrow !text-sm">Featured · {feat.category} · {feat.level}</p>
              <h3 className="font-display mt-3 text-3xl font-bold leading-tight md:text-5xl">{feat.title}</h3>
              <p className="mt-4 text-lg text-steel-700 md:text-xl">{feat.subtitle}</p>
              <ul className="mt-6 grid gap-2 text-steel-700">{feat.outcomes.slice(0, 3).map((o) => <li key={o} className="flex gap-3"><span aria-hidden className="text-blue">✓</span>{o}</li>)}</ul>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <span className="font-display rounded-full bg-accent px-5 py-2 text-3xl font-bold text-ink">{priceLabel(feat.price_inr)}</span>
                <span className="text-steel-700">{feat.lesson_count} lessons · {feat.hours}h</span>
                <span className="btn">View course</span>
              </div>
            </div>
          </Link>
        </Reveal>
      )}
      <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{rest.slice(0, 6).map((c, i) => <li key={c.id}><Reveal delay={(i % 3) * 0.07} className="h-full"><CourseCard c={c} /></Reveal></li>)}</ul>
      <CoursesShowcase />
      <Link href="/courses" className="btn mt-12">Browse all {courses.length} courses</Link>
    </Section>
  );
}
