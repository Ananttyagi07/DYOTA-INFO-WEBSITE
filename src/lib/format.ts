import { PRICE_PLACEHOLDER, PRICE_PLACEHOLDER_LABEL } from "./brand";
export const inr = (n: number) => (n === 0 ? "Free" : `₹${n.toLocaleString("en-IN")}`);
export const fmtDate = (d: string | Date) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
export const slugify = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").slice(0, 80);
export const readMinutes = (md: string) => Math.max(1, Math.round(md.split(/\s+/).length / 220));
/** What visitors see as a course price: "Free", the placeholder "₹x", or the real amount once PRICE_PLACEHOLDER is off. */
export const priceLabel = (n: number) => (n === 0 ? "Free" : PRICE_PLACEHOLDER ? PRICE_PLACEHOLDER_LABEL : inr(n));
