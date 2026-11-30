import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import { Section } from "@/components/ui/Section";
import CountUp from "@/components/fx/CountUp";
import Reveal from "@/components/fx/Reveal";
import ParallaxPhoto from "@/components/fx/ParallaxPhoto";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { pillars, stats, values } from "@/data/company";
import { groups, servicesIn } from "@/data/services";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = { title: "About", description: `${BRAND.name}: a focused IT partner for growing businesses. Consulting, solutions, support and training.`, alternates: { canonical: "/about" } };

export default function AboutPage() {
  return (
    <>
      <PageHero image="city" eyebrow="About" title="A focused IT partner for growing businesses." outline={["focused", "partner"]} lede={`${BRAND.legalName} brings together practical technology consulting, implementation support and skills development for organisations that need dependable IT capability without unnecessary complexity.`} />

      <Section eyebrow="What we do" title="Three things, done well." outline={["well."]}>
        <ol className="grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <li key={p.title}><Reveal delay={i * 0.08} className="h-full"><div className="panel h-full rounded-2xl p-7"><span className="eyebrow">0{i + 1}</span><h3 className="font-display mt-2 text-2xl font-semibold">{p.title}</h3><p className="mt-3 text-steel-700">{p.text}</p></div></Reveal></li>
          ))}
        </ol>
      </Section>

      <section className="px-4 md:px-6"><div className="mx-auto max-w-[1500px]"><ParallaxPhoto k="dc-racks" className="aspect-[21/9] rounded-[28px]" sizes="100vw" strength={10} /></div></section>

      <Section dark eyebrow="Our delivery model" title="Small, responsive and clearly scoped." outline={["responsive"]} lede="We work with clients and technology partners through clearly scoped engagements, flexible resource support and direct communication.">
        <ul className="grid gap-6 md:grid-cols-3">{values.map((v, i) => <li key={v.title}><Reveal delay={i * 0.08}><div className="border-t border-steel-500 pt-5"><span className="eyebrow text-accent">0{i + 1}</span><h3 className="font-display mt-2 text-3xl font-semibold">{v.title}</h3><p className="mt-2 text-steel-300">{v.text}</p></div></Reveal></li>)}</ul>
        <dl className="mt-16 grid grid-cols-2 gap-8 lg:grid-cols-4">{stats.map((s) => <div key={s.label}><dd className="font-display text-5xl font-bold text-white md:text-7xl"><CountUp to={s.value} suffix={s.suffix} /></dd><dt className="eyebrow mt-2 text-steel-300">{s.label}</dt></div>)}</dl>
      </Section>

      <Section eyebrow="Where we work" title="Six service areas." outline={["Six"]} lede="The full portfolio is on the services page. Each area has its own lead.">
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((g, i) => (
            <li key={g.key}><Reveal delay={(i % 3) * 0.06} className="h-full"><SpotlightCard className="lift panel h-full rounded-2xl"><Link href={`/services#${g.key}`} className="block h-full p-6"><span className="eyebrow">{g.n}</span><h3 className="font-display mt-1 text-xl font-semibold">{g.title}</h3><p className="mt-2 text-sm text-steel-700">{g.line}</p><p className="eyebrow mt-4">{servicesIn(g.key).length} {servicesIn(g.key).length === 1 ? "service" : "services"} →</p></Link></SpotlightCard></Reveal></li>
          ))}
        </ul>
        <div className="mt-12 flex flex-wrap gap-3"><Link href="/about/leadership" className="btn">Meet the leadership</Link><Link href="/about/how-we-work" className="btn btn-ghost">How we work</Link></div>
      </Section>
      <CtaBand />
    </>
  );
}
