import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import Photo from "@/components/ui/Photo";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Reveal from "@/components/fx/Reveal";
import { services } from "@/data/services";

export const metadata: Metadata = { title: "Services", description: "Software and web development, IT consulting, IT solutions, staff augmentation and IT skill upgradation.", alternates: { canonical: "/services" } };

export default function ServicesPage() {
  return (
    <>
      <PageHero image={"dc-racks"} eyebrow="Services" title="Five services. One accountable team." outline={["accountable", "team."]} lede="Build it, run it, staff it, teach it. Start with one and add the others as you grow." />
      <section className="px-6 pb-24">
        <ul className="mx-auto grid max-w-[1500px] gap-6">
          {services.map((s, i) => (
            <li key={s.slug}>
              <Reveal delay={i * 0.04}>
                <SpotlightCard className="lift panel overflow-hidden rounded-3xl">
                  <Link href={`/services/${s.slug}`} className="grid items-stretch md:grid-cols-[1fr_1.6fr_1fr]" data-cursor="VIEW">
                    <Photo k={s.photo} className="min-h-[200px] md:min-h-full" sizes="(min-width:768px) 28vw, 100vw" />
                    <div className="p-6 md:p-9"><span className="eyebrow">{s.n}</span><h2 className="font-display mt-2 text-2xl font-semibold md:text-3xl">{s.title}</h2><p className="mt-3 max-w-[56ch] text-steel-700">{s.description}</p></div>
                    <ul className="grid content-center gap-1.5 p-6 text-sm text-steel-700 md:p-9 md:pl-0">{s.features.map((f) => <li key={f} className="flex gap-2"><span aria-hidden className="text-blue">→</span>{f}</li>)}</ul>
                  </Link>
                </SpotlightCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
