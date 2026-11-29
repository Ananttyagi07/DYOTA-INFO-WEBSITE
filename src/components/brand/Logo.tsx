import { useId } from "react";
import { LOGO } from "./logo-art";

const [cx0, cy0, cx1, cy1] = LOGO.crescentBox;

/** The two crescents. `onDark` swaps the slate crescent for a light one so it reads on black. */
export function LogoMark({ className = "", title, onDark = false }: { className?: string; title?: string; onDark?: boolean }) {
  const id = useId();
  return (
    <svg viewBox={`${cx0 - 4} ${cy0 - 4} ${cx1 - cx0 + 8} ${cy1 - cy0 + 8}`} className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true} data-logo-mark>
      <defs>
        <linearGradient id={`${id}t`} x1="0" y1="0" x2="1" y2="1">{onDark ? <><stop offset="0" stopColor="#7fd3f2" /><stop offset="1" stopColor="#1f9bd0" /></> : <><stop offset="0" stopColor="#47b8cf" /><stop offset="1" stopColor="#1f86a3" /></>}</linearGradient>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="1">{onDark ? <><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#a9bcc8" /></> : <><stop offset="0" stopColor="#58727f" /><stop offset="1" stopColor="#33495a" /></>}</linearGradient>
      </defs>
      <path d={LOGO.mark.outer} fill={`url(#${id}t)`} />
      <path d={LOGO.mark.inner} fill={`url(#${id}s)`} />
    </svg>
  );
}

const [wx0, wy0, wx1, wy1] = LOGO.wordBox;

/** "DYOTA INFOTECH" as outlined letters. `invert` swaps the slate letters to light for dark backgrounds. */
export function Wordmark({ className = "", invert = false }: { className?: string; invert?: boolean }) {
  return (
    <svg viewBox={`${wx0 - 2} ${wy0 - 2} ${wx1 - wx0 + 4} ${wy1 - wy0 + 4}`} className={className} role="img" aria-label="Dyota Infotech">
      {LOGO.word.map((l, i) => (
        <path key={i} d={l.d} fill={l.fill === "slate" ? (invert ? "#ffffff" : LOGO.colors.slate) : invert ? "#5cc8ee" : LOGO.colors.teal} />
      ))}
    </svg>
  );
}
