import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import { Section } from "@/components/ui/Section";
import Reveal from "@/components/fx/Reveal";
import { getSolution, solutions } from "@/data/solutions";
import { SITE_URL } from "@/lib/site";
import { BRAND } from "@/lib/brand";

export const dynamicParams = false;
export const generateStaticParams = () => solutions.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const s = getSolution((await params).slug);
  return s ? { title: `${s.title} solution`, description: s.description.slice(0, 160), alternates: { canonical: `/solutions/${s.slug}` } } : {};
}

export default async function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  const s = getSolution((await params).slug);
  if (!s) notFound();
  const related = solutions.filter((x) => x.group === s.group && x.slug !== s.slug).slice(0, 3);
  const ld = { "@context": "https://schema.org", "@type": "Service", name: `${s.title} solution`, description: s.description, provider: { "@type": "Organization", name: BRAND.name, url: SITE_URL } };
  return (
    <>
      <PageHero image={s.photo} eyebrow={`Solution · ${s.group}`} title={s.title} outline={[s.title.split(" ").pop()!]} lede={s.line}><div className="flex flex-wrap gap-3"><Link href="/contact" className="btn">Discuss this solution</Link><Link href="/services#solutions" className="btn btn-ghost">All services &amp; solutions</Link></div></PageHero>
      <Section eyebrow="Overview" title="How we approach it.">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <Reveal><p className="max-w-[62ch] text-lg text-steel-700">{s.description}</p></Reveal>
          <Reveal delay={0.1}><ul className="grid gap-3">{s.features.map((f) => <li key={f} className="panel flex gap-3 rounded-xl p-4"><span aria-hidden className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-blue text-white text-sm">✓</span>{f}</li>)}</ul></Reveal>
        </div>
      </Section>
      {related.length > 0 && (
        <Section eyebrow={`More in ${s.group}`} className="!pt-0">
          <ul className="grid gap-4 md:grid-cols-3">{related.map((r) => <li key={r.slug}><Link href={`/solutions/${r.slug}`} className="lift panel block h-full rounded-xl p-5"><p className="font-display text-xl font-semibold">{r.title}</p><p className="mt-1 text-sm text-steel-700">{r.line}</p></Link></li>)}</ul>
        </Section>
      )}
      <CtaBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
