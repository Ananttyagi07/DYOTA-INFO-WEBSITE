import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import { Section } from "@/components/ui/Section";
import Reveal from "@/components/fx/Reveal";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { techCategories } from "@/data/company";

export const metadata: Metadata = { title: "Platforms", description: "The cloud, virtualisation, operating-system, SAP and automation platforms Dyota Infotech supports.", alternates: { canonical: "/technologies" } };

export default function TechPage() {
  return (
    <>
      <PageHero image={"circuit"} eyebrow="Platforms" title="Environments we support." outline={["Environments", "support."]} lede="The platforms named in our company profile. Support for each is confirmed against agreed skills and scope; this list is not a statement of partner status." />
      <Section className="!pt-4">
        <ul className="grid gap-6 md:grid-cols-2">
          {techCategories.map((c, i) => (
            <li key={c.name}><Reveal delay={(i % 2) * 0.08}>
              <SpotlightCard className="lift panel h-full rounded-2xl p-6">
                <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="font-display mt-1 text-2xl font-semibold">{c.name}</h2><p className="mt-1 text-steel-700">{c.text}</p>
                <ul className="mt-4 flex flex-wrap gap-2">{c.items.map((t) => <li key={t} className="rounded-full border border-line bg-steel-50 px-3 py-1 text-sm">{t}</li>)}</ul>
              </SpotlightCard></Reveal></li>
          ))}
        </ul>
      </Section>
      <CtaBand />
    </>
  );
}
