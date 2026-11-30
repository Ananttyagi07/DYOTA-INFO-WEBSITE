"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { LOGO } from "@/components/brand/logo-art";

const { outer, inner, swoosh } = LOGO.mark;
const [cx0, cy0, , cy1] = LOGO.crescentBox;
const PIVOT = "230 215"; // centre the crescents orbit around, in lockup coordinates
const hidden = { opacity: 0 } as const;

const PARTS = [
  { id: "outer", d: outer, dk: "url(#in-dk-b)", br: "url(#in-br-t)", stroke: "#7fd3f2" },
  { id: "inner", d: inner, dk: "url(#in-dk-w)", br: "url(#in-br-s)", stroke: "#ffffff" },
  { id: "swoosh", d: swoosh, dk: "url(#in-dk-b)", br: "url(#in-br-t)", stroke: "#7fd3f2" },
] as const;

/**
 * Opening sequence (~4 s). Dark screen split into four shutter strips over a blueprint grid. The crescents draw as
 * outlines while a bright tracer runs along them and they orbit into place, colour floods in with a pulse and a sheen,
 * the name rises out of masks, then the mark changes into its brand colours, flies into the header and the strips
 * lift away in a stagger. Plays once per session; skip with click / Esc / Enter / Space. Transform + opacity only.
 */
export default function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    const el = root.current;
    if (!el || html.classList.contains("skip-intro") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      queueMicrotask(() => setGone(true));
      return;
    }
    try { sessionStorage.setItem("dy-intro", "1"); } catch {}
    html.classList.add("is-locked");
    const q = <T extends Element>(s: string) => el.querySelector<T>(s)!;
    const qa = <T extends Element>(s: string) => Array.from(el.querySelectorAll<T>(s));

    const finish = () => {
      html.classList.remove("is-locked");
      html.classList.add("skip-intro");
      window.dispatchEvent(new Event("intro:done"));
      setGone(true);
    };

    const dk = qa<SVGPathElement>(".dk");
    const outerPath = q<SVGPathElement>('.dk[data-part="outer"]');
    const outerLen = outerPath.getTotalLength();
    const dot = q<SVGCircleElement>("[data-tracer]");
    const letters = qa<SVGPathElement>("[data-letter]");
    const strips = qa<HTMLElement>(".intro-strip");

    gsap.set(dk, { strokeDasharray: 1, strokeDashoffset: 1 });
    gsap.set(letters, { y: 64, opacity: 1 });

    const tl = gsap.timeline({ onComplete: finish });
    tlRef.current = tl;

    // 0. furniture fades in; progress line runs the length of the intro
    tl.fromTo(qa("[data-fade-in]"), { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.06, ease: "power2.out" }, 0)
      .fromTo("[data-bar]", { scaleX: 0 }, { scaleX: 1, duration: 3.3, ease: "none" }, 0.1);

    // 1. outlines draw, crescents orbit into place, a tracer dot runs the big one
    tl.fromTo(dot, { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0.15)
      .to(dk, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut", stagger: 0.08 }, 0.15)
      .to({ p: 0 }, { p: 1, duration: 1.1, ease: "power2.inOut", onUpdate() {
        const pt = outerPath.getPointAtLength((this.targets()[0] as { p: number }).p * outerLen);
        dot.setAttribute("cx", String(pt.x)); dot.setAttribute("cy", String(pt.y));
      } }, 0.15)
      .to(dot, { opacity: 0, duration: 0.2 }, 1.2)
      .fromTo('[data-g="outer"]', { rotation: -140, scale: 0.6, opacity: 0, svgOrigin: PIVOT }, { rotation: 0, scale: 1, opacity: 1, svgOrigin: PIVOT, duration: 1.2, ease: "power3.out" }, 0.1)
      .fromTo('[data-g="inner"]', { rotation: 140, scale: 0.6, opacity: 0, svgOrigin: PIVOT }, { rotation: 0, scale: 1, opacity: 1, svgOrigin: PIVOT, duration: 1.2, ease: "power3.out" }, 0.2)
      .fromTo('[data-g="swoosh"]', { x: 140, scale: 0.85, opacity: 0, svgOrigin: PIVOT }, { x: 0, scale: 1, opacity: 1, svgOrigin: PIVOT, duration: 1.2, ease: "power3.out" }, 0.3);

    // 2. colour floods in, pulse ring, light streaks, sheen
    tl.to(dk, { fillOpacity: 1, duration: 0.6, ease: "power2.out", stagger: 0.06 }, 0.85)
      .to(dk, { strokeOpacity: 0, duration: 0.4 }, 1.2)
      .fromTo("[data-glow]", { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.1, ease: "power2.out", immediateRender: false }, 0.5)
      .fromTo("[data-streak]", { xPercent: -110, opacity: 1 }, { xPercent: 110, duration: 0.9, ease: "power3.inOut", stagger: 0.12, immediateRender: false }, 1.0)
      .fromTo("[data-sheen]", { x: -260, opacity: 0.85, skewX: -20 }, { x: 760, opacity: 0.85, skewX: -20, duration: 0.8, ease: "power2.inOut", immediateRender: false }, 1.2);

    // 3. name rises out of the mask, then the tagline wipes in
    tl.to(letters, { y: 0, duration: 0.8, ease: "power4.out", stagger: 0.045 }, 1.05)
      .to("[data-tag-clip]", { attr: { width: 190 }, duration: 0.6, ease: "power3.inOut" }, 1.85);

    // 4. hold, then lettering lifts away
    tl.to(letters, { y: -40, opacity: 0, duration: 0.35, ease: "power3.in", stagger: 0.012 }, 2.7)
      .to(["[data-tag-wrap]", "[data-meter]", "[data-skip]", "[data-glow]"], { opacity: 0, duration: 0.3 }, 2.7)
      .to('[data-g="swoosh"]', { opacity: 0, duration: 0.3 }, 2.75);

    // 5. the mark turns into its brand colours and flies to the header; the shutter strips lift away in a stagger
    tl.add(() => {
      const target = document.querySelector("[data-logo-target]");
      const box = q<HTMLElement>("[data-box]").getBoundingClientRect();
      const wrap = q<HTMLElement>("[data-markwrap]");
      if (!target) return;
      const t = target.getBoundingClientRect();
      const s = box.width / 606;
      const k = t.height / ((cy1 - cy0 + 8) * s);
      gsap.to(wrap, { x: t.left - (box.left + (cx0 - 4) * s * k), y: t.top - (box.top + (cy0 - 4) * s * k), scale: k, transformOrigin: "0 0", duration: 1.0, ease: "power3.inOut" });
      // brand colours only where the header logo is the normal-colour one (the home hero uses the light logo, which matches this one)
      if ((target as HTMLElement).dataset.dark !== "1") { gsap.to(".dk", { opacity: 0, duration: 0.5, delay: 0.25 }); gsap.to(".br", { opacity: 1, duration: 0.5, delay: 0.25 }); }
    }, 2.85)
      .to(strips, { yPercent: (i) => (i % 2 ? 101 : -101), duration: 0.95, ease: "power4.inOut", stagger: 0.07 }, 3.05)
      .to(q("[data-markwrap]"), { opacity: 0, duration: 0.2 }, 3.95);

    const skip = () => tl.timeScale(5);
    const onKey = (e: KeyboardEvent) => { if (["Escape", "Enter", " "].includes(e.key)) { e.preventDefault(); skip(); } };
    window.addEventListener("keydown", onKey);
    el.addEventListener("click", skip);
    return () => {
      window.removeEventListener("keydown", onKey);
      el.removeEventListener("click", skip);
      tl.kill();
      html.classList.remove("is-locked");
    };
  }, []);

  if (gone) return null;

  return (
    <div ref={root} className="intro on-dark" role="dialog" aria-label="Dyota Infotech opening animation" aria-modal="true">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="intro-strip" style={{ left: `${i * 25}%` }}><div className="inner" style={{ left: `-${i * 25}vw` }}><div className="intro-grid" /></div></div>
      ))}

      <div className="absolute inset-0 grid place-items-center">
        <div data-box className="relative" style={{ width: "min(84vw, 740px)", aspectRatio: "606 / 411" }}>
          {/* soft blue glow behind the mark (no ring, no border) */}
          <div data-glow aria-hidden className="absolute" style={{ left: "38%", top: "52%", width: "95%", aspectRatio: "1", marginLeft: "-47.5%", marginTop: "-47.5%", background: "radial-gradient(circle, rgba(42,166,223,.38), transparent 62%)", opacity: 0 }} />

          {/* crescents: a dark-theme set that draws in, and the brand-colour set it changes into */}
          <div data-markwrap className="absolute inset-0" style={{ transformOrigin: "0 0" }}>
            <svg viewBox="0 0 606 411" className="h-full w-full overflow-visible" aria-hidden>
              <defs>
                <linearGradient id="in-dk-b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7fd3f2" /><stop offset="1" stopColor="#1f9bd0" /></linearGradient>
                <linearGradient id="in-dk-w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#a9bcc8" /></linearGradient>
                <linearGradient id="in-br-t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#47b8cf" /><stop offset="1" stopColor="#1f86a3" /></linearGradient>
                <linearGradient id="in-br-s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#58727f" /><stop offset="1" stopColor="#33495a" /></linearGradient>
                <linearGradient id="in-sheen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".95" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
                <clipPath id="in-shape"><path d={outer} /><path d={inner} /><path d={swoosh} /></clipPath>
              </defs>
              {PARTS.map((p) => (
                <g key={p.id} data-g={p.id} style={hidden}>
                  <path className="br" d={p.d} fill={p.br} style={hidden} />
                  <path className="dk" data-part={p.id} d={p.d} pathLength={1} fill={p.dk} fillOpacity={0} stroke={p.stroke} strokeWidth={2.2} strokeLinejoin="round" />
                </g>
              ))}
              <g clipPath="url(#in-shape)"><rect data-sheen x="0" y="0" width="90" height="411" fill="url(#in-sheen)" style={hidden} /></g>
              <circle data-tracer cx="0" cy="0" r="7" fill="#2aa6df" stroke="#fff" strokeWidth="2" style={hidden} />
            </svg>
          </div>

          {/* lettering */}
          <div className="absolute inset-0" data-tag-wrap>
            <svg viewBox="0 0 606 411" className="h-full w-full overflow-visible" aria-hidden>
              <defs>
                <clipPath id="in-word"><rect x="140" y="170" width="460" height="64" /></clipPath>
                <clipPath id="in-tag"><rect data-tag-clip x="204" y="244" width="0" height="26" /></clipPath>
              </defs>
              <g clipPath="url(#in-word)">
                {LOGO.word.map((l, i) => (
                  <path key={i} data-letter d={l.d} fill={l.fill === "slate" ? "#ffffff" : "#5cc8ee"} style={hidden} />
                ))}
              </g>
              <g clipPath="url(#in-tag)">{LOGO.tag.map((t, i) => <path key={i} d={t.d} fill="#b9ccd9" />)}</g>
            </svg>
          </div>
        </div>
      </div>

      {/* light streaks across the screen */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {[38, 62].map((top) => (
          <div key={top} data-streak className="absolute left-0 h-px w-full" style={{ top: `${top}%`, opacity: 0, background: "linear-gradient(90deg, transparent, rgba(127,211,242,.9) 50%, transparent)" }} />
        ))}
      </div>

      {/* progress line + label */}
      <div data-meter data-fade-in className="absolute inset-x-6 bottom-6" style={hidden} aria-hidden>
        <div className="mb-2 flex justify-between"><span className="eyebrow !text-white/60">Dyota Infotech</span><span className="eyebrow !text-white/60">Your Trusted IT Partner</span></div>
        <div className="h-px w-full bg-white/20"><div data-bar className="h-px origin-left bg-accent" style={{ transform: "scaleX(0)" }} /></div>
      </div>
      <div data-skip data-fade-in className="absolute right-5 top-5" style={hidden}>
        <button type="button" className="btn btn-ghost no-arrow !px-4 !py-2 !text-sm" onClick={(e) => { e.stopPropagation(); tlRef.current?.timeScale(5); }}>Skip ↵</button>
      </div>
    </div>
  );
}
