import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import { Section, Unverified } from "@/components/ui/Section";
import CountUp from "@/components/fx/CountUp";
import Reveal from "@/components/fx/Reveal";
import ParallaxPhoto from "@/components/fx/ParallaxPhoto";
import { certifications, pillars, stats, values } from "@/data/company";

export const metadata: Metadata = { title: "About", description: "Dyota Infotech: who we are, what we value and how we work.", alternates: { canonical: "/about" } };

export default function AboutPage() {
  return (
    <>
      <PageHero image={"city"} eyebrow="About" title="An IT company that picks up the phone." outline={["picks", "phone."]} lede="We started in 2015 to give businesses one dependable partner for software, infrastructure and skills. Today we serve clients across industries and countries." />
      <Section eyebrow="Who we are" title="What drives us." outline={["drives"]}>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">{pillars.map((p, i) => <Reveal key={p.title} delay={i * 0.07}><div className="border-t border-line pt-4"><h3 className="font-display text-xl font-semibold">{p.title}</h3><p className="mt-2 text-steel-700">{p.text}</p></div></Reveal>)}</div>
        <p className="mt-6 flex items-center gap-2 text-sm text-steel-700"><Unverified /> Founding year and growth figures are from the previous site.</p>
      </Section>
      <section className="px-4 md:px-6"><div className="mx-auto max-w-[1500px]"><ParallaxPhoto k="dc-racks" className="aspect-[21/9] rounded-[28px]" sizes="100vw" strength={10} /></div></section>
      <Section dark eyebrow="Facts & figures" title="The scale of it." outline={["scale"]}>
        <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4">{stats.map((s) => <div key={s.label}><dd className="font-display text-5xl font-bold text-white md:text-7xl"><CountUp to={s.value} suffix={s.suffix} /></dd><dt className="eyebrow mt-2 text-steel-300">{s.label}</dt></div>)}</dl>
      </Section>
      <Section eyebrow="Values" title="How we work." outline={["work."]}>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">{values.map((v, i) => <Reveal key={v.title} delay={i * 0.07}><div className="panel h-full rounded-2xl p-6"><span className="eyebrow">0{i + 1}</span><h3 className="font-display mt-2 text-xl font-semibold">{v.title}</h3><p className="mt-2 text-steel-700">{v.text}</p></div></Reveal>)}</div>
      </Section>
      <Section eyebrow="Credentials" title="Standards & partners." className="!pt-0">
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">{certifications.map((c) => <li key={c.name} className="panel rounded-xl p-5"><p className="font-display text-lg font-semibold">{c.name}</p><p className="text-sm text-steel-700">{c.text}</p></li>)}</ul>
        <p className="mt-4 flex items-center gap-2 text-sm text-steel-700"><Unverified /> Certifications and partner levels listed on the previous site. Add certificate numbers or remove any that are not current.</p>
        <div className="mt-12 flex flex-wrap gap-3"><Link href="/about/team" className="btn">Meet the team</Link><Link href="/about/journey" className="btn btn-ghost">Our journey</Link></div>
      </Section>
      <CtaBand />
    </>
  );
}
