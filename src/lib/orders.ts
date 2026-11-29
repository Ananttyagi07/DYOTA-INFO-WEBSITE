import "server-only";
import { pool } from "./db";

/** Mark a Razorpay order paid and grant access. Safe to call twice (webhook + browser callback). */
export async function completeOrder(providerOrderId: string, paymentId: string) {
  const { rows } = await pool.query(
    `UPDATE course_orders SET status = 'paid', provider_payment_id = $2, paid_at = COALESCE(paid_at, now()) WHERE provider_order_id = $1 RETURNING id, user_id, course_id`,
    [providerOrderId, paymentId]);
  const o = rows[0];
  if (!o) return false;
  await pool.query(`INSERT INTO enrollments (user_id, course_id, order_id) VALUES ($1,$2,$3) ON CONFLICT DO NOTHING`, [o.user_id, o.course_id, o.id]);
  return true;
}
