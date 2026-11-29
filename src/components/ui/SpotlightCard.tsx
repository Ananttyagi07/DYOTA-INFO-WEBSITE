"use client";
import { useRef } from "react";

/** A soft glow follows the cursor across the tile, and the tile tilts toward it in 3D. */
export default function SpotlightCard({ children, className = "", tilt = 5 }: { children: React.ReactNode; className?: string; tilt?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={`spot ${className}`}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const el = ref.current!, r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.style.setProperty("--mx", `${e.clientX - r.left}px`); el.style.setProperty("--my", `${e.clientY - r.top}px`);
        el.style.setProperty("--ry", `${(px - 0.5) * tilt * 2}deg`); el.style.setProperty("--rx", `${(0.5 - py) * tilt * 2}deg`);
      }}
      onPointerLeave={() => { ref.current?.style.setProperty("--rx", "0deg"); ref.current?.style.setProperty("--ry", "0deg"); }}
    >
      {children}
    </div>
  );
}
