import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import { Section, Unverified } from "@/components/ui/Section";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Reveal from "@/components/fx/Reveal";
import Photo from "@/components/ui/Photo";
import { caseStudies } from "@/data/work";

export const metadata: Metadata = { title: "Work", description: "Selected case studies: e-commerce, healthcare, finance, supply chain, education and smart city.", alternates: { canonical: "/work" } };

export default function WorkPage() {
  return (
    <>
      <PageHero image={"analytics"} eyebrow="Work" title="Projects, with the numbers." outline={["numbers."]} lede="Each case study starts with the problem and ends with a result you can measure.">
        <p className="flex items-center gap-2 text-sm text-steel-700"><Unverified /> Sample case studies carried over from the previous site; clients are anonymised.</p>
      </PageHero>
      <Section className="!pt-4">
        <ul className="grid gap-6 md:grid-cols-2">
          {caseStudies.map((c, i) => (
            <li key={c.slug}><Reveal delay={(i % 2) * 0.08}>
              <SpotlightCard className="lift panel h-full overflow-hidden rounded-3xl">
                <Link href={`/work/${c.slug}`} data-cursor="VIEW" className="flex h-full flex-col">
                  <Photo k={c.photo} className="aspect-[16/8]" sizes="(min-width:768px) 50vw, 100vw" />
                  <div className="flex flex-1 flex-col p-7"><p className="eyebrow">{c.industry} · {c.client}</p>
                  <h2 className="font-display mt-3 text-2xl font-semibold md:text-3xl">{c.title}</h2>
                  <p className="mt-3 text-steel-700">{c.summary}</p>
                  <div className="mt-6 grid grid-cols-3 gap-3 border-t border-line pt-4">{c.results.map((r) => <div key={r.label}><p className="font-display text-2xl font-bold text-blue">{r.value}</p><p className="text-xs text-steel-700">{r.label}</p></div>)}</div></div>
                </Link>
              </SpotlightCard></Reveal></li>
          ))}
        </ul>
      </Section>
      <CtaBand title="Your project next?" />
    </>
  );
}
