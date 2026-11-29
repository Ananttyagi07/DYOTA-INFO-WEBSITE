import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "@/components/ui/Markdown";
import PostCard from "@/components/blog/PostCard";
import CtaBand from "@/components/ui/CtaBand";
import { getPost, listPosts } from "@/lib/content";
import { extractHeadings } from "@/lib/markdown";
import { fmtDate } from "@/lib/format";
import { SITE_URL } from "@/lib/site";
import { BRAND } from "@/lib/brand";

export const revalidate = 60;

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const p = await getPost((await params).slug);
  if (!p) return {};
  return { title: p.title, description: p.excerpt, alternates: { canonical: `/blog/${p.slug}` }, authors: [{ name: p.author_name }],
    openGraph: { type: "article", title: p.title, description: p.excerpt, publishedTime: p.published_at ?? undefined, authors: [p.author_name], tags: p.tags } };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const toc = extractHeadings(post.body_md);
  const related = (await listPosts()).filter((p) => p.slug !== post.slug).slice(0, 2);
  const ld = {
    "@context": "https://schema.org", "@type": "Article", headline: post.title, description: post.excerpt,
    author: { "@type": "Person", name: post.author_name }, publisher: { "@type": "Organization", name: BRAND.name, logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/mark.svg` } },
    datePublished: post.published_at, dateModified: post.updated_at, mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`, keywords: post.tags.join(", "),
  };
  return (
    <>
      <header className="relative overflow-hidden px-6 pb-10 pt-36 md:pt-44">
        <div className="gridlines" />
        <div className="relative mx-auto max-w-4xl">
          <Link href="/blog" className="eyebrow underline underline-offset-4">← Blog</Link>
          <p className="eyebrow mt-6">{post.tags.join(" · ")}</p>
          <h1 className="font-display mt-3 text-3xl font-bold leading-[1.08] md:text-5xl">{post.title}</h1>
          <p className="mt-5 max-w-[60ch] text-lg text-steel-700">{post.excerpt}</p>
          <div className="mt-8 flex items-center gap-4 border-t border-line pt-5">
            <span aria-hidden className="font-display grid h-12 w-12 place-items-center rounded-full border border-line bg-accent text-lg font-bold">{post.author_name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
            <div><p className="font-semibold">{post.author_name}</p><p className="text-sm text-steel-700">{post.author_role && `${post.author_role} · `}{post.published_at ? fmtDate(post.published_at) : "Draft"} · {post.minutes} min read</p></div>
          </div>
        </div>
      </header>
      <div className="px-6 pb-20">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_260px]">
          <article className="max-w-3xl"><Markdown>{post.body_md}</Markdown>
            <div className="panel mt-14 flex items-center gap-4 rounded-2xl p-6"><span aria-hidden className="font-display grid h-14 w-14 shrink-0 place-items-center rounded-full border border-line bg-accent text-xl font-bold">{post.author_name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
              <div><p className="eyebrow">Written by</p><p className="font-display text-xl font-semibold">{post.author_name}</p>{post.author_role && <p className="text-sm text-steel-700">{post.author_role}</p>}</div></div>
          </article>
          {toc.length > 0 && (
            <aside className="hidden lg:block"><nav aria-label="Table of contents" className="sticky top-28 border-l border-line pl-5">
              <p className="eyebrow mb-3">On this page</p>
              <ol className="grid gap-2 text-sm">{toc.map((h) => <li key={h.id} className={h.level === 3 ? "pl-4" : ""}><a href={`#${h.id}`} className="text-steel-700 hover:text-ink hover:underline">{h.text}</a></li>)}</ol></nav></aside>
          )}
        </div>
      </div>
      {related.length > 0 && <section className="px-6 pb-20"><div className="mx-auto max-w-6xl"><p className="eyebrow mb-4">Keep reading</p><ul className="grid gap-6 md:grid-cols-2">{related.map((p) => <li key={p.id}><PostCard p={p} /></li>)}</ul></div></section>}
      <CtaBand title="Level up." text="Hands-on courses from ₹x." href="/courses" label="Browse courses" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
