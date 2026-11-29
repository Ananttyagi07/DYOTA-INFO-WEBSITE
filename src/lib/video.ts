/** Turn a pasted lesson URL into something we can embed. Returns null for unsupported hosts. */
export type VideoSource = { kind: "iframe"; src: string } | { kind: "file"; src: string };

export function parseVideoUrl(raw: string | null | undefined): VideoSource | null {
  if (!raw) return null;
  let u: URL;
  try { u = new URL(raw.trim()); } catch { return null; }
  if (u.protocol !== "https:") return null;
  const host = u.hostname.replace(/^www\./, "");
  if (host === "youtu.be") return { kind: "iframe", src: `https://www.youtube-nocookie.com/embed/${u.pathname.slice(1)}?rel=0&modestbranding=1` };
  if (host === "youtube.com" || host === "m.youtube.com") {
    const id = u.pathname === "/watch" ? u.searchParams.get("v") : u.pathname.startsWith("/embed/") ? u.pathname.slice(7) : null;
    return id ? { kind: "iframe", src: `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1` } : null;
  }
  if (host === "vimeo.com") { const id = u.pathname.split("/").filter(Boolean).pop(); return id && /^\d+$/.test(id) ? { kind: "iframe", src: `https://player.vimeo.com/video/${id}` } : null; }
  if (host === "player.vimeo.com") return { kind: "iframe", src: u.toString() };
  if (/\.(mp4|webm|m3u8)$/i.test(u.pathname)) return { kind: "file", src: u.toString() };
  return null;
}
