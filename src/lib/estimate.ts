// Project estimator maths. Pure functions so they can be unit tested.
// Rates are rough planning figures [PLACEHOLDER: replace with Dyota's real rate card].
export type ProductType = "web" | "mobile" | "cloud" | "ai" | "training";
export type Timeline = "relaxed" | "standard" | "rush";

export const PRODUCTS: Record<ProductType, { label: string; baseWeeks: number; baseDevs: number; baseCostInr: number }> = {
  web: { label: "Web application", baseWeeks: 6, baseDevs: 2, baseCostInr: 450_000 },
  mobile: { label: "Mobile app", baseWeeks: 8, baseDevs: 3, baseCostInr: 700_000 },
  cloud: { label: "Cloud & DevOps", baseWeeks: 4, baseDevs: 2, baseCostInr: 300_000 },
  ai: { label: "AI / automation", baseWeeks: 8, baseDevs: 3, baseCostInr: 900_000 },
  training: { label: "Team training", baseWeeks: 2, baseDevs: 1, baseCostInr: 80_000 },
};

export const FEATURES = [
  { id: "auth", label: "User accounts & login", weeks: 1, cost: 60_000 },
  { id: "payments", label: "Payments", weeks: 1.5, cost: 90_000 },
  { id: "admin", label: "Admin dashboard", weeks: 2, cost: 120_000 },
  { id: "integrations", label: "Third-party integrations", weeks: 2, cost: 110_000 },
  { id: "analytics", label: "Analytics & reports", weeks: 1.5, cost: 80_000 },
  { id: "realtime", label: "Real-time features", weeks: 2, cost: 130_000 },
] as const;

export const TIMELINE_FACTOR: Record<Timeline, { label: string; time: number; cost: number; devs: number }> = {
  relaxed: { label: "Flexible (3+ months)", time: 1.25, cost: 0.92, devs: 0.8 },
  standard: { label: "Standard (6-12 weeks)", time: 1, cost: 1, devs: 1 },
  rush: { label: "Fast (under 6 weeks)", time: 0.7, cost: 1.3, devs: 1.5 },
};

export type Estimate = { low: number; high: number; weeks: number; team: number };

export function estimate(type: ProductType, features: string[], timeline: Timeline): Estimate {
  const p = PRODUCTS[type]; const t = TIMELINE_FACTOR[timeline];
  const picked = FEATURES.filter((f) => features.includes(f.id));
  const weeks = (p.baseWeeks + picked.reduce((s, f) => s + f.weeks, 0)) * t.time;
  const cost = (p.baseCostInr + picked.reduce((s, f) => s + f.cost, 0)) * t.cost;
  const round = (n: number, step: number) => Math.round(n / step) * step;
  return {
    low: round(cost * 0.85, 5_000), high: round(cost * 1.2, 5_000),
    weeks: Math.max(1, Math.round(weeks)),
    team: Math.max(1, Math.round(p.baseDevs * t.devs + picked.length * 0.25)),
  };
}
