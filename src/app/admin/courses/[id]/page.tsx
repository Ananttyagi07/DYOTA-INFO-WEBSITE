import { requireAdmin } from "@/lib/admin";
import { notFound } from "next/navigation";
import CourseForm from "@/components/admin/CourseForm";
import { deleteCourse, deleteLesson, grantAccess, saveLesson } from "../../actions";
import { getCourseById, listLessons } from "@/lib/content";

export default async function EditCourse({ params, searchParams }: PageProps<"/admin/courses/[id]">) {
  await requireAdmin();
  const { id } = await params; const sp = await searchParams;
  const course = await getCourseById(Number(id));
  if (!course) notFound();
  const lessons = await listLessons(course.id);
  const err = typeof sp.err === "string" ? sp.err : ""; const ok = typeof sp.ok === "string" ? sp.ok : "";
  return (
    <div className="grid gap-14">
      <div><h1 className="font-display mb-8 text-4xl font-bold">Edit course</h1><CourseForm course={course} /></div>

      <section aria-labelledby="lessons-h">
        <h2 id="lessons-h" className="font-display mb-2 text-3xl font-bold">Lessons</h2>
        <p className="mb-6 max-w-[70ch] text-steel-700">Paste a <strong>YouTube</strong> or <strong>Vimeo</strong> link (unlisted works) or a direct <code>https://…mp4</code> link into <em>Video URL</em>. Add notes, code or exercises in the Markdown box. Mark a few lessons as <em>Free preview</em> so visitors can try the course. Lower <em>Position</em> shows first.</p>
        {err && <p role="alert" className="panel mb-4 rounded-xl p-4 text-red-700">{err}</p>}
        {ok && <p role="status" className="panel mb-4 rounded-xl p-4">{ok}</p>}
        <ol className="grid gap-4">
          {lessons.map((l) => (
            <li key={l.id}><details className="panel rounded-xl p-4">
              <summary className="cursor-pointer font-semibold">{String(l.position + 1).padStart(2, "0")}. {l.title} <span className="eyebrow ml-2">{l.kind}{l.is_preview ? " · preview" : ""}{l.video_url ? " · has video" : ""}</span></summary>
              <LessonFields courseId={course.id} l={l} />
              <form action={deleteLesson} className="mt-3"><input type="hidden" name="id" value={l.id} /><input type="hidden" name="course_id" value={course.id} /><button className="eyebrow text-red-700 underline">Delete lesson</button></form>
            </details></li>
          ))}
        </ol>
        <details className="panel mt-6 rounded-xl p-4" open={lessons.length === 0}>
          <summary className="cursor-pointer font-display text-xl font-semibold">+ Add a lesson</summary>
          <LessonFields courseId={course.id} />
        </details>
      </section>

      <section aria-labelledby="grant-h">
        <h2 id="grant-h" className="font-display mb-2 text-3xl font-bold">Give someone access</h2>
        <p className="mb-4 text-steel-700">For comps and testing. The person must have created an account first.</p>
        <form action={grantAccess} className="flex flex-wrap items-end gap-4"><input type="hidden" name="course_id" value={course.id} />
          <div><label className="lbl" htmlFor="g-email">Learner email</label><input id="g-email" name="email" type="email" required className="field" /></div><button className="btn">Grant access</button></form>
      </section>

      <form action={deleteCourse} className="border-t border-line pt-6"><input type="hidden" name="id" value={course.id} /><button className="btn btn-ghost !border-red-700 !text-red-700 hover:!bg-red-700 hover:!text-white">Delete course and its lessons</button></form>
    </div>
  );
}

function LessonFields({ courseId, l }: { courseId: number; l?: Awaited<ReturnType<typeof listLessons>>[number] }) {
  return (
    <form action={saveLesson} className="mt-4 grid gap-4 md:grid-cols-2">
      <input type="hidden" name="course_id" value={courseId} />{l && <input type="hidden" name="id" value={l.id} />}
      <div className="md:col-span-2"><label className="lbl" htmlFor={`t-${l?.id ?? "new"}`}>Lesson title</label><input id={`t-${l?.id ?? "new"}`} name="title" required defaultValue={l?.title} className="field" /></div>
      <div><label className="lbl" htmlFor={`k-${l?.id ?? "new"}`}>Type</label><select id={`k-${l?.id ?? "new"}`} name="kind" defaultValue={l?.kind ?? "video"} className="field"><option value="video">Video</option><option value="text">Text only</option></select></div>
      <div><label className="lbl" htmlFor={`d-${l?.id ?? "new"}`}>Duration (minutes)</label><input id={`d-${l?.id ?? "new"}`} name="duration_min" type="number" min={0} defaultValue={l?.duration_min ?? 10} className="field" /></div>
      <div className="md:col-span-2"><label className="lbl" htmlFor={`v-${l?.id ?? "new"}`}>Video URL (YouTube, Vimeo or .mp4, https only)</label><input id={`v-${l?.id ?? "new"}`} name="video_url" defaultValue={l?.video_url ?? ""} className="field" placeholder="https://www.youtube.com/watch?v=…" /></div>
      <div className="md:col-span-2"><label className="lbl" htmlFor={`b-${l?.id ?? "new"}`}>Notes / content (Markdown)</label><textarea id={`b-${l?.id ?? "new"}`} name="body_md" rows={6} defaultValue={l?.body_md} className="field font-mono text-sm" /></div>
      {l ? <div><label className="lbl" htmlFor={`p-${l.id}`}>Position</label><input id={`p-${l.id}`} name="position" type="number" min={0} defaultValue={l.position} className="field" /></div> : <input type="hidden" name="position" value="0" />}
      <label className="flex items-center gap-3"><input type="checkbox" name="is_preview" defaultChecked={l?.is_preview} className="h-5 w-5 accent-black" />Free preview</label>
      <div className="md:col-span-2"><button className="btn">{l ? "Save lesson" : "Add lesson"}</button></div>
    </form>
  );
}
