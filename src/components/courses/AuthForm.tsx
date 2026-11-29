"use client";
import { useState } from "react";
import { signIn, signUp } from "@/lib/auth-client";

export default function AuthForm({ next = "/my-learning", initialMode = "signin" }: { next?: string; initialMode?: "signin" | "signup" }) {
  const [mode, setMode] = useState(initialMode);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : "/my-learning";

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email")), password = String(fd.get("password")), name = String(fd.get("name") ?? "");
    setBusy(true); setErr("");
    const res = mode === "signup" ? await signUp.email({ email, password, name }) : await signIn.email({ email, password });
    setBusy(false);
    if (res.error) { setErr(res.error.message ?? "Something went wrong."); return; }
    // full navigation: the new session cookie is picked up by every server component, with no stale router cache
    window.location.assign(safeNext);
  }

  return (
    <form onSubmit={submit} className="panel grid gap-5 rounded-2xl p-6 md:p-8">
      <div className="flex gap-2" role="tablist" aria-label="Sign in or create account">
        {(["signin", "signup"] as const).map((m) => (
          <button key={m} type="button" role="tab" aria-selected={mode === m} onClick={() => { setMode(m); setErr(""); }}
            className={`eyebrow flex-1 rounded-full border border-line px-4 py-2 ${mode === m ? "bg-ink text-steel-50" : "hover:bg-tint"}`}>{m === "signin" ? "Sign in" : "Create account"}</button>
        ))}
      </div>
      {mode === "signup" && <div><label className="lbl" htmlFor="a-name">Full name</label><input id="a-name" name="name" required className="field" autoComplete="name" /></div>}
      <div><label className="lbl" htmlFor="a-email">Email</label><input id="a-email" name="email" type="email" required className="field" autoComplete="email" /></div>
      <div><label className="lbl" htmlFor="a-pw">Password {mode === "signup" && "(8+ characters)"}</label><input id="a-pw" name="password" type="password" required minLength={8} className="field" autoComplete={mode === "signup" ? "new-password" : "current-password"} /></div>
      <button className="btn no-arrow" disabled={busy}>{busy ? "Please wait…" : mode === "signup" ? "Create account" : "Sign in"}</button>
      <p role="alert" aria-live="polite" className="min-h-5 text-sm text-red-700">{err}</p>
    </form>
  );
}
