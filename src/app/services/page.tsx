import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import { Section } from "@/components/ui/Section";
import Photo from "@/components/ui/Photo";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Reveal from "@/components/fx/Reveal";
import { engagements } from "@/data/company";
import ServiceTree from "@/components/ui/ServiceTree";
import { getService, groups, servicesIn, type Service } from "@/data/services";
import { solutions, type Solution } from "@/data/solutions";

const SOLUTION_GROUPS = ["Infrastructure", "Operations", "Resilience", "Intelligence"] as const;

export const metadata: Metadata = {
  title: "Services & solutions",
  description: "IT consulting, infrastructure and cloud, data protection, NOC and service desk, SAP services, staffing and training, plus enterprise solutions from Dyota Infotech.",
  alternates: { canonical: "/services" },
};

function Card({ s, i, wide = false }: { s: Service; i: number; wide?: boolean }) {
  return (
    <Reveal delay={(i % 3) * 0.07} className="h-full">
      <SpotlightCard className="lift panel h-full overflow-hidden rounded-3xl">
        <Link href={`/services/${s.slug}`} className={wide ? "grid h-full md:grid-cols-[1.1fr_1fr]" : "flex h-full flex-col"} data-cursor="VIEW">
          <Photo k={s.photo} className={wide ? "min-h-[240px] md:min-h-full" : "aspect-[16/9]"} sizes={wide ? "(min-width:768px) 45vw, 100vw" : "(min-width:1024px) 33vw, 100vw"} />
          <div className="flex flex-1 flex-col p-6 md:p-8">
            <h3 className="font-display text-2xl font-semibold">{s.title}</h3>
            <p className="mt-2 text-steel-700">{s.line}</p>
            <ul className="mt-4 grid gap-1 text-sm text-steel-700">{s.features.slice(0, 4).map((f) => <li key={f} className="flex gap-2"><span aria-hidden className="text-blue">→</span>{f}</li>)}</ul>
            <span className="eyebrow mt-auto pt-5">Read more <span className="arrow-slide">→</span></span>
          </div>
        </Link>
      </SpotlightCard>
    </Reveal>
  );
}

function SolutionCard({ s, i }: { s: Solution; i: number }) {
  return (
    <Reveal delay={(i % 3) * 0.07} className="h-full">
      <SpotlightCard className="lift panel h-full overflow-hidden rounded-3xl">
        <Link href={`/solutions/${s.slug}`} className="flex h-full flex-col" data-cursor="VIEW">
          <Photo k={s.photo} className="aspect-[16/9]" sizes="(min-width:1024px) 33vw, 100vw" />
          <div className="flex flex-1 flex-col p-6 md:p-8">
            <h3 className="font-display text-2xl font-semibold">{s.title}</h3>
            <p className="mt-2 text-steel-700">{s.line}</p>
            <ul className="mt-4 grid gap-1 text-sm text-steel-700">{s.features.slice(0, 3).map((f) => <li key={f} className="flex gap-2"><span aria-hidden className="text-blue">→</span>{f}</li>)}</ul>
            <span className="eyebrow mt-auto pt-5">Read more <span className="arrow-slide">→</span></span>
          </div>
        </Link>
      </SpotlightCard>
    </Reveal>
  );
}

export default function ServicesPage() {
  const start = getService("it-consulting")!;
  return (
    <>
      <PageHero image="dc-racks" eyebrow="Services & solutions" title="Practical IT, from design to day-two support." outline={["Practical", "support."]} lede="Six service areas and twelve enterprise solutions, from one team. Start with a consulting conversation, then add implementation, support, resourcing or training as you need them.">
        <div className="grid gap-4">
          <div>
            <p className="eyebrow mb-2">Services</p>
            <ul className="flex flex-wrap gap-2">{groups.map((g) => <li key={g.key}><a href={`#${g.key}`} className="eyebrow block rounded-full border border-line bg-white px-4 py-2 hover:bg-tint">{g.title}</a></li>)}</ul>
          </div>
          <div>
            <p className="eyebrow mb-2">Solutions</p>
            <ul className="flex flex-wrap gap-2">{SOLUTION_GROUPS.map((g) => <li key={g}><a href={`#solutions-${g.toLowerCase()}`} className="eyebrow block rounded-full border border-line bg-white px-4 py-2 hover:bg-tint">{g}</a></li>)}</ul>
          </div>
        </div>
      </PageHero>

      <section className="px-4 pb-6 md:px-6"><div className="mx-auto max-w-[1500px]"><ServiceTree /></div></section>

      <Section eyebrow="Start here" className="!pt-6 !pb-10 md:!pb-14">
        <Card s={start} i={0} wide />
      </Section>

      {groups.map((g) => (
        <Section key={g.key} id={g.key} eyebrow={`${g.n} · ${g.title}`} title={g.title} lede={g.line} className="!py-10 md:!py-14 scroll-mt-24">
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {servicesIn(g.key).map((s, i) => <li key={s.slug}><Card s={s} i={i} /></li>)}
          </ul>
        </Section>
      ))}

      <Section id="solutions" eyebrow="Solutions" title="Enterprise solutions." outline={["solutions."]} lede="Twelve ready-to-scope solutions across infrastructure, operations, resilience and intelligence." className="!pb-4 scroll-mt-24" />
      {SOLUTION_GROUPS.map((g) => (
        <Section key={g} id={`solutions-${g.toLowerCase()}`} eyebrow={`Solutions · ${g}`} className="!py-8 md:!py-10 scroll-mt-24">
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {solutions.filter((x) => x.group === g).map((x, i) => <li key={x.slug}><SolutionCard s={x} i={i} /></li>)}
          </ul>
        </Section>
      ))}

      <Section dark eyebrow="How we engage" title="Three ways to work with us." outline={["work", "with", "us."]} lede="Pick the model that matches the job. They can be combined.">
        <ul className="grid gap-6 md:grid-cols-3">
          {engagements.map((e, i) => (
            <li key={e.code}><Reveal delay={i * 0.08}><div className="h-full border-t border-steel-500 pt-5"><span className="eyebrow text-accent">{e.code}</span><h3 className="font-display mt-2 text-2xl font-semibold">{e.title}</h3><p className="mt-2 text-steel-300">{e.text}</p></div></Reveal></li>
          ))}
        </ul>
        <Link href="/about/how-we-work" className="btn btn-light mt-10">How we work</Link>
      </Section>
      <CtaBand title="Not sure where to start?" text="Describe your environment and what you need. We will suggest an approach." />
    </>
  );
}
