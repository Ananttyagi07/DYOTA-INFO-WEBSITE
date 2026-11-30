import Link from "next/link";
import Reveal from "@/components/fx/Reveal";
import { Section } from "@/components/ui/Section";
import { ENGAGEMENT_NOTE, engagements } from "@/data/company";

export default function Engagements() {
  return (
    <Section dark id="engage" eyebrow="How we engage" title="Project, support or people." outline={["support", "people."]} lede="A small, responsive delivery model: clearly scoped engagements, flexible resource support and direct communication.">
      <ul className="grid gap-6 md:grid-cols-3">
        {engagements.map((e, i) => (
          <li key={e.code}>
            <Reveal delay={i * 0.1} className="h-full">
              <div className="h-full rounded-3xl border border-white/20 bg-white/5 p-8">
                <span className="font-display grid h-12 w-12 place-items-center rounded-full bg-accent text-2xl font-bold text-ink">{e.code}</span>
                <h3 className="font-display mt-6 text-2xl font-semibold md:text-3xl">{e.title}</h3>
                <p className="mt-3 text-lg text-steel-200">{e.text}</p>
                <p className="eyebrow mt-6 text-accent">Good for</p>
                <p className="mt-1 text-steel-300">{e.fit}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
      <p className="mt-8 max-w-3xl text-steel-300">{ENGAGEMENT_NOTE}</p>
      <Link href="/about/how-we-work" className="btn btn-light mt-8">How we work</Link>
    </Section>
  );
}
