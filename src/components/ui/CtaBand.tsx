import Link from "next/link";
import Reveal from "@/components/fx/Reveal";
import ParallaxPhoto from "@/components/fx/ParallaxPhoto";
import type { PhotoKey } from "@/data/photos";

export default function CtaBand({ title = "Let's build it.", text = "Tell us what you need. We reply within one working day.", href = "/contact", label = "Book a call", image = "earth-night" }: { title?: string; text?: string; href?: string; label?: string; image?: PhotoKey }) {
  return (
    <section className="dark-band relative isolate overflow-hidden px-4 py-28 md:px-6 md:py-40">
      <ParallaxPhoto k={image} reveal={false} strength={10} className="!absolute inset-0 -z-10 opacity-40" />
      <div className="absolute inset-0 -z-10" style={{ background: "linear-gradient(180deg, rgba(4,16,28,.85), rgba(4,16,28,.55) 50%, rgba(4,16,28,.9))" }} />
      <div className="mx-auto max-w-[1500px] text-center">
        <Reveal variant="curtain">
          <h2 className="font-display text-5xl font-bold md:text-8xl" style={{ WebkitTextStroke: "1.5px #fff", color: "transparent" }}>{title}</h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-md text-steel-200">{text}</p>
          <Link href={href} className="btn btn-light mt-8">{label}</Link>
        </Reveal>
      </div>
    </section>
  );
}
