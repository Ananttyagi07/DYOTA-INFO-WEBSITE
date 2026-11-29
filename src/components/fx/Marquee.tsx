export default function Marquee({ words }: { words: string[] }) {
  const row = (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {words.map((w, i) => (
        <span key={i} className="font-display flex items-center gap-10 py-6 text-2xl font-semibold uppercase tracking-tight md:text-5xl">
          {w}<span className="text-accent">◆</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className="ribbon" aria-hidden>
      <div className="ribbon-track">{row}{row}</div>
    </div>
  );
}
