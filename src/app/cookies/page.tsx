import type { Metadata } from "next";
import LegalPage from "@/components/layout/LegalPage";

export const metadata: Metadata = { title: "Cookie notice", alternates: { canonical: "/cookies" } };

export default function Cookies() {
  return (
    <LegalPage title="Cookie notice" updated="29 Nov 2026">
      <h2>Essential cookies</h2>
      <p>A session cookie keeps you signed in to your learner or admin account. A small browser-storage entry remembers your cookie choice and that you have seen the opening animation. These are necessary for the site to work.</p>
      <h2>Analytics</h2>
      <p>Off by default. If we add privacy-friendly analytics later, they will only run after you choose &ldquo;Accept all&rdquo;.</p>
      <h2>Payments</h2>
      <p>When you pay, Razorpay&apos;s checkout may set its own cookies to prevent fraud. See their policy for details.</p>
    </LegalPage>
  );
}
