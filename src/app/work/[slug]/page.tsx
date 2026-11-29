import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import { Section, Unverified } from "@/components/ui/Section";
import Reveal from "@/components/fx/Reveal";
import { caseStudies, getCase } from "@/data/work";

export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map((c) => ({ slug: c.slug }));
export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const c = getCase((await params).slug);
  return c ? { title: c.title, description: c.summary, alternates: { canonical: `/work/${c.slug}` } } : {};
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const c = getCase((await params).slug);
  if (!c) notFound();
  const i = caseStudies.findIndex((x) => x.slug === c.slug); const next = caseStudies[(i + 1) % caseStudies.length];
  return (
    <>
      <PageHero image={c.photo} eyebrow={`${c.industry} · ${c.client}`} title={c.title} outline={[c.title.split(" ").pop()!]} lede={c.summary} />
      <Section className="!pt-4">
        <dl className="grid gap-6 border-y border-line py-8 sm:grid-cols-3">{c.results.map((r) => <div key={r.label}><dd className="font-display text-5xl font-bold md:text-6xl">{r.value}</dd><dt className="eyebrow mt-2 text-steel-700">{r.label}</dt></div>)}</dl>
        <p className="mt-4 flex items-center gap-2 text-sm text-steel-700"><Unverified /> Results carried over from the previous site; confirm before launch.</p>
        <div className="mt-14 grid gap-10 md:grid-cols-2">
          <Reveal><p className="eyebrow mb-2">The problem</p><p className="text-lg text-steel-700">{c.problem}</p></Reveal>
          <Reveal delay={0.1}><p className="eyebrow mb-2">What we built</p><p className="text-lg text-steel-700">{c.built}</p></Reveal>
        </div>
        <ul className="mt-10 flex flex-wrap gap-2">{c.tech.map((t) => <li key={t} className="eyebrow rounded-full border border-line px-3 py-1.5 !normal-case !tracking-normal">{t}</li>)}</ul>
        <Link href={`/work/${next.slug}`} className="lift panel mt-16 block max-w-xl rounded-2xl p-6"><span className="eyebrow">Next case study →</span><p className="font-display mt-1 text-2xl font-semibold">{next.title}</p></Link>
      </Section>
      <CtaBand />
    </>
  );
}
