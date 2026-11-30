import Link from "next/link";

const tabs = [["Overview", "/about"], ["Leadership", "/about/leadership"], ["How we work", "/about/how-we-work"]];
export default function AboutLayout({ children }: LayoutProps<"/about">) {
  return (
    <>
      <nav aria-label="About" className="fixed inset-x-0 top-[84px] z-[40] hidden justify-center md:flex">
        <ul className="panel flex gap-1 rounded-full p-1">{tabs.map(([l, h]) => <li key={h}><Link href={h} className="eyebrow block rounded-full px-4 py-2 hover:bg-tint">{l}</Link></li>)}</ul>
      </nav>
      {children}
    </>
  );
}
