"use client";
import { useEffect } from "react";
import { gsap } from "@/lib/gsap";

/** Buttons lean a few pixels toward the pointer. One delegated listener, mouse + fine pointers only, transform only. */
export default function Magnetic() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cur: HTMLElement | null = null;
    const reset = (el: HTMLElement) => gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.5)", overwrite: "auto" });
    const move = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.(".btn") as HTMLElement | null;
      if (cur && cur !== el) reset(cur);
      cur = el;
      if (!el) return;
      const r = el.getBoundingClientRect();
      gsap.to(el, { x: (e.clientX - (r.left + r.width / 2)) * 0.18, y: (e.clientY - (r.top + r.height / 2)) * 0.28, duration: 0.35, ease: "power3.out", overwrite: "auto" });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return null;
}
