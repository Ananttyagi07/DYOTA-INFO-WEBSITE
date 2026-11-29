import { NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { getSession } from "@/lib/session";
import { verifySchema } from "@/lib/validation";
import { verifyRazorpaySignature } from "@/lib/payments";
import { completeOrder } from "@/lib/orders";
import { forbidden, readJson, sameOrigin } from "@/lib/security";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return forbidden();
  const s = await getSession();
  if (!s) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  const p = verifySchema.safeParse(await readJson(req, 2000));
  if (!p.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const { razorpay_order_id: oid, razorpay_payment_id: pid, razorpay_signature: sig } = p.data;
  if (!verifyRazorpaySignature(oid, pid, sig)) return NextResponse.json({ error: "Payment could not be verified." }, { status: 400 });
  // the order must belong to this user
  const { rows } = await pool.query(`SELECT id FROM course_orders WHERE provider_order_id = $1 AND user_id = $2`, [oid, s.user.id]);
  if (!rows[0]) return NextResponse.json({ error: "Order not found." }, { status: 404 });
  await completeOrder(oid, pid);
  return NextResponse.json({ ok: true });
}
