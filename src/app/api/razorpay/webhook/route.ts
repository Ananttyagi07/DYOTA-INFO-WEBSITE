import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { completeOrder } from "@/lib/orders";

// Backup for the browser callback: if a learner pays and closes the tab, Razorpay still tells us.
// Dashboard -> Webhooks -> URL = https://<domain>/api/razorpay/webhook, event "order.paid", secret = RAZORPAY_WEBHOOK_SECRET.
export async function POST(req: Request) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "Webhook not configured." }, { status: 503 });
  const raw = await req.text();
  if (raw.length > 100_000) return NextResponse.json({ error: "Too large." }, { status: 413 });
  const sig = req.headers.get("x-razorpay-signature") ?? "";
  const expected = crypto.createHmac("sha256", secret).update(raw).digest("hex");
  const a = Buffer.from(expected), b = Buffer.from(sig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return NextResponse.json({ error: "Bad signature." }, { status: 400 });
  let ev;
  try { ev = JSON.parse(raw); } catch { return NextResponse.json({ error: "Bad body." }, { status: 400 }); }
  if (ev.event === "order.paid") {
    const orderId = ev.payload?.order?.entity?.id; const paymentId = ev.payload?.payment?.entity?.id;
    if (orderId && paymentId) await completeOrder(orderId, paymentId);
  }
  return NextResponse.json({ ok: true });
}
