import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import { Section, Unverified } from "@/components/ui/Section";
import Reveal from "@/components/fx/Reveal";
import { getService, services } from "@/data/services";
import { SITE_URL } from "@/lib/site";
import { BRAND } from "@/lib/brand";

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? { title: s.title, description: s.description, alternates: { canonical: `/services/${s.slug}` } } : {};
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const ld = { "@context": "https://schema.org", "@type": "Service", name: s.title, description: s.description, provider: { "@type": "Organization", name: BRAND.name, url: SITE_URL }, url: `${SITE_URL}/services/${s.slug}` };
  const others = services.filter((x) => x.slug !== s.slug);
  return (
    <>
      <PageHero image={s.photo} eyebrow={`Service ${s.n}`} title={s.title} outline={[s.title.split(" ").pop()!]} lede={s.description}>
        <Link href="/contact" className="btn">Talk to us</Link>
      </PageHero>
      <Section eyebrow="Overview" title="What you get.">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal><p className="max-w-[60ch] text-lg text-steel-700">{s.overview}</p>
            <ul className="mt-8 flex flex-wrap gap-2">{s.features.map((f) => <li key={f} className="eyebrow rounded-full border border-line px-3 py-1.5 !normal-case !tracking-normal">{f}</li>)}</ul></Reveal>
          <Reveal delay={0.1}><ul className="grid gap-3">{s.benefits.map((b) => <li key={b} className="panel flex gap-3 rounded-xl p-4"><span aria-hidden className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-blue text-white text-sm">✓</span>{b}</li>)}</ul></Reveal>
        </div>
      </Section>
      <Section dark eyebrow="Process" title="How it runs." outline={["runs."]}>
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {s.process.map((p, i) => (
            <li key={p.step}><Reveal delay={(i % 3) * 0.08}><div className="border-t border-steel-500 pt-4"><span className="eyebrow text-accent">0{i + 1}</span><h3 className="font-display mt-2 text-2xl font-semibold">{p.step}</h3><p className="mt-1 text-steel-300">{p.text}</p></div></Reveal></li>
          ))}
        </ol>
      </Section>
      <Section eyebrow="Tools" title="What we use.">
        <ul className="flex flex-wrap gap-3">{s.tech.map((t) => <li key={t} className="font-display rounded-full border border-line bg-steel-50 px-5 py-2 text-lg">{t}</li>)}</ul>
        <div className="panel mt-12 max-w-3xl rounded-2xl p-6"><p className="eyebrow mb-2">Example result</p><p className="font-display text-xl">{s.result.text}</p><p className="mt-3"><Unverified /></p></div>
      </Section>
      <Section eyebrow="More services" title="Also from Dyota." className="!pt-0">
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">{others.map((o) => <li key={o.slug}><Link href={`/services/${o.slug}`} className="lift panel block h-full rounded-xl p-5"><span className="eyebrow">{o.n}</span><p className="font-display mt-1 text-lg font-semibold">{o.title}</p></Link></li>)}</ul>
      </Section>
      <CtaBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
