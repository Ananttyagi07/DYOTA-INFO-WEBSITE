"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto grid min-h-[80vh] max-w-xl place-content-center gap-6 px-6 pt-24 text-center" role="alert">
      <p className="eyebrow">Something went wrong</p>
      <h1 className="font-display text-5xl font-bold md:text-7xl">That <span className="outline-text">broke.</span></h1>
      <p className="text-steel-700">An unexpected error occurred. Try again, and if it keeps happening, let us know.</p>
      <button className="btn mx-auto" onClick={reset}>Try again</button>
    </div>
  );
}
