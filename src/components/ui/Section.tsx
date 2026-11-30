import Reveal from "@/components/fx/Reveal";
import MaskHeading from "@/components/fx/MaskHeading";

export function Section({ id, eyebrow, title, outline, lede, children, dark = false, soft = false, className = "" }: {
  id?: string; eyebrow?: string; title?: string; outline?: string[]; lede?: string; children?: React.ReactNode; dark?: boolean; soft?: boolean; className?: string;
}) {
  return (
    <section id={id} className={`relative px-4 py-20 md:px-6 md:py-28 ${dark ? "dark-band" : soft ? "bg-soft-band" : ""} ${className}`}>
      <div className="mx-auto max-w-[1500px]">
        {(eyebrow || title) && (
          <div className="mb-12 max-w-4xl">
            {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
            {title && <MaskHeading text={title} outlineWords={outline} className="font-display text-3xl font-bold leading-[1.08] md:text-5xl" />}
            {lede && <Reveal delay={0.15}><p className={`mt-5 max-w-[58ch] text-lg md:text-xl ${dark ? "text-steel-200" : "text-steel-700"}`}>{lede}</p></Reveal>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return <span className="eyebrow rounded-full border border-line bg-white px-3 py-1">{children}</span>;
}

/** Visible flag for numbers/quotes the owner still has to confirm. */
export function Unverified({ children = "Placeholder: confirm" }: { children?: React.ReactNode }) {
  return <span className="eyebrow rounded-full bg-tint px-2.5 py-0.5 text-[0.62rem]">{children}</span>;
}
