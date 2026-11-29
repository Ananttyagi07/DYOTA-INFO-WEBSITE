import MaskHeading from "@/components/fx/MaskHeading";
import Reveal from "@/components/fx/Reveal";
import ParallaxPhoto from "@/components/fx/ParallaxPhoto";
import type { PhotoKey } from "@/data/photos";

/** Inner-page hero: eyebrow, big headline (some words outlined), short lede, optional photo on the right. */
export default function PageHero({ eyebrow, title, outline = [], lede, image, children }: { eyebrow: string; title: string; outline?: string[]; lede?: string; image?: PhotoKey; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden px-4 pb-14 pt-32 md:px-6 md:pt-40">
      <div className="gridlines" />
      <div className={`relative mx-auto grid max-w-[1500px] items-center gap-10 ${image ? "lg:grid-cols-[1.15fr_.85fr]" : ""}`}>
        <div>
          <p className="eyebrow mb-4">{eyebrow}</p>
          <MaskHeading as="h1" text={title} outlineWords={outline} className="font-display max-w-4xl text-4xl font-bold leading-[1.05] md:text-6xl" />
          {lede && <Reveal delay={0.2}><p className="mt-6 max-w-[58ch] text-lg text-steel-700">{lede}</p></Reveal>}
          {children && <div className="mt-8">{children}</div>}
        </div>
        {image && <ParallaxPhoto k={image} priority sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[16/8] rounded-[28px] lg:aspect-[4/3] shadow-[0_40px_70px_-40px_rgba(4,16,28,.5)]" strength={6} />}
      </div>
    </section>
  );
}
