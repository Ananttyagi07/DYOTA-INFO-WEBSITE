import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto grid min-h-[80vh] max-w-xl place-content-center gap-6 px-6 pt-24 text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="font-display text-6xl font-bold md:text-8xl">Page <span className="outline-text">not found.</span></h1>
      <p className="text-steel-700">We couldn&apos;t find that page. It may have moved, or never existed.</p>
      <div className="flex justify-center gap-3"><Link href="/" className="btn">Home</Link><Link href="/contact" className="btn btn-ghost">Contact us</Link></div>
    </div>
  );
}
