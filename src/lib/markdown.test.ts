import { describe, expect, it } from "vitest";
import { extractHeadings } from "./markdown";

describe("extractHeadings", () => {
  it("returns h2/h3 with github-style unique slugs and skips code fences", () => {
    const md = "# Title\n## One\ntext\n```\n## not a heading\n```\n### Sub *part*\n## One\n";
    expect(extractHeadings(md)).toEqual([
      { id: "one", text: "One", level: 2 },
      { id: "sub-part", text: "Sub part", level: 3 },
      { id: "one-1", text: "One", level: 2 },
    ]);
  });
});
