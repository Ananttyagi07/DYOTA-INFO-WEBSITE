"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/lib/site";
import { useSession } from "@/lib/auth-client";
import { LogoMark, Wordmark } from "@/components/brand/Logo";

/**
 * Full-width bar, no boxes around the logo. Over the dark home hero it is transparent with the light logo;
 * everywhere else it is a white bar with the normal-colour logo.
 */
export default function Header() {
  const path = usePathname();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [onHero, setOnHero] = useState(path === "/");
  const last = useRef(0);
  const { data: session } = useSession();

  useEffect(() => {
    const measure = () => {
      const hero = path === "/" ? document.querySelector('[aria-label="Introduction"]') : null;
      setOnHero(!!hero && hero.getBoundingClientRect().bottom > 90);
    };
    const onScroll = () => { const y = window.scrollY; setHidden(y > 120 && y > last.current); last.current = y; measure(); };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", measure); };
  }, [path]);
  useEffect(() => { document.documentElement.style.overflow = open ? "hidden" : ""; return () => { document.documentElement.style.overflow = ""; }; }, [open]);
  useEffect(() => { const id = requestAnimationFrame(() => setOpen(false)); return () => cancelAnimationFrame(id); }, [path]);

  const dark = onHero || open;
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <header className={`fixed inset-x-0 top-0 z-[60] transition-[transform,background-color,box-shadow] duration-500 ease-out ${hidden && !open ? "-translate-y-full" : ""} ${dark ? "on-dark bg-transparent text-white" : "border-b border-line bg-white/95 text-ink shadow-[0_8px_30px_-24px_rgba(4,16,28,.35)]"}`}>
        <div className="mx-auto flex h-[72px] max-w-[1500px] items-center justify-between gap-6 px-4 md:px-8">
          <Link href="/" aria-label="Dyota Infotech home" className="flex items-center gap-3">
            <span data-logo-target data-dark={dark ? "1" : "0"} className="block"><LogoMark onDark={dark} className="h-10 w-auto" /></span>
            <Wordmark invert={dark} className="h-[15px] w-auto sm:h-[18px]" />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {NAV.map((n) => {
              const active = path === n.href || path.startsWith(n.href + "/");
              return (
                <Link key={n.href} href={n.href} aria-current={active ? "page" : undefined} className="group relative py-2 text-[0.95rem] font-semibold">
                  {n.label}
                  <span aria-hidden className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left rounded-full bg-accent transition-transform duration-300 ease-out ${active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-5">
            <Link href={session ? "/my-learning" : "/login"} className="link-u hidden text-[0.95rem] font-semibold md:inline">{session ? "My learning" : "Sign in"}</Link>
            <span className="hidden sm:block"><Link href="/contact" className={`btn !py-1.5 ${dark ? "btn-light" : ""}`}>Book a call</Link></span>
            <button className="grid h-10 w-10 place-items-center lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
              <span aria-hidden className="relative block h-3 w-6">
                <i className={`absolute left-0 top-0 h-[2px] w-6 bg-current transition-transform ${open ? "translate-y-[5px] rotate-45" : ""}`} />
                <i className={`absolute bottom-0 left-0 h-[2px] w-6 bg-current transition-transform ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>
      </header>
      {open && (
        <div id="mobile-menu" className="dark-band fixed inset-0 z-[55] flex flex-col justify-center gap-3 px-8 pt-20">
          {[...NAV, { label: "Contact", href: "/contact" }, { label: session ? "My learning" : "Sign in", href: session ? "/my-learning" : "/login" }].map((n, i) => (
            <Link key={n.href} href={n.href} className="font-display text-4xl font-bold hover:text-accent" style={{ animation: `rise .5s ${i * 0.05}s both cubic-bezier(.2,.8,.2,1)` }}>{n.label}</Link>
          ))}
          <style>{`@keyframes rise{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}`}</style>
        </div>
      )}
    </>
  );
}
