import crypto from "node:crypto";
import { describe, expect, it } from "vitest";
import { verifyRazorpaySignature } from "./payments";

const sig = (o: string, p: string, s: string) => crypto.createHmac("sha256", s).update(`${o}|${p}`).digest("hex");

describe("verifyRazorpaySignature", () => {
  it("accepts a correct signature", () => expect(verifyRazorpaySignature("order_1", "pay_1", sig("order_1", "pay_1", "k"), "k")).toBe(true));
  it("rejects a tampered payment id", () => expect(verifyRazorpaySignature("order_1", "pay_2", sig("order_1", "pay_1", "k"), "k")).toBe(false));
  it("rejects a wrong secret and an empty secret", () => {
    expect(verifyRazorpaySignature("order_1", "pay_1", sig("order_1", "pay_1", "k"), "other")).toBe(false);
    expect(verifyRazorpaySignature("order_1", "pay_1", sig("order_1", "pay_1", ""), "")).toBe(false);
  });
  it("rejects wrong-length input without throwing", () => expect(verifyRazorpaySignature("o", "p", "abc", "k")).toBe(false));
});
