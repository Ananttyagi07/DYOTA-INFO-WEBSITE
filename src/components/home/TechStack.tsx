import Link from "next/link";
import Reveal from "@/components/fx/Reveal";
import { Section } from "@/components/ui/Section";
import { techCategories } from "@/data/company";

export default function TechStack() {
  return (
    <Section eyebrow="Tech stack" title="Tools we use every day." outline={["every", "day."]} lede="A short list from a long one. We pick the tool that fits the job.">
      <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
        {techCategories.slice(0, 6).map((c, i) => (
          <Reveal key={c.name} delay={(i % 2) * 0.1}>
            <div className="border-t border-line pt-4">
              <h3 className="font-display text-xl font-semibold">{c.name}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">{c.items.slice(0, 8).map((t) => <li key={t} className="rounded-full border border-line bg-white px-3 py-1 text-sm text-steel-700">{t}</li>)}</ul>
            </div>
          </Reveal>
        ))}
      </div>
      <Link href="/technologies" className="btn btn-ghost mt-10">All 10 technology areas</Link>
    </Section>
  );
}
