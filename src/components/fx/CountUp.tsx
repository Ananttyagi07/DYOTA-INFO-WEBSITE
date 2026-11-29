"use client";
import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";

export default function CountUp({ to, suffix = "", className = "" }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const o = { v: 0 };
      gsap.to(o, {
        v: to, duration: 1.8, ease: "power2.out",
        scrollTrigger: { trigger: ref.current, start: "top 90%", once: true },
        onUpdate: () => { if (ref.current) ref.current.textContent = Math.round(o.v) + suffix; },
      });
    });
    return () => mm.revert();
  }, [to, suffix]);
  return <span ref={ref} className={className}>{to}{suffix}</span>;
}
