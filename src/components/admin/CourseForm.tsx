"use client";
import { useActionState } from "react";
import { saveCourse } from "@/app/admin/actions";
import type { Course } from "@/lib/content";

export default function CourseForm({ course }: { course?: Course }) {
  const [state, action, pending] = useActionState(saveCourse, {} as { error?: string });
  return (
    <form action={action} className="grid gap-5 md:grid-cols-2">
      {course && <input type="hidden" name="id" value={course.id} />}
      <div className="md:col-span-2"><label className="lbl" htmlFor="c-title">Title</label><input id="c-title" name="title" required defaultValue={course?.title} className="field" /></div>
      <div className="md:col-span-2"><label className="lbl" htmlFor="c-sub">Subtitle</label><input id="c-sub" name="subtitle" defaultValue={course?.subtitle} className="field" /></div>
      <div><label className="lbl" htmlFor="c-slug">URL slug (blank = from title)</label><input id="c-slug" name="slug" defaultValue={course?.slug} className="field" /></div>
      <div><label className="lbl" htmlFor="c-cat">Category</label><input id="c-cat" name="category" required defaultValue={course?.category ?? "Linux"} className="field" /></div>
      <div><label className="lbl" htmlFor="c-level">Level</label><input id="c-level" name="level" defaultValue={course?.level ?? "Beginner"} className="field" /></div>
      <div><label className="lbl" htmlFor="c-price">Price (₹, 0 = free)</label><input id="c-price" name="price_inr" type="number" min={0} defaultValue={course?.price_inr ?? 19} className="field" /></div>
      <div><label className="lbl" htmlFor="c-hours">Total hours</label><input id="c-hours" name="hours" type="number" step="0.5" min={0} defaultValue={course?.hours ?? 1} className="field" /></div>
      <div><label className="lbl" htmlFor="c-thumb">Thumbnail URL (https, optional)</label><input id="c-thumb" name="thumbnail_url" defaultValue={course?.thumbnail_url ?? ""} className="field" /></div>
      <div><label className="lbl" htmlFor="c-iname">Instructor</label><input id="c-iname" name="instructor_name" required defaultValue={course?.instructor_name ?? "Dyota Infotech"} className="field" /></div>
      <div><label className="lbl" htmlFor="c-irole">Instructor role</label><input id="c-irole" name="instructor_role" defaultValue={course?.instructor_role} className="field" /></div>
      <div><label className="lbl" htmlFor="c-out">What learners will learn (one per line)</label><textarea id="c-out" name="outcomes" rows={6} defaultValue={course?.outcomes.join("\n")} className="field" /></div>
      <div><label className="lbl" htmlFor="c-req">Requirements (one per line)</label><textarea id="c-req" name="requirements" rows={6} defaultValue={course?.requirements.join("\n")} className="field" /></div>
      <div className="md:col-span-2"><label className="lbl" htmlFor="c-desc">About this course (Markdown)</label><textarea id="c-desc" name="description_md" rows={8} defaultValue={course?.description_md} className="field font-mono text-sm" /></div>
      <label className="flex items-center gap-3 md:col-span-2"><input type="checkbox" name="published" defaultChecked={course?.published} className="h-5 w-5 accent-black" /><span className="font-medium">Published</span><span className="text-sm text-steel-700">(visible to everyone and open for enrolment)</span></label>
      <div className="flex flex-wrap items-center gap-4 md:col-span-2"><button className="btn" disabled={pending}>{pending ? "Saving…" : course ? "Save course" : "Create course"}</button><p role="alert" className="text-sm text-red-700">{state.error}</p></div>
    </form>
  );
}
