import CountUp from "@/components/fx/CountUp";
import { Section, Unverified } from "@/components/ui/Section";
import { stats } from "@/data/company";

export default function Numbers() {
  return (
    <Section eyebrow="In numbers" soft className="!py-16 md:!py-24">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-10 py-6 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label}>
            <dd className="font-display text-5xl font-bold text-ink md:text-7xl"><CountUp to={s.value} suffix={s.suffix} /></dd>
            <dt className="eyebrow muted mt-2">{s.label}</dt>
          </div>
        ))}
      </dl>
      <p className="mt-4 flex items-center gap-2 text-sm text-steel-700"><Unverified /> Figures carried over from the previous site.</p>
    </Section>
  );
}
