import Reveal from "@/components/fx/Reveal";
import PlayerPreview from "./PlayerPreview";

const STEPS = [
  { n: "01", t: "Pick a course", d: "Short, practical courses on Linux, cloud, DevOps, security and AI." },
  { n: "02", t: "Pay once", d: "One small payment per course. No subscription, no expiry." },
  { n: "03", t: "Learn your way", d: "Watch, read, practise and track progress on any device." },
];
const FEATURES = [
  ["HD video lessons", "Short lessons you can finish on a coffee break."],
  ["Notes and code", "Copy-paste samples and written summaries for every lesson."],
  ["Progress tracking", "Mark lessons complete and pick up where you stopped."],
  ["Free previews", "Try the first lessons before you decide."],
  ["Lifetime access", "Pay once and come back whenever you need a refresher."],
];

/** "How it works" strip plus a look inside a course. Shared by the home page and /courses. */
export default function CoursesShowcase() {
  return (
    <>
      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.08}>
            <div className="relative h-full rounded-3xl bg-soft p-8">
              <span className="font-display text-6xl font-bold text-blue/20">{s.n}</span>
              <h3 className="font-display mt-2 text-2xl font-semibold">{s.t}</h3>
              <p className="mt-2 text-lg text-steel-700">{s.d}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="dark-band mt-16 overflow-hidden rounded-[32px] px-6 py-12 md:px-12 md:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow mb-3">Inside every course</p>
            <h3 className="font-display text-3xl font-bold leading-tight md:text-5xl">Learn like it <span className="outline-text">matters.</span></h3>
            <ul className="mt-8 grid gap-4">
              {FEATURES.map(([t, d]) => (
                <li key={t} className="flex gap-4"><span aria-hidden className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-xs text-ink">✓</span><div><p className="text-lg font-semibold">{t}</p><p className="text-steel-300">{d}</p></div></li>
              ))}
            </ul>
          </div>
          <Reveal><PlayerPreview /></Reveal>
        </div>
        <p className="eyebrow mt-8 !text-steel-300">Preview of the lesson player · sample content</p>
      </div>
    </>
  );
}
