// Re-mounts on every navigation: a quick fade between pages. Opacity only, so pinned sections and fixed elements are unaffected.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
