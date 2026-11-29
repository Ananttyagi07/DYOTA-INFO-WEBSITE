"use client";
import Link from "next/link";
import Script from "next/script";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { priceLabel } from "@/lib/format";

type RzpOptions = { key: string; amount: number; currency: string; name: string; description: string; order_id: string; prefill?: { name?: string; email?: string }; theme?: { color: string }; handler: (r: Record<string, string>) => void; modal?: { ondismiss?: () => void } };
declare global { interface Window { Razorpay?: new (o: RzpOptions) => { open: () => void } } }

export default function EnrollButton({ courseId, slug, title, price, signedIn, enrolled }: { courseId: number; slug: string; title: string; price: number; signedIn: boolean; enrolled: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  if (enrolled) return <Link href={`/learn/${slug}`} className="btn btn-light !border-ink">Continue learning</Link>;
  if (!signedIn) return <Link href={`/login?mode=signup&next=${encodeURIComponent(`/courses/${slug}`)}`} className="btn">Sign up to enrol · {priceLabel(price)}</Link>;

  async function go() {
    setBusy(true); setMsg("");
    try {
      const res = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ courseId }) });
      const j = await res.json();
      if (!res.ok) { setMsg(j.error ?? "Could not start checkout."); setBusy(false); return; }
      if (j.mode === "enrolled" || j.mode === "free" || j.mode === "demo") { router.push(`/learn/${slug}`); router.refresh(); return; }
      if (j.mode === "razorpay") {
        if (!window.Razorpay) { setMsg("Payment window failed to load. Please refresh and try again."); setBusy(false); return; }
        new window.Razorpay({
          key: j.keyId, amount: j.amount, currency: j.currency, name: "Dyota Infotech", description: title, order_id: j.orderId, prefill: j.prefill, theme: { color: "#0b0c0d" },
          modal: { ondismiss: () => setBusy(false) },
          handler: async (r) => {
            const v = await fetch("/api/checkout/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(r) });
            if (v.ok) { router.push(`/learn/${slug}`); router.refresh(); } else { setMsg("Payment received but could not be confirmed. Contact support with your payment ID."); setBusy(false); }
          },
        }).open();
      }
    } catch { setMsg("Network error. Please try again."); setBusy(false); }
  }

  return (
    <div>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <button className="btn" onClick={go} disabled={busy}>{busy ? "Please wait…" : price === 0 ? "Enrol free" : `Enrol for ${priceLabel(price)}`}</button>
      <p role="alert" aria-live="polite" className="mt-3 min-h-5 text-sm text-red-700">{msg}</p>
    </div>
  );
}
