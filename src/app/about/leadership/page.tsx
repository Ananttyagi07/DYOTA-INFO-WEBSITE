import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import { Section, Unverified } from "@/components/ui/Section";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Reveal from "@/components/fx/Reveal";
import { principles } from "@/data/company";
import { executives, initials, practiceLeads, type Leader } from "@/data/leadership";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = { title: "Leadership", description: `The people who lead ${BRAND.name} and each of its service areas.`, alternates: { canonical: "/about/leadership" } };

function Portrait({ l, className = "" }: { l: Leader; className?: string }) {
  return l.photo
    ? <div className={`relative overflow-hidden bg-steel-100 ${className}`}><Image src={l.photo} alt={`Portrait of ${l.name}`} fill sizes="(min-width:1024px) 30vw, 100vw" className="object-cover" /></div>
    : <div className={`grid place-items-center bg-gradient-to-br from-steel-100 to-tint ${className}`}><span className="font-display text-6xl font-bold text-steel-300 md:text-7xl" aria-hidden>{initials(l.name)}</span></div>;
}

export default function LeadershipPage() {
  return (
    <>
      <PageHero image="planning" eyebrow="About · Leadership" title="The people who answer for the work." outline={["answer", "work."]} lede="Company leadership sets direction and owns quality. Each service area has a named lead, so you always know who is responsible for what.">
        <p className="flex items-center gap-2 text-sm text-steel-700"><Unverified>Placeholder</Unverified> Names, roles and photos are to be added by the Dyota team.</p>
      </PageHero>

      <Section eyebrow="Company leadership" title="Leading the business." outline={["business."]} className="!pt-6">
        <ul className="grid gap-8 lg:grid-cols-3">
          {executives.map((l, i) => (
            <li key={l.id}><Reveal delay={i * 0.08} className="h-full">
              <SpotlightCard className="lift panel h-full overflow-hidden rounded-3xl">
                <Portrait l={l} className="aspect-[4/3]" />
                <div className="p-6 md:p-8">
                  <h2 className="font-display text-2xl font-semibold md:text-3xl">{l.name}</h2>
                  <p className="eyebrow mt-2">{l.role}</p>
                  <p className="mt-4 text-steel-700">{l.bio}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">{l.focus.map((f) => <li key={f} className="rounded-full border border-line bg-white px-3 py-1 text-sm text-steel-700">{f}</li>)}</ul>
                  {l.linkedin && <a href={l.linkedin} rel="noopener noreferrer" target="_blank" className="eyebrow mt-5 inline-block underline underline-offset-4">LinkedIn</a>}
                  {l.placeholder && <p className="mt-5"><Unverified>Placeholder: add real details</Unverified></p>}
                </div>
              </SpotlightCard></Reveal></li>
          ))}
        </ul>
      </Section>

      <Section soft eyebrow="Service area leads" title="One lead for every area." outline={["every", "area."]} lede="Six leads, one for each part of the portfolio. Your project or support contract is led from the area it belongs to.">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {practiceLeads.map((l, i) => (
            <li key={l.id}><Reveal delay={(i % 3) * 0.07} className="h-full">
              <div className="panel flex h-full gap-5 rounded-2xl p-5">
                <Portrait l={l} className="h-24 w-24 shrink-0 rounded-2xl [&_span]:!text-3xl" />
                <div className="min-w-0">
                  <p className="eyebrow">{l.areaTitle}</p>
                  <h3 className="font-display mt-1 text-lg font-semibold">{l.name}</h3>
                  <p className="text-sm text-steel-700">{l.role}</p>
                  <p className="mt-3 text-sm text-steel-700">{l.owns}</p>
                  <Link href={`/services#${l.area}`} className="eyebrow mt-3 inline-block">See services →</Link>
                </div>
              </div></Reveal></li>
          ))}
        </ul>
        <p className="mt-6"><Unverified>Placeholder: add real names and roles</Unverified></p>
      </Section>

      <Section dark eyebrow="How we lead delivery" title="Four principles we hold ourselves to." outline={["principles"]} lede="From the way we run operations. They apply to every engagement, whoever is leading it.">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">{principles.map((p, i) => <li key={p.title}><Reveal delay={i * 0.07}><div className="border-t border-steel-500 pt-5"><span className="eyebrow text-accent">0{i + 1}</span><h3 className="font-display mt-2 text-2xl font-semibold">{p.title}</h3><p className="mt-2 text-steel-300">{p.text}</p></div></Reveal></li>)}</ul>
        <p className="mt-12 max-w-3xl text-steel-300">Service governance means defined coverage, an escalation matrix, access controls and regular reporting. If something is not going well, you should be able to reach the person who leads that area.</p>
        <Link href="/about/how-we-work" className="btn btn-light mt-8">How we work</Link>
      </Section>
      <CtaBand title="Talk to a lead." text="Tell us what you need and we will put you in touch with the right person." />
    </>
  );
}
