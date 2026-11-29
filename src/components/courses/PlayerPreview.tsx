import Photo from "@/components/ui/Photo";

const LESSONS = [
  { t: "What an L2 actually owns", m: 8, done: true },
  { t: "Users, permissions and sudo", m: 14, done: true },
  { t: "systemd: services, timers, logs", m: 18, done: false, now: true },
  { t: "Disk, LVM and filesystems", m: 20, done: false },
  { t: "Networking triage from the shell", m: 18, done: false },
  { t: "Bash scripting for repeatable fixes", m: 22, done: false },
];

/** A static mock of the lesson player, so visitors can see what learning here looks like. */
export default function PlayerPreview({ className = "" }: { className?: string }) {
  return (
    <div className={`overflow-hidden rounded-3xl bg-white text-ink shadow-[0_50px_90px_-40px_rgba(0,0,0,.7)] ${className}`} role="img" aria-label="Preview of the course player: a video lesson with a lesson list and progress bar">
      <div className="flex items-center gap-2 border-b border-line bg-soft px-4 py-3" aria-hidden>
        <span className="h-3 w-3 rounded-full bg-steel-200" /><span className="h-3 w-3 rounded-full bg-steel-200" /><span className="h-3 w-3 rounded-full bg-steel-200" />
        <span className="ml-3 truncate rounded-full bg-white px-4 py-1 text-xs text-steel-500">dyota.com/learn/linux-administration-l1-to-l2</span>
      </div>
      <div className="grid md:grid-cols-[1.6fr_1fr]" aria-hidden>
        <div className="p-4 md:p-5">
          <div className="relative aspect-video overflow-hidden rounded-2xl">
            <Photo k="dc-racks" className="absolute inset-0 h-full w-full" sizes="(min-width:1024px) 40vw, 100vw" />
            <div className="absolute inset-0 grid place-items-center"><span className="grid h-16 w-16 place-items-center rounded-full bg-white/95 text-xl text-blue shadow-xl">▶</span></div>
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-8 text-xs text-white"><span>06:12</span><span className="h-1 flex-1 rounded-full bg-white/30"><span className="block h-1 w-1/3 rounded-full bg-accent" /></span><span>18:00</span></div>
          </div>
          <p className="eyebrow mt-4">Lesson 3 of 8</p>
          <p className="font-display mt-1 text-xl font-semibold md:text-2xl">systemd: services, timers and logs</p>
          <div className="mt-3 flex flex-wrap gap-2 text-xs"><span className="rounded-full bg-tint px-3 py-1">Notes</span><span className="rounded-full bg-tint px-3 py-1">Code samples</span><span className="rounded-full bg-tint px-3 py-1">Exercise</span></div>
        </div>
        <div className="border-t border-line bg-soft p-4 md:border-l md:border-t-0 md:p-5">
          <p className="eyebrow">Your progress</p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-steel-200"><div className="h-full w-[28%] rounded-full bg-blue" /></div>
          <p className="mt-1 text-xs text-steel-700">2 of 8 complete</p>
          <ol className="mt-4 grid gap-1.5">
            {LESSONS.map((l, i) => (
              <li key={l.t} className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm ${l.now ? "bg-ink text-white" : "bg-white"}`}>
                <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] ${l.done ? "bg-blue text-white" : l.now ? "bg-accent text-ink" : "border border-line"}`}>{l.done ? "✓" : i + 1}</span>
                <span className="flex-1 leading-tight">{l.t}</span><span className={`text-xs ${l.now ? "text-steel-200" : "text-steel-500"}`}>{l.m}m</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
