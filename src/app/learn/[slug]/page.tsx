import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import Markdown from "@/components/ui/Markdown";
import CompleteButton from "@/components/courses/CompleteButton";
import { completedLessonIds, getCourse, isEnrolled, listLessons } from "@/lib/content";
import { getSessionSafe } from "@/lib/session-safe";
import { isAdminEmail } from "@/lib/admin";
import { parseVideoUrl } from "@/lib/video";

export const metadata: Metadata = { title: "Learn", robots: { index: false } };

export default async function LearnPage({ params, searchParams }: PageProps<"/learn/[slug]">) {
  const { slug } = await params; const sp = await searchParams;
  const course = await getCourse(slug, { includeDrafts: true });
  if (!course) notFound();
  const session = await getSessionSafe();
  const admin = isAdminEmail(session?.user.email);
  if (!course.published && !admin) notFound();
  const enrolled = admin || (session ? await isEnrolled(session.user.id, course.id) : false);
  const lessons = await listLessons(course.id);
  if (!lessons.length) redirect(`/courses/${slug}`);

  const wanted = Number(typeof sp.lesson === "string" ? sp.lesson : NaN);
  const current = lessons.find((l) => l.id === wanted) ?? lessons[0];
  const idx = lessons.indexOf(current);
  // Locked lessons are never sent to the page: no body, no video link.
  if (!enrolled && !current.is_preview) redirect(`/courses/${slug}`);
  const done = session && enrolled && !admin ? await completedLessonIds(session.user.id, course.id) : new Set<number>();
  const next = lessons[idx + 1];
  const video = parseVideoUrl(current.video_url);
  const pct = Math.round((done.size / lessons.length) * 100);

  return (
    <div className="px-6 pb-24 pt-28">
      <div className="mx-auto grid max-w-[1500px] gap-8 lg:grid-cols-[1fr_360px]">
        <div>
          <p className="eyebrow mb-2"><Link href={`/courses/${slug}`} className="underline underline-offset-4">{course.title}</Link> · Lesson {idx + 1} of {lessons.length}</p>
          <h1 className="font-display mb-6 text-3xl font-bold md:text-5xl">{current.title}</h1>
          {current.kind === "video" && (
            <div className="mb-8 overflow-hidden rounded-2xl border border-line bg-ink">
              {video?.kind === "iframe" ? <iframe src={video.src} title={current.title} className="aspect-video w-full" allow="fullscreen; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
                : video?.kind === "file" ? <video src={video.src} controls controlsList="nodownload" className="aspect-video w-full" />
                : <div className="grid aspect-video place-items-center text-steel-300"><p className="eyebrow">Video coming soon</p></div>}
            </div>
          )}
          {current.body_md && <Markdown>{current.body_md}</Markdown>}
          <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-line pt-6">
            {idx > 0 && <Link className="btn btn-ghost no-arrow" href={`/learn/${slug}?lesson=${lessons[idx - 1].id}`}>← Previous</Link>}
            {enrolled && !admin && session && <CompleteButton lessonId={current.id} done={done.has(current.id)} nextHref={next ? `/learn/${slug}?lesson=${next.id}` : null} />}
            {next && (enrolled || next.is_preview) && <Link className="btn btn-ghost" href={`/learn/${slug}?lesson=${next.id}`}>Next</Link>}
          </div>
          {!enrolled && <p className="panel mt-8 rounded-xl p-5">This is a free preview. <Link href={`/courses/${slug}`} className="underline">Enrol to unlock all {lessons.length} lessons.</Link></p>}
        </div>
        <aside aria-label="Course lessons" className="panel h-fit rounded-2xl p-5 lg:sticky lg:top-28">
          <div className="mb-4"><p className="eyebrow">Progress</p><div className="mt-2 h-2 overflow-hidden rounded-full border border-line"><div className="h-full bg-accent" style={{ width: `${pct}%` }} /></div><p className="mt-1 text-sm text-steel-700">{done.size} of {lessons.length} complete</p></div>
          <ol className="grid gap-1">{lessons.map((l, i) => {
            const open = enrolled || l.is_preview;
            const cls = `flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${l.id === current.id ? "bg-ink text-steel-50" : open ? "hover:bg-tint" : "text-steel-500"}`;
            const inner = (<><span aria-hidden className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-current text-[10px]">{done.has(l.id) ? "✓" : i + 1}</span><span className="flex-1">{l.title}</span>{!open && <span aria-label="Locked">🔒</span>}</>);
            return <li key={l.id}>{open ? <Link href={`/learn/${slug}?lesson=${l.id}`} className={cls} aria-current={l.id === current.id ? "page" : undefined}>{inner}</Link> : <span className={cls}>{inner}</span>}</li>;
          })}</ol>
        </aside>
      </div>
    </div>
  );
}
