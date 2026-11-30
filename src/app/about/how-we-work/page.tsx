import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import { Section } from "@/components/ui/Section";
import Reveal from "@/components/fx/Reveal";
import { approach, ENGAGEMENT_NOTE, engagements, principles } from "@/data/company";

export const metadata: Metadata = { title: "How we work", description: "Our five-step approach and the three ways to engage Dyota Infotech: project-based delivery, managed support and resource augmentation.", alternates: { canonical: "/about/how-we-work" } };

export default function HowWeWorkPage() {
  return (
    <>
      <PageHero image="planning" eyebrow="About · How we work" title="Understand, design, deliver, support, improve." outline={["deliver,", "improve."]} lede="A simple engagement approach designed for small and mid-sized IT teams, MSPs and project-based delivery partners." />

      <Section eyebrow="Our approach" title="Five steps, every time." outline={["Five"]} className="!pt-6">
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {approach.map((a, i) => (
            <li key={a.n}><Reveal delay={i * 0.06} className="h-full"><div className="panel h-full rounded-2xl p-6"><span className="eyebrow">{a.n}</span><h3 className="font-display mt-2 text-2xl font-semibold">{a.title}</h3><p className="mt-3 text-sm text-steel-700">{a.text}</p><ul className="mt-4 grid gap-1 text-sm text-steel-700">{a.points.map((p) => <li key={p} className="flex gap-2"><span aria-hidden className="text-blue">→</span>{p}</li>)}</ul></div></Reveal></li>
          ))}
        </ol>
      </Section>

      <Section dark eyebrow="Engagement models" title="Three ways to work together." outline={["together."]}>
        <ul className="grid gap-6 md:grid-cols-3">
          {engagements.map((e, i) => (
            <li key={e.code}><Reveal delay={i * 0.08} className="h-full"><div className="h-full rounded-2xl border border-white/20 bg-white/5 p-7"><span className="font-display grid h-11 w-11 place-items-center rounded-full bg-accent text-xl font-bold text-ink">{e.code}</span><h3 className="font-display mt-5 text-2xl font-semibold">{e.title}</h3><p className="mt-3 text-steel-200">{e.text}</p><p className="eyebrow mt-5 text-accent">Good for</p><p className="mt-1 text-steel-300">{e.fit}</p></div></Reveal></li>
          ))}
        </ul>
        <p className="mt-10 max-w-3xl text-steel-300">{ENGAGEMENT_NOTE}</p>
      </Section>

      <Section eyebrow="Operating principles" title="How we run operations." outline={["operations."]}>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">{principles.map((p, i) => <li key={p.title}><Reveal delay={i * 0.07}><div className="border-t border-line pt-5"><span className="eyebrow">0{i + 1}</span><h3 className="font-display mt-2 text-xl font-semibold">{p.title}</h3><p className="mt-2 text-steel-700">{p.text}</p></div></Reveal></li>)}</ul>
      </Section>
      <CtaBand title="Tell us your scope." text="Share what you need, your operating hours and any constraints. We will propose a model." />
    </>
  );
}
