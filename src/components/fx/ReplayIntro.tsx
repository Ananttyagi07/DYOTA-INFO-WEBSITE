"use client";

export default function ReplayIntro() {
  return (
    <button className="eyebrow text-steel-300 underline underline-offset-4 hover:text-accent" onClick={() => { try { sessionStorage.removeItem("dy-intro"); } catch {} window.scrollTo(0, 0); window.location.reload(); }}>
      Replay intro
    </button>
  );
}
