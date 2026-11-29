import { describe, expect, it } from "vitest";
import { parseVideoUrl } from "./video";

describe("parseVideoUrl", () => {
  it("maps youtube links to the privacy-friendly embed", () => {
    expect(parseVideoUrl("https://www.youtube.com/watch?v=abc123")).toEqual({ kind: "iframe", src: "https://www.youtube-nocookie.com/embed/abc123?rel=0&modestbranding=1" });
    expect(parseVideoUrl("https://youtu.be/abc123")?.kind).toBe("iframe");
  });
  it("maps vimeo and direct files", () => {
    expect(parseVideoUrl("https://vimeo.com/12345")).toEqual({ kind: "iframe", src: "https://player.vimeo.com/video/12345" });
    expect(parseVideoUrl("https://cdn.example.com/a/b.mp4")).toEqual({ kind: "file", src: "https://cdn.example.com/a/b.mp4" });
  });
  it("rejects http, junk and unknown hosts", () => {
    expect(parseVideoUrl("http://youtu.be/abc")).toBeNull();
    expect(parseVideoUrl("javascript:alert(1)")).toBeNull();
    expect(parseVideoUrl("https://evil.example.com/page")).toBeNull();
    expect(parseVideoUrl("")).toBeNull();
  });
});
