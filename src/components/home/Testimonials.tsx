import Reveal from "@/components/fx/Reveal";
import { Section, Unverified } from "@/components/ui/Section";
import { testimonials } from "@/data/company";

export default function Testimonials() {
  return (
    <Section eyebrow="Clients say" title="In their words." outline={["words."]}>
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <figure className="panel flex h-full flex-col justify-between rounded-2xl p-7">
              <blockquote className="font-display text-lg font-light leading-snug md:text-xl">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-6 text-sm"><p className="font-semibold">{t.name}</p><p className="text-steel-700">{t.role}</p><p className="mt-3"><Unverified>Placeholder quote</Unverified></p></figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
