import { requireAdmin } from "@/lib/admin";
import { pool } from "@/lib/db";
import { inr, fmtDate } from "@/lib/format";

export default async function AdminOrders() {
  await requireAdmin();
  const { rows } = await pool.query(`SELECT o.id, o.amount_inr, o.status, o.provider, o.created_at, u.email, c.title FROM course_orders o JOIN "user" u ON u.id=o.user_id JOIN courses c ON c.id=o.course_id ORDER BY o.created_at DESC LIMIT 200`);
  return (
    <div><h1 className="font-display mb-6 text-4xl font-bold">Orders</h1>
      <p className="mb-4 max-w-[70ch] text-sm text-steel-700">Provider <code>demo</code> = enrolled without payment (development only). <code>razorpay</code> = real payment.</p>
      <div className="overflow-x-auto"><table className="w-full border-collapse text-left text-sm"><thead><tr className="eyebrow border-b border-line"><th className="py-3">Date</th><th>Learner</th><th>Course</th><th>Amount</th><th>Status</th><th>Provider</th></tr></thead>
        <tbody>{rows.map((r) => <tr key={r.id} className="border-b border-steel-300"><td className="py-3">{fmtDate(r.created_at)}</td><td>{r.email}</td><td>{r.title}</td><td>{inr(r.amount_inr)}</td><td>{r.status}</td><td>{r.provider}</td></tr>)}</tbody></table>
        {rows.length === 0 && <p className="mt-6 text-steel-700">No orders yet.</p>}</div></div>
  );
}
