import Link from "next/link";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { fmtDate } from "@/lib/format";
import type { Post } from "@/lib/content";
import Thumb from "@/components/courses/Thumb";

export default function PostCard({ p, big = false }: { p: Post; big?: boolean }) {
  return (
    <SpotlightCard className="lift panel h-full overflow-hidden rounded-3xl">
      <Link href={`/blog/${p.slug}`} className="flex h-full flex-col" data-cursor="READ">
        <Thumb url={p.cover_url} hints={[...p.tags, p.title]} className={big ? "aspect-[21/9]" : "aspect-[16/9]"} sizes={big ? "100vw" : "(min-width:1024px) 33vw, 100vw"} />
        <div className="flex flex-1 flex-col p-5">
          <p className="eyebrow">{p.tags.slice(0, 2).join(" · ") || "Insights"}</p>
          <h3 className={`font-display mt-2 font-semibold leading-tight ${big ? "text-2xl md:text-3xl" : "text-xl"}`}>{p.title}</h3>
          <p className="mt-2 line-clamp-3 text-steel-700">{p.excerpt}</p>
          <p className="eyebrow mt-auto pt-5 text-steel-700">{p.author_name} · {p.published_at ? fmtDate(p.published_at) : "Draft"} · {p.minutes} min</p>
        </div>
      </Link>
    </SpotlightCard>
  );
}
