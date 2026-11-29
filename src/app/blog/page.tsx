import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import PostCard from "@/components/blog/PostCard";
import Reveal from "@/components/fx/Reveal";
import { listPosts } from "@/lib/content";

export const revalidate = 60;
export const metadata: Metadata = { title: "Blog", description: "Practical guides on infrastructure, Linux, cloud, careers and AI from the Dyota Infotech team.", alternates: { canonical: "/blog" } };

export default async function BlogPage({ searchParams }: PageProps<"/blog">) {
  const sp = await searchParams;
  const all = await listPosts();
  const tags = [...new Set(all.flatMap((p) => p.tags))].sort();
  const tag = typeof sp.tag === "string" ? sp.tag : "";
  const posts = tag ? all.filter((p) => p.tags.includes(tag)) : all;
  const [first, ...rest] = posts;
  return (
    <>
      <PageHero image={"code-react"} eyebrow="Blog" title="Notes from the team." outline={["team."]} lede="Practical guides on infrastructure, careers and AI, written by the engineers who do the work.">
        <div className="flex flex-wrap gap-2" aria-label="Filter by topic">
          <Link href="/blog" className={`eyebrow rounded-full border border-line px-4 py-2 ${!tag ? "bg-ink text-steel-50" : "hover:bg-tint"}`}>All</Link>
          {tags.map((t) => <Link key={t} href={`/blog?tag=${encodeURIComponent(t)}`} className={`eyebrow rounded-full border border-line px-4 py-2 ${tag === t ? "bg-ink text-steel-50" : "hover:bg-tint"}`}>{t}</Link>)}
        </div>
      </PageHero>
      <section className="px-6 pb-24"><div className="mx-auto max-w-[1500px]">
        {!first ? <p className="panel rounded-2xl p-8">No articles yet.</p> : (
          <>
            <Reveal><PostCard p={first} big /></Reveal>
            <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{rest.map((p, i) => <li key={p.id}><Reveal delay={(i % 3) * 0.07}><PostCard p={p} /></Reveal></li>)}</ul>
          </>
        )}
      </div></section>
      <CtaBand title="Want this for your team?" text="We run custom training programmes built around your stack." href="/register" label="Training registration" />
    </>
  );
}
