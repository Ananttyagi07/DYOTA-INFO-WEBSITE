"use client";
import { useLayoutEffect, useRef } from "react";
import Photo from "@/components/ui/Photo";
import { gsap, MOTION_OK } from "@/lib/gsap";
import type { PhotoKey } from "@/data/photos";

const STEPS: { n: string; t: string; d: string; k: PhotoKey; pts: string[] }[] = [
  { n: "01", t: "Discover", d: "We learn your goals, users and constraints before anyone writes a line.", k: "planning", pts: ["Stakeholder workshops", "Current-state review", "Success measures"] },
  { n: "02", t: "Design", d: "Architecture, prototypes and a plan you can sign off with confidence.", k: "analytics", pts: ["Solution architecture", "Clickable prototypes", "Delivery roadmap"] },
  { n: "03", t: "Build", d: "Short sprints with a working demo every two weeks, tested as we go.", k: "code-react", pts: ["Agile delivery", "Automated testing", "Secure by default"] },
  { n: "04", t: "Scale", d: "We run it with you: monitoring, support and steady improvement.", k: "dc-racks", pts: ["24×7 monitoring", "Cost and capacity tuning", "Training for your team"] },
];

/** Pinned story: the page holds while four steps light up in turn and the photo beside them changes. Layout effect: the pin wrapper must go before React removes the node on route change. */
export default function Story() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const q = gsap.utils.selector(root);
      const steps = q(".st"), pics = q(".sp"), rail = q("[data-rail]");
      let active = 0;
      gsap.set(pics, { opacity: 0 }); gsap.set(pics[0], { opacity: 1 });
      gsap.set(steps, { opacity: 0.3 }); gsap.set(steps[0], { opacity: 1 });
      const show = (i: number) => {
        if (i === active) return;
        gsap.to(pics[active], { opacity: 0, scale: 1.08, duration: 0.7, ease: "power2.inOut", overwrite: "auto" });
        gsap.fromTo(pics[i], { opacity: 0, scale: 1.14, clipPath: "inset(0 0 0 100%)" }, { opacity: 1, scale: 1, clipPath: "inset(0 0 0 0%)", duration: 0.9, ease: "power3.out", overwrite: "auto" });
        steps.forEach((s, j) => gsap.to(s, { opacity: j === i ? 1 : 0.3, x: j === i ? 10 : 0, duration: 0.5, ease: "power2.out", overwrite: "auto" }));
        active = i;
      };
      gsap.to(rail, { scaleY: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "+=300%", scrub: 0.4 } });
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "+=300%", pin: true, scrub: true, onUpdate: (self) => show(Math.min(STEPS.length - 1, Math.floor(self.progress * STEPS.length))) } });
    }, root);
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="process" className="bg-soft-band relative h-[100svh] motion-reduce:h-auto motion-reduce:py-20" aria-label="How we work">
      <div className="mx-auto grid h-full max-w-[1500px] items-center gap-6 px-4 pt-20 md:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pt-0">
        <div className="order-2 lg:order-1">
          <p className="eyebrow mb-3">How we work</p>
          <h2 className="font-display mb-6 text-3xl font-bold leading-[1.08] md:text-5xl lg:mb-10">From brief to <span className="outline-text">production.</span></h2>
          <div className="relative pl-7">
            <span aria-hidden className="absolute bottom-1 left-0 top-1 w-[2px] bg-line" />
            <span data-rail aria-hidden className="absolute bottom-1 left-0 top-1 w-[2px] origin-top bg-blue" style={{ transform: "scaleY(0)" }} />
            <ol className="grid gap-4 lg:gap-7">
              {STEPS.map((s) => (
                <li key={s.n} className="st">
                  <div className="flex items-baseline gap-3"><span className="eyebrow">{s.n}</span><h3 className="font-display text-xl font-semibold md:text-3xl">{s.t}</h3></div>
                  <p className="mt-1 max-w-[46ch] text-sm text-steel-700 md:text-base">{s.d}</p>
                  <ul className="mt-2 hidden flex-wrap gap-2 text-xs md:flex">{s.pts.map((p) => <li key={p} className="rounded-full border border-line bg-white px-3 py-1">{p}</li>)}</ul>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="relative order-1 h-[30svh] overflow-hidden rounded-[28px] shadow-[0_40px_70px_-40px_rgba(4,16,28,.55)] lg:order-2 lg:h-[72svh]">
          {STEPS.map((s, i) => (
            <div key={s.n} className="sp absolute inset-0 motion-reduce:hidden first:motion-reduce:block"><Photo k={s.k} className="h-full w-full" sizes="(min-width:1024px) 50vw, 100vw" priority={i === 0} /></div>
          ))}
        </div>
      </div>
    </section>
  );
}
