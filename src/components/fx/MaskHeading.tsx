"use client";
import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";

/** Words slide up out of a mask when the heading enters the viewport. */
export default function MaskHeading({
  text, as: Tag = "h2", className = "", outlineWords = [],
}: { text: string; as?: "h1" | "h2" | "h3"; className?: string; outlineWords?: string[] }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.from(ref.current!.querySelectorAll(".mw"), {
        yPercent: 115, duration: 0.9, stagger: 0.07, ease: "power4.out",
        scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
      });
    });
    return () => mm.revert();
  }, []);
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[.12em] align-top">
          <span className={`mw inline-block ${outlineWords.includes(w) ? "outline-text" : ""}`}>{w}&nbsp;</span>
        </span>
      ))}
    </Tag>
  );
}
