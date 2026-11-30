import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import { Section } from "@/components/ui/Section";
import Reveal from "@/components/fx/Reveal";
import { getGroup, getService, services } from "@/data/services";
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
  const g = getGroup(s.group);
  const ld = { "@context": "https://schema.org", "@type": "Service", name: s.title, description: s.description, provider: { "@type": "Organization", name: BRAND.name, url: SITE_URL }, url: `${SITE_URL}/services/${s.slug}` };
  const related = (services.filter((x) => x.group === s.group && x.slug !== s.slug).concat(services.filter((x) => x.group !== s.group))).slice(0, 4);
  const cols = s.items.list.length === 4 ? "md:grid-cols-2" : "md:grid-cols-3";
  return (
    <>
      <PageHero image={s.photo} eyebrow={g ? `${g.title}` : "Consulting"} title={s.title} outline={[s.title.split(" ").filter((w) => w.length > 3).pop()!]} lede={s.description}>
        <div className="flex flex-wrap gap-3"><Link href="/contact" className="btn">Talk to us</Link><Link href="/services" className="btn btn-ghost">All services</Link></div>
      </PageHero>

      <Section eyebrow="Overview" title={s.items.heading + "."} className="!pt-6">
        <ul className="mb-10 flex flex-wrap gap-2">{s.features.map((f) => <li key={f} className="eyebrow rounded-full border border-line bg-white px-3 py-1.5 !normal-case !tracking-normal">{f}</li>)}</ul>
        <ul className={`grid gap-6 ${cols}`}>
          {s.items.list.map((it, i) => (
            <li key={it.title}><Reveal delay={(i % 3) * 0.07} className="h-full"><div className="panel h-full rounded-2xl p-6 md:p-7"><span className="eyebrow">{String(i + 1).padStart(2, "0")}</span><h3 className="font-display mt-2 text-xl font-semibold md:text-2xl">{it.title}</h3><p className="mt-3 text-steel-700">{it.text}</p></div></Reveal></li>
          ))}
        </ul>
        {s.note && <p className="mt-8 max-w-3xl border-l-2 border-blue pl-4 text-steel-700">{s.note}</p>}
      </Section>

      {s.flow && (
        <Section dark eyebrow={s.flow.label} title="How it runs." outline={["runs."]}>
          <ol className="flex flex-wrap items-stretch gap-3">
            {s.flow.steps.map((st, i) => (
              <li key={st} className="flex items-center gap-3"><Reveal delay={i * 0.07}><div className="rounded-2xl border border-white/20 bg-white/5 px-6 py-4"><span className="eyebrow text-accent">{String(i + 1).padStart(2, "0")}</span><p className="font-display mt-1 text-xl font-semibold md:text-2xl">{st}</p></div></Reveal>{i < s.flow!.steps.length - 1 && <span aria-hidden className="font-display text-2xl text-accent">›</span>}</li>
            ))}
          </ol>
        </Section>
      )}

      {s.tags && (
        <Section eyebrow={s.tags.label} title="In scope." className="!pb-10">
          <ul className="flex flex-wrap gap-3">{s.tags.values.map((t) => <li key={t} className="font-display rounded-full border border-line bg-steel-50 px-5 py-2 text-lg">{t}</li>)}</ul>
          {s.link && <Link href={s.link.href} className="btn btn-ghost mt-10">{s.link.label}</Link>}
        </Section>
      )}
      {!s.tags && s.link && <Section className="!py-8"><Link href={s.link.href} className="btn btn-ghost">{s.link.label}</Link></Section>}

      <Section eyebrow="More services" title="Also from Dyota." className="!pt-4">
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">{related.map((o) => <li key={o.slug}><Link href={`/services/${o.slug}`} className="lift panel block h-full rounded-xl p-5"><span className="eyebrow">{getGroup(o.group)?.title ?? "Consulting"}</span><p className="font-display mt-1 text-lg font-semibold">{o.title}</p></Link></li>)}</ul>
      </Section>
      <CtaBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
