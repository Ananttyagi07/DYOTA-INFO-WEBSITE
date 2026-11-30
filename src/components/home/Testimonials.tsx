"use client";
import { useRef, useState } from "react";
import { Section, Unverified } from "@/components/ui/Section";
import { testimonials } from "@/data/company";

/** "In our clients' own words": a large quote with a client picker beside it. Hides itself when there are no quotes. */
export default function Testimonials() {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  if (testimonials.length === 0) return null;
  const t = testimonials[i];
  const go = (n: number) => { const k = (n + testimonials.length) % testimonials.length; setI(k); tabs.current[k]?.focus(); };

  return (
    <Section id="clients" soft eyebrow="Clients" title="In our clients’ own words." outline={["clients’", "own", "words."]}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,320px)_1fr] lg:gap-16">
        <div role="tablist" aria-label="Client quotes" className="flex gap-2 overflow-x-auto pb-2 lg:grid lg:content-start lg:gap-0 lg:overflow-visible lg:border-l lg:border-line lg:pb-0"
          onKeyDown={(e) => { if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); go(i + 1); } if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); go(i - 1); } }}>
          {testimonials.map((x, k) => (
            <button key={k} ref={(el) => { tabs.current[k] = el; }} role="tab" id={`t-tab-${k}`} aria-selected={k === i} aria-controls="t-panel" tabIndex={k === i ? 0 : -1} onClick={() => setI(k)}
              className={`relative shrink-0 rounded-full border px-5 py-3 text-left transition-colors lg:-ml-px lg:rounded-none lg:border-0 lg:border-l-2 lg:px-6 lg:py-5 ${k === i ? "border-blue bg-white text-ink lg:border-blue lg:bg-transparent" : "border-line text-steel-700 hover:text-ink lg:border-transparent"}`}>
              <span className="eyebrow block">{x.service}</span>
              <span className="font-display mt-1 block text-lg font-semibold">{x.company}</span>
            </button>
          ))}
        </div>

        <figure id="t-panel" role="tabpanel" aria-labelledby={`t-tab-${i}`} key={i} className="page-in">
          <span aria-hidden className="font-display block text-8xl font-bold leading-none text-blue/30 md:text-9xl">“</span>
          <blockquote className="font-display -mt-6 max-w-[34ch] text-3xl font-light leading-snug md:text-5xl md:leading-[1.18]">{t.quote}</blockquote>
          <figcaption className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
            <span aria-hidden className="font-display grid h-14 w-14 place-items-center rounded-full bg-ink text-lg font-bold text-white">{t.name.replace(/\[PLACEHOLDER\]/g, "").trim().split(/\s+/).map((p) => p[0]).filter(Boolean).slice(0, 2).join("").toUpperCase() || "?"}</span>
            <span><span className="block text-lg font-semibold">{t.name}</span><span className="block text-steel-700">{t.role}, {t.company}</span></span>
            {t.placeholder && <Unverified>Placeholder quote</Unverified>}
          </figcaption>
          <div className="mt-10 flex items-center gap-3">
            <button type="button" onClick={() => go(i - 1)} aria-label="Previous quote" className="btn btn-ghost no-arrow !px-5">←</button>
            <button type="button" onClick={() => go(i + 1)} aria-label="Next quote" className="btn btn-ghost no-arrow !px-5">→</button>
            <span className="eyebrow ml-2">{String(i + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}</span>
          </div>
        </figure>
      </div>
    </Section>
  );
}
