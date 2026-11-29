import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { pool } from "@/lib/db";
import { getSession } from "@/lib/session";
import { checkoutSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { createRazorpayOrder, demoEnrollAllowed, razorpayEnabled } from "@/lib/payments";
import { getCourseById, isEnrolled } from "@/lib/content";
import { forbidden, readJson, sameOrigin } from "@/lib/security";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return forbidden();
  const s = await getSession();
  if (!s) return NextResponse.json({ error: "Please sign in first." }, { status: 401 });
  if (!rateLimit(`checkout:${s.user.id}`, 10, 10 * 60_000)) return NextResponse.json({ error: "Too many attempts. Try again shortly." }, { status: 429 });
  const parsed = checkoutSchema.safeParse(await readJson(req, 1000));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const course = await getCourseById(parsed.data.courseId);
  if (!course || !course.published) return NextResponse.json({ error: "Course not found." }, { status: 404 });
  if (await isEnrolled(s.user.id, course.id)) return NextResponse.json({ mode: "enrolled" });

  const orderId = `ord_${crypto.randomBytes(9).toString("hex")}`;
  const enrol = async (provider: string, paid: boolean) => {
    await pool.query(`INSERT INTO course_orders (id,user_id,course_id,amount_inr,status,provider,paid_at) VALUES ($1,$2,$3,$4,$5,$6,$7)`,
      [orderId, s.user.id, course.id, course.price_inr, paid ? "paid" : "created", provider, paid ? new Date() : null]);
    if (paid) await pool.query(`INSERT INTO enrollments (user_id,course_id,order_id) VALUES ($1,$2,$3) ON CONFLICT DO NOTHING`, [s.user.id, course.id, orderId]);
  };

  if (course.price_inr === 0) { await enrol("free", true); return NextResponse.json({ mode: "free" }); }

  if (razorpayEnabled()) {
    try {
      const rp = await createRazorpayOrder(orderId, course.price_inr);
      await pool.query(`INSERT INTO course_orders (id,user_id,course_id,amount_inr,status,provider,provider_order_id) VALUES ($1,$2,$3,$4,'created','razorpay',$5)`, [orderId, s.user.id, course.id, course.price_inr, rp.id]);
      return NextResponse.json({ mode: "razorpay", keyId: process.env.RAZORPAY_KEY_ID, orderId: rp.id, amount: rp.amount, currency: rp.currency, prefill: { name: s.user.name, email: s.user.email } });
    } catch (e) {
      console.error(e);
      return NextResponse.json({ error: "Could not reach the payment provider. Please try again." }, { status: 502 });
    }
  }

  if (demoEnrollAllowed()) { await enrol("demo", true); return NextResponse.json({ mode: "demo" }); }
  return NextResponse.json({ error: "Payments are not enabled yet. Please check back soon." }, { status: 503 });
}
