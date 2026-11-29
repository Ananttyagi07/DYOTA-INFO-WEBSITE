"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CompleteButton({ lessonId, done, nextHref }: { lessonId: number; done: boolean; nextHref: string | null }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  async function toggle() {
    setBusy(true);
    const res = await fetch("/api/progress", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lessonId, done: !done }) });
    setBusy(false);
    if (res.ok) { if (!done && nextHref) router.push(nextHref); router.refresh(); }
  }
  return <button className={`btn ${done ? "btn-ghost no-arrow" : ""}`} onClick={toggle} disabled={busy}>{done ? "✓ Completed. Undo" : nextHref ? "Mark complete & next" : "Mark complete"}</button>;
}
