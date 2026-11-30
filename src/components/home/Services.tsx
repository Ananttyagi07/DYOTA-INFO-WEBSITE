import Link from "next/link";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/fx/Reveal";
import { Section } from "@/components/ui/Section";
import ServiceTree from "@/components/ui/ServiceTree";
import { groups, servicesIn } from "@/data/services";

export default function Services() {
  return (
    <Section id="services" eyebrow="Services & solutions" title="Six areas, one accountable partner." outline={["accountable", "partner."]} lede="Six service areas plus twelve enterprise solutions. Start with one and add the others as you need them.">
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((g, i) => {
          const list = servicesIn(g.key);
          return (
            <li key={g.key}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <SpotlightCard className="lift panel h-full overflow-hidden rounded-3xl">
                  <Link href={`/services#${g.key}`} className="flex h-full flex-col" data-cursor="VIEW">
                    <Photo k={g.photo} className="aspect-[16/9]" sizes="(min-width:1024px) 33vw, 100vw" />
                    <div className="flex flex-1 flex-col p-8">
                      <div className="flex items-center justify-between"><span className="eyebrow !text-sm">{g.n}</span><span aria-hidden className="arrow-slide font-display text-2xl text-blue">→</span></div>
                      <h3 className="font-display mt-3 text-2xl font-semibold md:text-3xl">{g.title}</h3>
                      <p className="mt-3 text-lg text-steel-700">{g.line}</p>
                      <p className="eyebrow mt-auto pt-5">{list.length} {list.length === 1 ? "service" : "services"}</p>
                    </div>
                  </Link>
                </SpotlightCard>
              </Reveal>
            </li>
          );
        })}
      </ul>
      <div className="mt-10 flex flex-wrap items-start gap-4">
        <ServiceTree className="w-full" />
        <Link href="/services" className="btn btn-ghost">Services page</Link>
        <Link href="/services#solutions" className="btn btn-ghost">Solutions</Link>
      </div>
    </Section>
  );
}
