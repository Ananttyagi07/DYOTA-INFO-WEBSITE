"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";
import { PHOTOS, photoSrc, type PhotoKey } from "@/data/photos";

/** Photo that curtain-opens when it enters and drifts slower than the page while scrolling. */
export default function ParallaxPhoto({ k, className = "", sizes = "100vw", priority = false, strength = 9, reveal = true }: {
  k: PhotoKey; className?: string; sizes?: string; priority?: boolean; strength?: number; reveal?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      if (reveal) gsap.fromTo(box.current, { clipPath: "inset(12% 8% 12% 8% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.3, ease: "power4.inOut", scrollTrigger: { trigger: box.current, start: "top 88%", once: true } });
      gsap.fromTo(img.current, { yPercent: -strength, scale: 1.18 }, { yPercent: strength, scale: 1.18, ease: "none", scrollTrigger: { trigger: box.current, start: "top bottom", end: "bottom top", scrub: true } });
    });
    return () => mm.revert();
  }, [strength, reveal]);
  const p = PHOTOS[k];
  return (
    <div ref={box} className={`photo ${className}`}>
      <div ref={img} className="absolute inset-0 will-change-transform"><Image src={photoSrc(k)} alt={p.alt} fill sizes={sizes} priority={priority} className="object-cover" /></div>
    </div>
  );
}
