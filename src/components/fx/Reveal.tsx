"use client";
import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";

/** variant "rise": fade + lift in. variant "curtain": clip opens like a curtain (lookbook photos). */
export default function Reveal({
  children, variant = "rise", delay = 0, className = "",
}: { children: React.ReactNode; variant?: "rise" | "curtain"; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const st = { trigger: ref.current, start: "top 88%", once: true };
      if (variant === "rise") {
        gsap.from(ref.current, { y: 50, opacity: 0, duration: 1, delay, ease: "power3.out", scrollTrigger: st });
      } else {
        gsap.fromTo(ref.current, { clipPath: "inset(0 50% 0 50%)" }, { clipPath: "inset(0 0% 0 0%)", duration: 1.3, delay, ease: "power4.inOut", scrollTrigger: st });
      }
    });
    return () => mm.revert();
  }, [variant, delay]);
  return <div ref={ref} className={className}>{children}</div>;
}
