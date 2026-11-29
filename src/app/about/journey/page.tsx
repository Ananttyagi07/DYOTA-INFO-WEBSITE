import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import { Section, Unverified } from "@/components/ui/Section";
import Reveal from "@/components/fx/Reveal";
import { journey } from "@/data/company";

export const metadata: Metadata = { title: "Journey", description: "Dyota Infotech's timeline from first clients to a global training and delivery team.", alternates: { canonical: "/about/journey" } };

export default function JourneyPage() {
  return (
    <>
      <PageHero image={"earth-night"} eyebrow="About · Journey" title="Six years, one direction." outline={["direction."]} lede="Milestones from the first ten clients to a global team." />
      <Section className="!pt-4">
        <ol className="relative mx-auto max-w-4xl border-l border-line pl-8 md:pl-12">
          {journey.map((j) => (
            <li key={j.year} className="relative pb-14 last:pb-0">
              <span aria-hidden className="absolute -left-[45px] top-2 h-4 w-4 rounded-full border border-line bg-accent md:-left-[61px]" />
              <Reveal><h2 className="font-display text-5xl font-bold md:text-7xl">{j.year}</h2>
                <ul className="mt-4 grid gap-2 text-lg text-steel-700">{j.items.map((it) => <li key={it} className="flex gap-3"><span aria-hidden>→</span>{it}</li>)}</ul></Reveal>
            </li>
          ))}
        </ol>
        <p className="mt-10 flex items-center gap-2 text-sm text-steel-700"><Unverified /> Timeline carried over from the previous site; confirm each milestone.</p>
      </Section>
      <CtaBand />
    </>
  );
}
