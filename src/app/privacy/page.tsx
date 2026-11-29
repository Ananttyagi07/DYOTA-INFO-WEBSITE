import type { Metadata } from "next";
import LegalPage from "@/components/layout/LegalPage";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = { title: "Privacy policy", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <LegalPage title="Privacy policy" updated="29 Nov 2026">
      <p>{BRAND.legalName} (&ldquo;we&rdquo;) runs this website and the Dyota course platform. This page explains what personal data we collect and why.</p>
      <h2>What we collect</h2>
      <ul>
        <li><strong>Forms:</strong> name, email and the details you type into contact, support, partner, training and estimator forms.</li>
        <li><strong>Accounts:</strong> name, email and a hashed password if you create a learner account. Your course progress and purchases.</li>
        <li><strong>Payments:</strong> handled by Razorpay. We store the order and payment reference, never your card, UPI or bank details.</li>
        <li><strong>Technical data:</strong> IP address and device information in server logs, kept for security.</li>
      </ul>
      <h2>Why we use it</h2>
      <p>To reply to you, deliver courses you purchased, keep accounts secure, prevent abuse and improve the site. Analytics are off unless you accept them in the cookie notice.</p>
      <h2>Sharing</h2>
      <p>We share data only with providers that run the service (hosting, database, payment processing, email) and when the law requires it. We do not sell personal data.</p>
      <h2>Your rights</h2>
      <p>You may ask to access, correct or delete your data. Email <a href={`mailto:${BRAND.email}`} className="underline">{BRAND.email}</a>. [PLACEHOLDER] Add retention periods and the grievance officer&apos;s details.</p>
    </LegalPage>
  );
}
