import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import { Section, Unverified } from "@/components/ui/Section";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Reveal from "@/components/fx/Reveal";
import { cultureValues, team } from "@/data/company";

export const metadata: Metadata = { title: "Team", description: "The leaders and the culture behind Dyota Infotech.", alternates: { canonical: "/about/team" } };

export default function TeamPage() {
  return (
    <>
      <PageHero image={"learner"} eyebrow="About · Team" title="The people behind the work." outline={["people"]} lede="Engineers, architects and trainers who care how things run on day two." />
      <Section className="!pt-4">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <li key={m.name}><Reveal delay={i * 0.07}>
              <SpotlightCard className="lift panel h-full rounded-2xl">
                <div className="grid aspect-[4/3] place-items-center rounded-t-2xl border-b border-line bg-steel-100"><span className="font-display text-5xl font-bold text-steel-300" aria-hidden>{m.name.split(" ").map((p) => p[0]).slice(0, 2).join("")}</span></div>
                <div className="p-5"><h2 className="font-display text-xl font-semibold">{m.name}</h2><p className="eyebrow mt-1">{m.role}</p><p className="mt-3 text-sm text-steel-700">{m.bio}</p></div>
              </SpotlightCard></Reveal></li>
          ))}
        </ul>
        <p className="mt-4 flex items-center gap-2 text-sm text-steel-700"><Unverified /> Names and bios carried over from the previous site; photos to be added.</p>
      </Section>
      <Section dark eyebrow="Culture" title="Why people stay." outline={["stay."]}>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{cultureValues.map((c, i) => <li key={c.title}><Reveal delay={(i % 3) * 0.07}><div className="border-t border-steel-500 pt-4"><h3 className="font-display text-xl font-semibold">{c.title}</h3><p className="mt-2 text-steel-300">{c.text}</p></div></Reveal></li>)}</ul>
      </Section>
      <CtaBand title="Join us." text="See open roles on the careers page." href="/careers" label="Careers" />
    </>
  );
}
