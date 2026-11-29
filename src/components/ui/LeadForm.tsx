"use client";
import { useState } from "react";

export type Field = { name: string; label: string; type?: "text" | "email" | "tel" | "textarea" | "select" | "date"; options?: string[]; required?: boolean; half?: boolean; placeholder?: string };

/** Generic validated-on-the-server form that posts to /api/leads. Extra fields go to `data`. */
export default function LeadForm({ type, fields, submit = "Send message", success = "Thanks. We'll reply within one working day." }: {
  type: "contact" | "support" | "partner" | "training"; fields: Field[]; submit?: string; success?: string;
}) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const core = ["name", "email", "phone", "company", "message", "website"];
    const data: Record<string, string> = {};
    for (const [k, v] of fd.entries()) if (!core.includes(k) && String(v).trim()) data[k] = String(v);
    setState("sending"); setMsg("");
    try {
      const res = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, name: fd.get("name"), email: fd.get("email"), phone: fd.get("phone") || "", company: fd.get("company") || "", message: fd.get("message") || "", website: fd.get("website") || "", data }) });
      const j = await res.json();
      if (j.ok) { setState("done"); (e.target as HTMLFormElement).reset(); } else { setState("error"); setMsg(j.error ?? "Something went wrong."); }
    } catch { setState("error"); setMsg("Network error. Please try again."); }
  }

  return (
    <form onSubmit={onSubmit} className="panel grid gap-5 rounded-2xl p-6 md:grid-cols-2 md:p-8" noValidate={false}>
      {fields.map((f) => (
        <div key={f.name} className={f.half === false || f.type === "textarea" ? "md:col-span-2" : ""}>
          <label className="lbl" htmlFor={`f-${f.name}`}>{f.label}{f.required ? " *" : ""}</label>
          {f.type === "textarea" ? <textarea id={`f-${f.name}`} name={f.name} rows={5} required={f.required} placeholder={f.placeholder} className="field" />
            : f.type === "select" ? (<select id={`f-${f.name}`} name={f.name} required={f.required} className="field" defaultValue=""><option value="" disabled>Select…</option>{f.options!.map((o) => <option key={o}>{o}</option>)}</select>)
            : <input id={`f-${f.name}`} name={f.name} type={f.type ?? "text"} required={f.required} placeholder={f.placeholder} className="field" autoComplete={f.name === "email" ? "email" : f.name === "name" ? "name" : undefined} />}
        </div>
      ))}
      {/* honeypot: hidden from people, tempting to bots */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="md:col-span-2 flex flex-wrap items-center gap-4">
        <button className="btn" disabled={state === "sending"}>{state === "sending" ? "Sending…" : submit}</button>
        <p role="status" aria-live="polite" className={`text-sm ${state === "error" ? "text-red-700" : "text-steel-700"}`}>{state === "done" ? success : state === "error" ? msg : ""}</p>
      </div>
    </form>
  );
}
