import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import { Section } from "@/components/ui/Section";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Reveal from "@/components/fx/Reveal";
import Photo from "@/components/ui/Photo";
import { solutions } from "@/data/solutions";

export const metadata: Metadata = { title: "Solutions", description: "Enterprise IT solutions: NOC, cloud, data centre, backup and recovery, network security, smart city, automation and AI.", alternates: { canonical: "/solutions" } };
const groups = ["Infrastructure", "Operations", "Resilience", "Intelligence"] as const;

export default function SolutionsPage() {
  return (
    <>
      <PageHero image={"network-cables"} eyebrow="Solutions" title="Infrastructure that keeps the business running." outline={["keeps", "running."]} lede="Twelve enterprise solutions across data centre, cloud, operations, resilience and intelligence." />
      {groups.map((g) => (
        <Section key={g} eyebrow={g} className="!py-10 md:!py-14">
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {solutions.filter((s) => s.group === g).map((s, i) => (
              <li key={s.slug}><Reveal delay={i * 0.06}>
                <SpotlightCard className="lift panel h-full overflow-hidden rounded-3xl">
                  <Link href={`/solutions/${s.slug}`} className="flex h-full flex-col" data-cursor="VIEW">
                    <Photo k={s.photo} className="aspect-[16/9]" sizes="(min-width:1024px) 33vw, 100vw" />
                    <div className="flex flex-1 flex-col p-6"><h2 className="font-display text-2xl font-semibold">{s.title}</h2><p className="mt-2 text-steel-700">{s.line}</p>
                    <ul className="mt-4 grid gap-1 text-sm text-steel-700">{s.features.slice(0, 3).map((f) => <li key={f} className="flex gap-2"><span aria-hidden className="text-blue">→</span>{f}</li>)}</ul>
                    <span className="eyebrow mt-auto pt-5">Read more <span className="arrow-slide">→</span></span></div>
                  </Link>
                </SpotlightCard></Reveal></li>
            ))}
          </ul>
        </Section>
      ))}
      <CtaBand title="Need one of these?" text="Tell us about your environment and we'll suggest where to start." />
    </>
  );
}
