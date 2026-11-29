"use client";
import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";
import { BRAND } from "@/lib/brand";
import { PHOTOS, photoSrc, type PhotoKey } from "@/data/photos";

const CARDS: { k: PhotoKey; tag: string; title: string; cls: string; rot: number; t0: number; dur: number }[] = [
  { k: "network-cables", tag: "NOC · 24×7", title: "Always watching", cls: "left-[2%] top-[64%] w-60 md:w-80", rot: -4, t0: 0.0, dur: 0.5 },
  { k: "cloud-cubes", tag: "Cloud", title: "Move without the drama", cls: "right-[2%] top-[58%] w-60 md:w-80", rot: 4, t0: 0.06, dur: 0.5 },
  { k: "code-react", tag: "Software", title: "Ships on schedule", cls: "left-[33%] top-[72%] w-80 hidden md:block", rot: -2, t0: 0.14, dur: 0.48 },
  { k: "classroom", tag: "Courses from ₹x", title: "Linux: L1 to L2", cls: "right-[26%] top-[66%] w-80 hidden lg:block", rot: 5, t0: 0.2, dur: 0.48 },
  { k: "city", tag: "Smart city", title: "ICCC and IoT", cls: "left-[15%] top-[62%] w-72 hidden lg:block", rot: 3, t0: 0.26, dur: 0.46 },
  { k: "ai", tag: "AI and automation", title: "Self-healing ops", cls: "right-[8%] top-[70%] w-60 md:w-72", rot: -4, t0: 0.3, dur: 0.44 },
];

/** 360vh scroll scene: a sticky 100vh stage. The photo pushes in, the headline lifts away, photo cards rise at different speeds, then a second statement lands. */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.8 } });
      tl.fromTo(q("[data-bg]"), { scale: 1, yPercent: 0 }, { scale: 1.3, yPercent: -6, ease: "none", duration: 1 }, 0)
        .fromTo(q("[data-dim]"), { opacity: 0.15 }, { opacity: 0.55, ease: "none", duration: 0.6 }, 0)
        .fromTo(q("[data-head]"), { yPercent: 0, opacity: 1 }, { yPercent: -35, opacity: 0, ease: "none", duration: 0.28 }, 0.02)
        .fromTo(q("[data-second]"), { yPercent: 12, opacity: 0 }, { yPercent: 0, opacity: 1, ease: "none", duration: 0.14 }, 0.56)
        .to(q("[data-second]"), { yPercent: -10, opacity: 0, ease: "none", duration: 0.1 }, 0.9);
      q("[data-card]").forEach((c, i) => {
        const d = CARDS[i];
        tl.fromTo(c, { y: "120vh", rotation: d.rot }, { y: "-130vh", rotation: -d.rot, ease: "none", duration: d.dur }, d.t0)
          .fromTo(c, { opacity: 0 }, { opacity: 1, ease: "none", duration: 0.05 }, d.t0)
          .to(c, { opacity: 0, ease: "none", duration: 0.05 }, d.t0 + d.dur - 0.05);
      });

      // entrance, once the opening animation is done
      const enter = () => gsap.fromTo(q(".hero-in"), { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power3.out" });
      gsap.set(q(".hero-in"), { opacity: 0 });
      if (document.documentElement.classList.contains("is-locked")) {
        window.addEventListener("intro:done", enter, { once: true });
        return () => window.removeEventListener("intro:done", enter);
      }
      enter();
    }, root);
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="relative h-[360vh] bg-ink motion-reduce:h-auto" aria-label="Introduction">
      <div className="on-dark sticky top-0 h-[100svh] overflow-hidden bg-ink text-white motion-reduce:static motion-reduce:min-h-[100svh]">
        <div data-bg className="absolute -inset-[6%] will-change-transform">
          <Image src={photoSrc("dc-racks")} alt={PHOTOS["dc-racks"].alt} fill priority sizes="100vw" className="object-cover" />
        </div>
        <div data-dim aria-hidden className="absolute inset-0 bg-ink" />
        <div aria-hidden className="absolute inset-0" style={{ background: "radial-gradient(900px 520px at 12% 88%, rgba(42,166,223,.38), transparent 62%), linear-gradient(180deg, rgba(4,16,28,.78) 0%, rgba(4,16,28,.25) 45%, rgba(4,16,28,.88) 100%)" }} />
        <div className="gridlines on-dark-grid" />

        <div data-head className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6 pb-20 pt-24 md:px-10">
          <p className="hero-in eyebrow mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2 !text-sm !text-white"><span aria-hidden className="h-2 w-2 rounded-full bg-accent" />{BRAND.name} · {BRAND.tagline}</p>
          <h1 className="font-display hero-in max-w-5xl text-5xl font-bold leading-[1.03] md:text-7xl lg:text-[5.75rem]">We build and run IT that <span className="outline-text">works.</span></h1>
          <p className="hero-in mt-8 max-w-[52ch] text-lg text-steel-200 md:text-2xl md:leading-relaxed">Software, cloud, 24×7 operations, skilled engineers and training, from one team that answers the phone.</p>
          <div className="hero-in mt-10 flex flex-wrap gap-4">
            <Link href="/contact" className="btn btn-light !text-lg !py-3.5 !pl-8">Book a call</Link>
            <Link href="/courses" className="btn btn-ghost !text-lg !py-3.5 !pl-8">Courses from ₹x</Link>
          </div>
        </div>

        <div data-second className="absolute inset-0 z-10 grid place-items-center px-6 text-center opacity-0 motion-reduce:hidden">
          <div>
            <p className="eyebrow mb-5 !text-sm">One partner</p>
            <h2 className="font-display mx-auto max-w-6xl text-4xl font-bold leading-tight md:text-7xl lg:text-8xl">From the data centre to the <span className="outline-text">dashboard.</span></h2>
            <ul className="mt-10 flex flex-wrap justify-center gap-3 text-base md:text-xl">{["Infrastructure", "Software", "Operations", "People"].map((t) => <li key={t} className="rounded-full border border-white/25 bg-white/10 px-6 py-2.5">{t}</li>)}</ul>
          </div>
        </div>

        {CARDS.map((c, i) => (
          <div key={i} data-card className={`absolute z-20 overflow-hidden rounded-2xl bg-white text-ink shadow-[0_30px_60px_-24px_rgba(0,0,0,.7)] motion-reduce:hidden ${c.cls}`}>
            <div className="relative aspect-[16/10]"><Image src={photoSrc(c.k)} alt="" fill sizes="340px" className="object-cover" /></div>
            <div className="p-5"><p className="eyebrow !text-xs">{c.tag}</p><p className="font-display mt-1 text-xl font-semibold leading-tight md:text-2xl">{c.title}</p></div>
          </div>
        ))}
        <p className="eyebrow absolute bottom-6 left-1/2 z-10 -translate-x-1/2 !text-white/70 motion-reduce:hidden" aria-hidden>Scroll ↓</p>
      </div>
    </section>
  );
}
