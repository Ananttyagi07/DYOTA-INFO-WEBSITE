import { requireAdmin } from "@/lib/admin";
import { pool } from "@/lib/db";
import { fmtDate } from "@/lib/format";

export default async function AdminLeads() {
  await requireAdmin();
  const { rows } = await pool.query(`SELECT * FROM leads ORDER BY created_at DESC LIMIT 200`);
  return (
    <div><h1 className="font-display mb-6 text-4xl font-bold">Leads</h1>
      <ul className="grid gap-4">{rows.map((l) => (
        <li key={l.id} className="panel rounded-xl p-5"><div className="flex flex-wrap items-center justify-between gap-2"><p className="font-semibold">{l.name} · <a className="underline" href={`mailto:${l.email}`}>{l.email}</a>{l.phone && ` · ${l.phone}`}</p><p className="eyebrow">{l.type} · {fmtDate(l.created_at)}</p></div>
          {l.company && <p className="text-sm text-steel-700">{l.company}</p>}{l.message && <p className="mt-2 whitespace-pre-wrap">{l.message}</p>}
          {Object.keys(l.data ?? {}).length > 0 && <pre className="mt-2 overflow-x-auto rounded-lg bg-steel-100 p-3 text-xs">{JSON.stringify(l.data, null, 1)}</pre>}</li>))}</ul>
      {rows.length === 0 && <p className="text-steel-700">No leads yet.</p>}</div>
  );
}
