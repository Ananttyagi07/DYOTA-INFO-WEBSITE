import Link from "next/link";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/fx/Reveal";
import { Section } from "@/components/ui/Section";
import { services } from "@/data/services";

export default function Services() {
  return (
    <Section id="services" eyebrow="Services" title="Five ways we make IT work." outline={["work."]} lede="Pick one, or combine them. Every service comes with the people to run it.">
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
        {services.map((s, i) => (
          <li key={s.slug} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
            <Reveal delay={(i % 3) * 0.08} className="h-full">
              <SpotlightCard className="lift panel h-full overflow-hidden rounded-3xl">
                <Link href={`/services/${s.slug}`} className="flex h-full flex-col" data-cursor="VIEW">
                  <Photo k={s.photo} className={`${i < 2 ? "aspect-[16/9]" : "aspect-[4/3]"}`} sizes="(min-width:1024px) 40vw, 100vw" />
                  <div className="flex flex-1 flex-col p-8">
                    <div className="flex items-center justify-between"><span className="eyebrow !text-sm">{s.n}</span><span aria-hidden className="arrow-slide font-display text-2xl text-blue">→</span></div>
                    <h3 className="font-display mt-3 text-2xl font-semibold md:text-3xl">{s.title}</h3>
                    <p className="mt-3 text-lg text-steel-700">{s.line}</p>
                  </div>
                </Link>
              </SpotlightCard>
            </Reveal>
          </li>
        ))}
        <li className="lg:col-span-2">
          <Reveal delay={0.16} className="h-full">
            <SpotlightCard className="lift dark-band h-full rounded-3xl">
              <Link href="/solutions" className="flex h-full min-h-[340px] flex-col justify-between p-8">
                <span className="eyebrow !text-sm">Enterprise</span>
                <div><h3 className="font-display text-3xl font-semibold">12 infrastructure solutions</h3><p className="mt-3 text-lg text-steel-200">NOC, cloud, data centre, backup, smart city and more.</p></div>
                <span className="eyebrow mt-6 !text-sm">See all solutions <span className="arrow-slide">→</span></span>
              </Link>
            </SpotlightCard>
          </Reveal>
        </li>
      </ul>
    </Section>
  );
}
