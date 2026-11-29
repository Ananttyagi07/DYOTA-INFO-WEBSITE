"use client";
import { useActionState, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { savePost } from "@/app/admin/actions";
import type { Post } from "@/lib/content";

export default function PostEditor({ post, defaultAuthor }: { post?: Post; defaultAuthor: string }) {
  const [state, action, pending] = useActionState(savePost, {} as { error?: string });
  const [md, setMd] = useState(post?.body_md ?? "");
  const [tab, setTab] = useState<"write" | "preview">("write");
  return (
    <form action={action} className="grid gap-6">
      {post && <input type="hidden" name="id" value={post.id} />}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="md:col-span-2"><label className="lbl" htmlFor="title">Title</label><input id="title" name="title" required defaultValue={post?.title} className="field" /></div>
        <div><label className="lbl" htmlFor="slug">URL slug (blank = from title)</label><input id="slug" name="slug" defaultValue={post?.slug} className="field" /></div>
        <div><label className="lbl" htmlFor="tags">Tags (comma separated)</label><input id="tags" name="tags" defaultValue={post?.tags.join(", ")} className="field" placeholder="Linux, Career, AI" /></div>
        <div className="md:col-span-2"><label className="lbl" htmlFor="excerpt">Excerpt (shown on cards and in search results)</label><textarea id="excerpt" name="excerpt" rows={2} defaultValue={post?.excerpt} className="field" /></div>
        <div><label className="lbl" htmlFor="author_name">Author name</label><input id="author_name" name="author_name" required defaultValue={post?.author_name ?? defaultAuthor} className="field" /></div>
        <div><label className="lbl" htmlFor="author_role">Author role / company</label><input id="author_role" name="author_role" defaultValue={post?.author_role ?? "Dyota Infotech"} className="field" /></div>
        <div className="md:col-span-2"><label className="lbl" htmlFor="cover_url">Cover image URL (https, optional)</label><input id="cover_url" name="cover_url" defaultValue={post?.cover_url ?? ""} className="field" placeholder="https://…" /></div>
      </div>
      <div>
        <div className="mb-2 flex items-center justify-between"><label className="lbl !mb-0" htmlFor="body_md">Article (Markdown)</label>
          <div className="flex gap-2" role="tablist">{(["write", "preview"] as const).map((t) => <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`eyebrow rounded-full border border-line px-3 py-1 ${tab === t ? "bg-ink text-steel-50" : ""}`}>{t}</button>)}</div></div>
        <textarea id="body_md" name="body_md" rows={26} value={md} onChange={(e) => setMd(e.target.value)} className={`field font-mono text-sm ${tab === "write" ? "" : "hidden"}`} placeholder={"## A heading\n\nWrite in Markdown. **Bold**, *italic*, [links](https://…), lists, tables and ```code``` all work."} />
        {tab === "preview" && <div className="prose-dy panel min-h-[20rem] rounded-xl p-6"><ReactMarkdown remarkPlugins={[remarkGfm]}>{md || "*Nothing to preview yet.*"}</ReactMarkdown></div>}
        <p className="mt-2 text-sm text-steel-700">Use <code>##</code> and <code>###</code> headings: they become the table of contents.</p>
      </div>
      <label className="flex items-center gap-3"><input type="checkbox" name="published" defaultChecked={post?.published} className="h-5 w-5 accent-black" /><span className="font-medium">Published</span><span className="text-sm text-steel-700">(untick to keep as a draft)</span></label>
      <div className="flex flex-wrap items-center gap-4"><button className="btn" disabled={pending}>{pending ? "Saving…" : post ? "Save changes" : "Create post"}</button><p role="alert" className="text-sm text-red-700">{state.error}</p></div>
    </form>
  );
}
