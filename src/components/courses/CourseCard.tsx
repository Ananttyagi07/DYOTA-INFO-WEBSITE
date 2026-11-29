import Link from "next/link";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { priceLabel } from "@/lib/format";
import type { Course } from "@/lib/content";
import Thumb from "./Thumb";

export default function CourseCard({ c }: { c: Course }) {
  return (
    <SpotlightCard className="lift panel h-full overflow-hidden rounded-3xl">
      <Link href={`/courses/${c.slug}`} className="flex h-full flex-col" data-cursor="VIEW">
        <Thumb url={c.thumbnail_url} hints={[c.category, c.title]} className="aspect-[16/9]" />
        <div className="flex flex-1 flex-col p-5">
          <p className="eyebrow">{c.category} · {c.level}</p>
          <h3 className="font-display mt-2 text-xl font-semibold leading-tight">{c.title}</h3>
          <p className="mt-2 line-clamp-2 text-sm text-steel-700">{c.subtitle}</p>
          <div className="mt-auto flex items-end justify-between pt-5">
            <span className="text-sm text-steel-700">{c.lesson_count} lessons · {c.hours}h</span>
            <span className="font-display rounded-full bg-accent px-3 py-1 text-lg font-bold text-ink">{priceLabel(c.price_inr)}</span>
          </div>
        </div>
      </Link>
    </SpotlightCard>
  );
}
