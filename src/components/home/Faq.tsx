import Accordion from "@/components/ui/Accordion";
import { Section } from "@/components/ui/Section";
import { faqs } from "@/data/company";

export default function Faq() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <Section id="faq" eyebrow="FAQ" title="Questions, answered." outline={["answered."]}>
      <div className="max-w-4xl"><Accordion items={faqs} /></div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </Section>
  );
}
