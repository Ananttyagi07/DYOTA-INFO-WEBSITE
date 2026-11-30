"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";
import { BRAND } from "@/lib/brand";
import { photoSrc, type PhotoKey } from "@/data/photos";

const CARDS: { k: PhotoKey; tag: string; title: string; cls: string; rot: number; t0: number; dur: number }[] = [
  { k: "network-cables", tag: "NOC & service desk", title: "Alert, triage, resolve", cls: "left-[2%] top-[64%] w-60 md:w-80", rot: -4, t0: 0.0, dur: 0.5 },
  { k: "cloud-cubes", tag: "Cloud & platforms", title: "Public, private, hybrid", cls: "right-[2%] top-[58%] w-60 md:w-80", rot: 4, t0: 0.06, dur: 0.5 },
  { k: "analytics", tag: "SAP services", title: "Landscape support", cls: "left-[33%] top-[72%] w-80 hidden md:block", rot: -2, t0: 0.14, dur: 0.48 },
  { k: "classroom", tag: "Courses from ₹x", title: "Linux: L1 to L2", cls: "right-[26%] top-[66%] w-80 hidden lg:block", rot: 5, t0: 0.2, dur: 0.48 },
  { k: "circuit-glass", tag: "Data protection", title: "Backups you can restore", cls: "left-[15%] top-[62%] w-72 hidden lg:block", rot: 3, t0: 0.26, dur: 0.46 },
  { k: "planning", tag: "Consulting", title: "Assess, design, plan", cls: "right-[8%] top-[70%] w-60 md:w-72", rot: -4, t0: 0.3, dur: 0.44 },
];

/** Background video: only on laptop/desktop widths (tablets and phones get the still frame: no 3 MB download on mobile data), and never for reduced-motion, data-saver or slow connections. The poster frame is always there. */
const QUERIES = ["(min-width: 1024px)", "(prefers-reduced-motion: reduce)"];
function videoOk() {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  const slow = Boolean(conn?.saveData) || /(^|-)[23]g$/.test(conn?.effectiveType ?? "");
  return !slow && window.matchMedia(QUERIES[0]).matches && !window.matchMedia(QUERIES[1]).matches;
}
function subscribeVideoOk(cb: () => void) {
  const mqs = QUERIES.map((q) => window.matchMedia(q));
  mqs.forEach((m) => m.addEventListener("change", cb));
  return () => mqs.forEach((m) => m.removeEventListener("change", cb));
}

/** 360vh scroll scene: a sticky 100vh stage. The photo pushes in, the headline lifts away, photo cards rise at different speeds, then a second statement lands. */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const play = useSyncExternalStore(subscribeVideoOk, videoOk, () => false);
  const [ready, setReady] = useState(false);

  // Pause while the hero is off screen so it costs nothing further down the page.
  useEffect(() => {
    const v = video.current, el = root.current;
    if (!play || !v || !el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); });
    io.observe(el);
    return () => io.disconnect();
  }, [play]);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.8 } });
      tl.fromTo(q("[data-bg]"), { scale: 1, yPercent: 0 }, { scale: 1.3, yPercent: -6, ease: "none", duration: 1 }, 0)
        .fromTo(q("[data-dim]"), { opacity: 0 }, { opacity: 0.45, ease: "none", duration: 0.6 }, 0)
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
          <Image src="/video/hero-poster.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
          {play && (
            <video ref={video} autoPlay muted loop playsInline preload="auto" aria-hidden tabIndex={-1} onPlaying={() => setReady(true)} className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000" style={{ opacity: ready ? 1 : 0 }}>
              <source src="/video/hero.mp4" type="video/mp4" />
            </video>
          )}
        </div>
        <div data-dim aria-hidden className="absolute inset-0 bg-ink" />
        <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(4,16,28,.62) 0%, rgba(4,16,28,.28) 45%, rgba(4,16,28,0) 75%), linear-gradient(180deg, rgba(4,16,28,.45) 0%, rgba(4,16,28,0) 28%, rgba(4,16,28,0) 62%, rgba(4,16,28,.55) 100%)" }} />
        <div className="gridlines on-dark-grid" />

        <div data-head className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6 pb-20 pt-24 md:px-10">
          <p className="hero-in eyebrow mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2 !text-sm !text-white"><span aria-hidden className="h-2 w-2 rounded-full bg-accent" />{BRAND.name} · {BRAND.tagline}</p>
          <h1 className="font-display hero-in max-w-5xl [text-shadow:0_2px_30px_rgba(4,16,28,.55)] text-5xl font-bold leading-[1.03] md:text-7xl lg:text-[5.75rem]">Practical IT expertise. Reliable <span className="outline-text">delivery.</span></h1>
          <p className="hero-in mt-8 max-w-[52ch] text-lg text-white md:text-2xl md:leading-relaxed [text-shadow:0_1px_18px_rgba(4,16,28,.9),0_0_6px_rgba(4,16,28,.7)]">IT consulting, infrastructure and cloud solutions, remote support, SAP services and technical training.</p>
          <div className="hero-in mt-10 flex flex-wrap gap-4">
            <Link href="/contact" className="btn btn-light !text-lg !py-3.5 !pl-8">Book a call</Link>
            <Link href="/courses" className="btn btn-ghost !text-lg !py-3.5 !pl-8">Courses from ₹x</Link>
          </div>
        </div>

        <div data-second className="absolute inset-0 z-10 grid place-items-center px-6 text-center opacity-0 motion-reduce:hidden">
          <div>
            <p className="eyebrow mb-5 !text-sm">One focused partner</p>
            <h2 className="font-display mx-auto max-w-6xl text-4xl font-bold leading-tight md:text-7xl lg:text-8xl">From first assessment to day-two <span className="outline-text">support.</span></h2>
            <ul className="mt-10 flex flex-wrap justify-center gap-3 text-base md:text-xl">{["Consulting", "Solutions", "Support", "Training"].map((t) => <li key={t} className="rounded-full border border-white/25 bg-white/10 px-6 py-2.5">{t}</li>)}</ul>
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
