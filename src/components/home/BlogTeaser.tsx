import Link from "next/link";
import { Section } from "@/components/ui/Section";
import PostCard from "@/components/blog/PostCard";
import type { Post } from "@/lib/content";

export default function BlogTeaser({ posts }: { posts: Post[] }) {
  if (!posts.length) return null;
  return (
    <Section id="blog" eyebrow="Insights" title="Notes from the team." outline={["team."]} lede="Practical guides on careers, infrastructure and AI, written by our engineers.">
      <ul className="grid gap-6 md:grid-cols-3">{posts.slice(0, 3).map((p) => <li key={p.id}><PostCard p={p} /></li>)}</ul>
      <Link href="/blog" className="btn btn-ghost mt-10">All articles</Link>
    </Section>
  );
}
