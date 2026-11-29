import crypto from "node:crypto";

export const razorpayEnabled = () => Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);
/** Demo enrolment (no money) is only allowed outside production, or when explicitly switched on. */
export const demoEnrollAllowed = () => process.env.NODE_ENV !== "production" || process.env.ALLOW_DEMO_ENROLL === "true";

/** Razorpay signature: HMAC-SHA256 of "order_id|payment_id" with the key secret. */
export function verifyRazorpaySignature(orderId: string, paymentId: string, signature: string, secret = process.env.RAZORPAY_KEY_SECRET ?? "") {
  if (!secret) return false;
  const expected = crypto.createHmac("sha256", secret).update(`${orderId}|${paymentId}`).digest("hex");
  const a = Buffer.from(expected), b = Buffer.from(signature);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

/** Create a Razorpay order over their REST API. Amount is in rupees; Razorpay wants paise. */
export async function createRazorpayOrder(receipt: string, amountInr: number) {
  const auth = Buffer.from(`${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`).toString("base64");
  const res = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
    body: JSON.stringify({ amount: amountInr * 100, currency: "INR", receipt }),
  });
  if (!res.ok) throw new Error(`Razorpay order failed (${res.status})`);
  return (await res.json()) as { id: string; amount: number; currency: string };
}
