import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { Wordmark, LogoMark } from "@/components/brand/Logo";
import ReplayIntro from "@/components/fx/ReplayIntro";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";

const cols = [
  { h: "Company", l: [["About", "/about"], ["Leadership", "/about/leadership"], ["How we work", "/about/how-we-work"], ["Careers", "/careers"], ["Contact", "/contact"]] },
  { h: "What we do", l: [["Services & solutions", "/services"], ["Platforms", "/technologies"], ["Partner with us", "/partner"]] },
  { h: "Learn", l: [["Courses", "/courses"], ["Blog", "/blog"], ["Training registration", "/register"], ["Support desk", "/support"], ["My learning", "/my-learning"]] },
];

export default function Footer() {
  return (
    <footer className="dark-band">
      <div className="mx-auto max-w-[1500px] px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <div className="flex items-center gap-3"><LogoMark onDark className="h-12 w-auto" /><Wordmark invert className="h-5 w-auto" /></div>
            <p className="mt-5 max-w-xs text-steel-300">{BRAND.promise}</p>
            <p className="eyebrow mt-6 text-accent">{BRAND.tagline}</p>
            <ul className="mt-6 grid gap-1 text-sm text-steel-300">
              <li><a href={`mailto:${BRAND.email}`} className="hover:text-accent">{BRAND.email}</a></li>
              <li>{BRAND.phone}</li>
              <li>{BRAND.address}</li>
            </ul>
          </div>
          {cols.map((c) => (
            <nav key={c.h} aria-label={c.h}>
              <p className="eyebrow mb-4 text-steel-500">{c.h}</p>
              <ul className="grid gap-2">{c.l.map(([t, h]) => <li key={h}><Link href={h} className="hover:text-accent">{t}</Link></li>)}</ul>
            </nav>
          ))}
        </div>
        <div className="mt-12 border-t border-steel-700 pt-6">
          <p className="eyebrow mb-3 text-steel-500">Services</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-steel-300">{services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} className="hover:text-accent">{s.title}</Link></li>)}</ul>
          <p className="eyebrow mb-3 mt-6 text-steel-500">Solutions</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-steel-300">{solutions.map((s) => <li key={s.slug}><Link href={`/solutions/${s.slug}`} className="hover:text-accent">{s.title}</Link></li>)}</ul>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-steel-700 pt-6 text-sm text-steel-300">
          <p>© {new Date().getFullYear()} {BRAND.legalName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6"><Link href="/privacy" className="hover:text-accent">Privacy</Link><Link href="/terms" className="hover:text-accent">Terms</Link><Link href="/cookies" className="hover:text-accent">Cookies</Link><ReplayIntro /></div>
        </div>
      </div>
    </footer>
  );
}
