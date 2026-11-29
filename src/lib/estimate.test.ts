import { describe, expect, it } from "vitest";
import { estimate, FEATURES } from "./estimate";

describe("estimate", () => {
  it("returns a range with high above low", () => {
    const e = estimate("web", [], "standard");
    expect(e.high).toBeGreaterThan(e.low);
    expect(e.weeks).toBe(6);
  });
  it("adds cost and time per feature", () => {
    const base = estimate("web", [], "standard");
    const more = estimate("web", FEATURES.map((f) => f.id), "standard");
    expect(more.low).toBeGreaterThan(base.low);
    expect(more.weeks).toBeGreaterThan(base.weeks);
  });
  it("rush costs more and finishes sooner with a bigger team", () => {
    const std = estimate("cloud", ["auth"], "standard");
    const rush = estimate("cloud", ["auth"], "rush");
    expect(rush.low).toBeGreaterThan(std.low);
    expect(rush.weeks).toBeLessThan(std.weeks);
    expect(rush.team).toBeGreaterThanOrEqual(std.team);
  });
  it("ignores unknown feature ids and never returns zero weeks or team", () => {
    const e = estimate("training", ["nope"], "rush");
    expect(e.weeks).toBeGreaterThanOrEqual(1);
    expect(e.team).toBeGreaterThanOrEqual(1);
  });
});
