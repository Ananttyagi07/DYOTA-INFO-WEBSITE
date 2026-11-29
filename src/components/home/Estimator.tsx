"use client";
import { useEffect, useRef, useState } from "react";
import { create } from "zustand";
import { gsap } from "@/lib/gsap";
import { Section } from "@/components/ui/Section";
import { estimate, FEATURES, PRODUCTS, TIMELINE_FACTOR, type ProductType, type Timeline } from "@/lib/estimate";

type S = { step: number; type: ProductType; features: string[]; timeline: Timeline; budget: number; set: (p: Partial<S>) => void; toggle: (id: string) => void };
const useEst = create<S>((set) => ({
  step: 0, type: "web", features: [], timeline: "standard", budget: 600_000,
  set: (p) => set(p),
  toggle: (id) => set((s) => ({ features: s.features.includes(id) ? s.features.filter((f) => f !== id) : [...s.features, id] })),
}));

const lakh = (n: number) => (n >= 100_000 ? `₹${(n / 100_000).toFixed(n % 100_000 === 0 ? 0 : 1)}L` : `₹${Math.round(n / 1000)}K`);
const STEPS = ["Product", "Features", "Timeline", "Budget"];

function Live({ low, high, weeks, team }: { low: number; high: number; weeks: number; team: number }) {
  const ref = useRef({ low, high, weeks, team });
  const [v, setV] = useState({ low, high, weeks, team });
  useEffect(() => {
    const o = { ...ref.current };
    const tw = gsap.to(o, { low, high, weeks, team, duration: 0.7, ease: "power3.out", onUpdate: () => { ref.current = { ...o }; setV({ ...o }); } });
    return () => { tw.kill(); };
  }, [low, high, weeks, team]);
  return (
    <div className="dark-band rounded-3xl p-7 md:p-9" aria-live="polite">
      <p className="eyebrow text-steel-300">Planning estimate</p>
      <p className="font-display mt-3 text-4xl font-bold tabular-nums md:text-5xl">{lakh(Math.round(v.low / 5000) * 5000)} <span className="text-steel-500">–</span> {lakh(Math.round(v.high / 5000) * 5000)}</p>
      <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-steel-700 pt-5">
        <div><dt className="eyebrow text-steel-300">Duration</dt><dd className="font-display text-3xl font-semibold tabular-nums">{Math.round(v.weeks)} <span className="text-base text-steel-300">weeks</span></dd></div>
        <div><dt className="eyebrow text-steel-300">Team</dt><dd className="font-display text-3xl font-semibold tabular-nums">{Math.round(v.team)} <span className="text-base text-steel-300">engineers</span></dd></div>
      </dl>
    </div>
  );
}

export default function Estimator() {
  const s = useEst();
  const e = estimate(s.type, s.features, s.timeline);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [err, setErr] = useState("");
  const fits = s.budget >= e.high ? "Comfortably within your budget." : s.budget >= e.low ? "Within your budget at the lower end." : "Above your budget. We can talk about a smaller first phase.";

  async function send(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    setStatus("sending"); setErr("");
    try {
      const res = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
        type: "estimate", name: fd.get("name"), email: fd.get("email"), website: fd.get("website") || "",
        message: `Estimate ${lakh(e.low)}-${lakh(e.high)}, ${e.weeks} weeks, team of ${e.team}`,
        data: { product: PRODUCTS[s.type].label, features: s.features, timeline: s.timeline, budgetInr: s.budget, lowInr: e.low, highInr: e.high, weeks: e.weeks, team: e.team },
      }) });
      const j = await res.json(); if (j.ok) setStatus("done"); else { setStatus("error"); setErr(j.error ?? "Something went wrong."); }
    } catch { setStatus("error"); setErr("Network error. Please try again."); }
  }

  return (
    <Section soft id="estimator" eyebrow="Project estimator" title="What would it cost?" outline={["cost?"]} lede="Answer four quick questions for a planning range. It's a rough guide, not a quote. Leave your email and we'll send a proper one.">
      <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div className="panel rounded-3xl p-6 md:p-8">
          <ol className="mb-8 flex flex-wrap gap-2" aria-label="Steps">
            {STEPS.map((l, i) => (
              <li key={l}><button type="button" onClick={() => s.set({ step: i })} aria-current={s.step === i ? "step" : undefined}
                className={`eyebrow rounded-full border border-line px-4 py-2 ${s.step === i ? "bg-ink text-white" : "hover:bg-tint"}`}>{i + 1}. {l}</button></li>
            ))}
          </ol>
          {s.step === 0 && (
            <fieldset><legend className="font-display mb-4 text-xl font-semibold">What are you building?</legend>
              <div className="grid gap-3 sm:grid-cols-2">{(Object.keys(PRODUCTS) as ProductType[]).map((k) => (
                <label key={k} className={`flex cursor-pointer items-center gap-3 rounded-xl border border-line p-4 transition-colors ${s.type === k ? "border-blue bg-tint" : "bg-white hover:bg-soft"}`}>
                  <input type="radio" name="type" className="sr-only" checked={s.type === k} onChange={() => s.set({ type: k })} /><span className="font-semibold">{PRODUCTS[k].label}</span></label>
              ))}</div></fieldset>
          )}
          {s.step === 1 && (
            <fieldset><legend className="font-display mb-4 text-xl font-semibold">Which features do you need?</legend>
              <div className="grid gap-3 sm:grid-cols-2">{FEATURES.map((f) => (
                <label key={f.id} className={`flex cursor-pointer items-center gap-3 rounded-xl border border-line p-4 transition-colors ${s.features.includes(f.id) ? "border-blue bg-tint" : "bg-white hover:bg-soft"}`}>
                  <input type="checkbox" className="h-4 w-4 accent-black" checked={s.features.includes(f.id)} onChange={() => s.toggle(f.id)} /><span className="font-semibold">{f.label}</span></label>
              ))}</div></fieldset>
          )}
          {s.step === 2 && (
            <fieldset><legend className="font-display mb-4 text-xl font-semibold">How soon do you need it?</legend>
              <div className="grid gap-3">{(Object.keys(TIMELINE_FACTOR) as Timeline[]).map((k) => (
                <label key={k} className={`flex cursor-pointer items-center gap-3 rounded-xl border border-line p-4 transition-colors ${s.timeline === k ? "border-blue bg-tint" : "bg-white hover:bg-soft"}`}>
                  <input type="radio" name="timeline" className="sr-only" checked={s.timeline === k} onChange={() => s.set({ timeline: k })} /><span className="font-semibold">{TIMELINE_FACTOR[k].label}</span></label>
              ))}</div></fieldset>
          )}
          {s.step === 3 && (
            <div>
              <label htmlFor="budget" className="font-display mb-4 block text-xl font-semibold">Your budget: <span className="tabular-nums">{lakh(s.budget)}</span></label>
              <input id="budget" type="range" min={50_000} max={3_000_000} step={50_000} value={s.budget} className="range" style={{ ["--p" as string]: `${((s.budget - 50_000) / 2_950_000) * 100}%` }} onChange={(ev) => s.set({ budget: Number(ev.target.value) })} />
              <p className="mt-4 text-steel-700">{fits}</p>
              {status === "done" ? <p role="status" className="panel mt-6 rounded-xl p-4">Thanks. We&apos;ll email you a proper quote within one working day.</p> : (
                <form onSubmit={send} className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div><label className="lbl" htmlFor="est-name">Name *</label><input id="est-name" name="name" required className="field" autoComplete="name" /></div>
                  <div><label className="lbl" htmlFor="est-email">Email *</label><input id="est-email" name="email" type="email" required className="field" autoComplete="email" /></div>
                  <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
                  <div className="flex flex-wrap items-center gap-4 sm:col-span-2"><button className="btn" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Get a quote"}</button><p role="status" aria-live="polite" className="text-sm text-red-700">{err}</p></div>
                </form>
              )}
            </div>
          )}
          <div className="mt-8 flex justify-between">
            <button type="button" className="btn btn-ghost no-arrow" disabled={s.step === 0} onClick={() => s.set({ step: s.step - 1 })}>← Back</button>
            {s.step < 3 && <button type="button" className="btn" onClick={() => s.set({ step: s.step + 1 })}>Next</button>}
          </div>
        </div>
        <Live {...e} />
      </div>
    </Section>
  );
}
