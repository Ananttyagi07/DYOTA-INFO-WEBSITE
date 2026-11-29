export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-6 pb-24 pt-32">
      <p className="eyebrow mb-2">Legal · updated {updated}</p>
      <h1 className="font-display mb-6 text-4xl font-bold md:text-6xl">{title}</h1>
      <p role="note" className="panel mb-10 p-4 text-sm">[PLACEHOLDER] Draft template. Have qualified counsel review and complete this document (legal entity details, grievance officer, retention periods) before launch.</p>
      <div className="grid gap-6 leading-relaxed text-steel-700 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc">{children}</div>
    </article>
  );
}
