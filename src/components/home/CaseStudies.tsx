"use client";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Photo from "@/components/ui/Photo";
import { caseStudies } from "@/data/work";

/** Pinned horizontal scroller: the page holds still while the row of case studies slides sideways. */
export default function CaseStudies() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  // layout effect: the pin wrapper must be removed before React removes the section on route change
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const dist = () => track.current!.scrollWidth - window.innerWidth;
      gsap.to(track.current, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true } });
    }, root);
    return () => mm.revert();
  }, []);
  return (
    <section ref={root} id="work" className="relative flex h-[100svh] flex-col justify-center overflow-hidden motion-reduce:h-auto motion-reduce:overflow-x-auto motion-reduce:py-20">
      <div className="mb-8 px-6"><p className="eyebrow mb-2">Work · sample case studies</p>
        <h2 className="font-display text-4xl font-bold md:text-6xl">Results, <span className="outline-text">in numbers.</span></h2></div>
      <div ref={track} className="flex w-max gap-6 px-6">
        {caseStudies.map((c) => (
          <SpotlightCard key={c.slug} className="lift panel w-[82vw] shrink-0 overflow-hidden rounded-3xl md:w-[34vw]">
            <Link href={`/work/${c.slug}`} data-cursor="VIEW" className="flex h-full flex-col">
              <Photo k={c.photo} className="aspect-[16/8]" sizes="(min-width:768px) 34vw, 82vw" />
              <div className="flex flex-1 flex-col justify-between p-6"><div><p className="eyebrow">{c.industry}</p><h3 className="font-display mt-2 text-xl font-semibold md:text-2xl">{c.title}</h3><p className="mt-2 line-clamp-2 text-steel-700">{c.summary}</p></div>
              <div className="mt-5 grid grid-cols-3 gap-3 border-t border-line pt-4">
                {c.results.map((r) => (<div key={r.label}><p className="font-display text-xl font-bold text-blue md:text-2xl">{r.value}</p><p className="text-xs text-steel-700">{r.label}</p></div>))}
              </div></div>
            </Link>
          </SpotlightCard>
        ))}
        <div className="grid w-[30vw] shrink-0 place-items-center"><Link href="/work" className="btn">All work</Link></div>
      </div>
    </section>
  );
}
