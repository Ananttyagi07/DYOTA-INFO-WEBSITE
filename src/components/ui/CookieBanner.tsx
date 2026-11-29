"use client";
import { useState, useSyncExternalStore } from "react";
import Link from "next/link";

const read = () => { try { return localStorage.getItem("dy-consent"); } catch { return null; } };
const noop = () => () => {};

export default function CookieBanner() {
  const stored = useSyncExternalStore(noop, read, () => "pending-ssr");
  const [dismissed, setDismissed] = useState(false);
  const choose = (v: "all" | "essential") => { try { localStorage.setItem("dy-consent", v); } catch {} setDismissed(true); };
  if (stored !== null || dismissed) return null;
  return (
    <div role="dialog" aria-label="Cookie preferences" className="panel fixed bottom-4 left-4 right-4 z-[80] max-w-md rounded-2xl p-5 md:left-6 md:right-auto">
      <p className="eyebrow mb-2">Cookies</p>
      <p className="mb-4 text-sm text-steel-700">We use essential cookies to keep you signed in. Analytics stay off unless you accept. <Link href="/cookies" className="underline">Details</Link></p>
      <div className="flex gap-3">
        <button className="btn" onClick={() => choose("all")}>Accept all</button>
        <button className="btn btn-ghost" onClick={() => choose("essential")}>Essential only</button>
      </div>
    </div>
  );
}
