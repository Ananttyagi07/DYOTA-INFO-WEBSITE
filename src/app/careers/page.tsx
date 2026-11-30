import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import { Section } from "@/components/ui/Section";
import Reveal from "@/components/fx/Reveal";
import { cultureValues, jobs } from "@/data/company";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = { title: "Careers", description: "Work on infrastructure, operations, SAP and training at Dyota Infotech.", alternates: { canonical: "/careers" } };

export default function CareersPage() {
  return (
    <>
      <PageHero image={"learner"} eyebrow="Careers" title="Build a career, not just tickets." outline={["career,"]} lede="We hire people who like solving problems and teaching others how." />
      <Section eyebrow="Open roles" title="Where you could fit." outline={["fit."]} className="!pt-8">
        <p className="mb-6 text-sm text-steel-700">[PLACEHOLDER] Example roles. Replace with real openings.</p>
        <ul className="grid gap-4">
          {jobs.map((j, i) => (
            <li key={j.slug}><Reveal delay={i * 0.06}>
              <div className="panel flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6">
                <div><h2 className="font-display text-xl font-semibold md:text-2xl">{j.title}</h2><p className="mt-1 text-steel-700">{j.text}</p><p className="eyebrow mt-2">{j.type} · {j.place}</p></div>
                <a className="btn" href={`mailto:${BRAND.email}?subject=${encodeURIComponent("Application: " + j.title)}`}>Apply by email</a>
              </div></Reveal></li>
          ))}
        </ul>
      </Section>
      <Section dark eyebrow="Why Dyota" title="What we offer." outline={["offer."]}>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{cultureValues.map((c) => <li key={c.title} className="border-t border-steel-500 pt-4"><h3 className="font-display text-xl font-semibold">{c.title}</h3><p className="mt-2 text-steel-300">{c.text}</p></li>)}</ul>
        <p className="mt-10 text-steel-300">Don&apos;t see your role? <Link className="text-accent underline" href="/contact">Tell us what you do best.</Link></p>
      </Section>
      <CtaBand title="Teach with us." text="We're always looking for engineers who can teach. Create a course for our platform." href="/contact" label="Get in touch" />
    </>
  );
}
