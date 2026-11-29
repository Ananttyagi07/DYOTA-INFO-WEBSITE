"use client";
import { useState } from "react";

export default function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="border-t border-line">
      {items.map((it, i) => (
        <div key={i} className={`border-b border-line ${open === i ? "acc-open" : ""}`}>
          <button
            className="flex w-full items-center justify-between gap-6 py-6 text-left"
            aria-expanded={open === i}
            id={`accb-${i}`}
            aria-controls={`acc-${i}`}
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span className="font-display text-lg font-semibold md:text-xl">{it.q}</span>
            <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-white transition-transform duration-300" style={{ transform: open === i ? "rotate(45deg)" : "none" }}>+</span>
          </button>
          <div id={`acc-${i}`} role="region" aria-labelledby={`accb-${i}`} className="acc-body"><div><p className="max-w-2xl pb-6 text-steel-700">{it.a}</p></div></div>
        </div>
      ))}
    </div>
  );
}
