"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/** A soft ring that trails the pointer and grows over links. The native cursor is left alone. */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null), dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = ring.current!, d = dot.current!;
    gsap.set([r, d], { xPercent: 0, opacity: 0 });
    const rx = gsap.quickTo(r, "x", { duration: 0.45, ease: "power3" }), ry = gsap.quickTo(r, "y", { duration: 0.45, ease: "power3" });
    const dx = gsap.quickTo(d, "x", { duration: 0.08 }), dy = gsap.quickTo(d, "y", { duration: 0.08 });
    let shown = false;
    const move = (e: PointerEvent) => {
      if (!shown) { shown = true; gsap.to([r, d], { opacity: 1, duration: 0.3 }); }
      rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY);
      const t = (e.target as HTMLElement | null)?.closest?.("a,button,[role=button],input,select,label,[data-cursor]") as HTMLElement | null;
      const label = t?.closest("[data-cursor]")?.getAttribute("data-cursor");
      r.classList.toggle("is-link", !!t && !label); r.classList.toggle("is-view", !!label);
      r.textContent = label ?? "";
    };
    const leave = () => { shown = false; gsap.to([r, d], { opacity: 0, duration: 0.2 }); };
    window.addEventListener("pointermove", move, { passive: true }); document.addEventListener("pointerleave", leave);
    return () => { window.removeEventListener("pointermove", move); document.removeEventListener("pointerleave", leave); };
  }, []);
  return (<><div ref={ring} className="cursor-ring" aria-hidden /><div ref={dot} className="cursor-dot" aria-hidden /></>);
}
