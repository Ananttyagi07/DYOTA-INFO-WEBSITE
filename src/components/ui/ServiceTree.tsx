"use client";
import Link from "next/link";
import { useId, useState } from "react";
import { groups, servicesIn } from "@/data/services";
import { solutions } from "@/data/solutions";

type Leaf = { label: string; href: string };
type Folder = { id: string; label: string; href?: string; kids: (Folder | Leaf)[] };
const isFolder = (n: Folder | Leaf): n is Folder => "kids" in n;

const SOLUTION_GROUPS = ["Infrastructure", "Operations", "Resilience", "Intelligence"] as const;

/** Everything on the site's services & solutions section, as one tree: folders open to show the pages inside. */
const TREE: Folder[] = [
  {
    id: "services", label: "Services", href: "/services",
    kids: [
      { label: "IT consulting, solution design & architecture", href: "/services/it-consulting" },
      ...groups.map((g): Folder => ({ id: `s-${g.key}`, label: g.title, href: `/services#${g.key}`, kids: servicesIn(g.key).map((s) => ({ label: s.title, href: `/services/${s.slug}` })) })),
    ],
  },
  {
    id: "solutions", label: "Solutions", href: "/services#solutions",
    kids: SOLUTION_GROUPS.map((g): Folder => ({ id: `o-${g}`, label: g, href: `/services#solutions-${g.toLowerCase()}`, kids: solutions.filter((s) => s.group === g).map((s) => ({ label: s.title, href: `/solutions/${s.slug}` })) })),
  },
];

const allIds = (nodes: (Folder | Leaf)[]): string[] => nodes.flatMap((n) => (isFolder(n) ? [n.id, ...allIds(n.kids)] : []));
const count = (nodes: (Folder | Leaf)[]): number => nodes.reduce((a, n) => a + (isFolder(n) ? count(n.kids) : 1), 0);
const TOTAL = count(TREE);

const FolderIcon = ({ open }: { open: boolean }) => (
  <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-blue" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
    {open ? <path d="M3 8V6a1 1 0 0 1 1-1h5l2 2h8a1 1 0 0 1 1 1v1M3 8h18l-1.6 9.2a1 1 0 0 1-1 .8H5.6a1 1 0 0 1-1-.8L3 8Z" /> : <path d="M3 6a1 1 0 0 1 1-1h5l2 2h8a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6Z" />}
  </svg>
);
const FileIcon = () => (
  <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-steel-500" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"><path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" /><path d="M14 3v5h5" /></svg>
);

function Node({ n, open, toggle, onNavigate }: { n: Folder | Leaf; open: Set<string>; toggle: (id: string) => void; onNavigate: () => void }) {
  if (!isFolder(n)) {
    return <li><Link href={n.href} onClick={onNavigate} className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-steel-700 hover:bg-tint hover:text-ink"><FileIcon />{n.label}</Link></li>;
  }
  const isOpen = open.has(n.id);
  return (
    <li>
      <div className="flex items-center gap-1">
        <button type="button" onClick={() => toggle(n.id)} aria-expanded={isOpen} aria-label={`${isOpen ? "Collapse" : "Expand"} ${n.label}`} className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 font-medium text-ink hover:bg-tint">
          <span aria-hidden className={`inline-block w-3 text-xs text-steel-500 transition-transform ${isOpen ? "rotate-90" : ""}`}>▸</span>
          <FolderIcon open={isOpen} />{n.label}
          <span className="eyebrow !text-[0.65rem] text-steel-500">{count(n.kids)}</span>
        </button>
        {n.href && <Link href={n.href} onClick={onNavigate} className="eyebrow rounded-md px-2 py-1 hover:bg-tint" aria-label={`Go to ${n.label} section`}>Open ↗</Link>}
      </div>
      {isOpen && <ul className="ml-[1.15rem] mt-0.5 grid gap-0.5 border-l border-line pl-3">{n.kids.map((k) => <Node key={isFolder(k) ? k.id : k.href} n={k} open={open} toggle={toggle} onNavigate={onNavigate} />)}</ul>}
    </li>
  );
}

/** A button that opens the full list of services and solutions as a folder tree. Every file is a link to its page. */
export default function ServiceTree({ label = "Browse all services & solutions", startOpen = false, className = "" }: { label?: string; startOpen?: boolean; className?: string }) {
  const [shown, setShown] = useState(startOpen);
  const [open, setOpen] = useState<Set<string>>(new Set(["services", "solutions"]));
  const panel = useId();
  const toggle = (id: string) => setOpen((o) => { const n = new Set(o); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const ids = allIds(TREE);
  const everythingOpen = ids.every((i) => open.has(i));

  return (
    <div className={className}>
      <button type="button" className="btn" aria-expanded={shown} aria-controls={panel} onClick={() => setShown((s) => !s)}>{shown ? "Hide the list" : label}</button>
      {shown && (
        <div id={panel} className="panel page-in mt-6 rounded-3xl p-5 md:p-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
            <p className="font-display text-xl font-semibold">Services &amp; solutions <span className="eyebrow ml-2">{TOTAL} pages</span></p>
            <button type="button" className="btn btn-ghost no-arrow !py-2 !text-sm" onClick={() => setOpen(everythingOpen ? new Set(["services", "solutions"]) : new Set(ids))}>{everythingOpen ? "Collapse all" : "Expand all"}</button>
          </div>
          <ul className="grid items-start gap-x-12 gap-y-4 text-[0.95rem] lg:grid-cols-2">{TREE.map((n) => <Node key={n.id} n={n} open={open} toggle={toggle} onNavigate={() => setShown(false)} />)}</ul>
        </div>
      )}
    </div>
  );
}
