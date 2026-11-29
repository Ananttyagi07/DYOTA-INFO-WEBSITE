import type { Metadata } from "next";
import LegalPage from "@/components/layout/LegalPage";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = { title: "Terms of service", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <LegalPage title="Terms of service" updated="29 Nov 2026">
      <p>By using this website or buying a course you agree to these terms with {BRAND.legalName}.</p>
      <h2>Courses</h2>
      <ul>
        <li>A course purchase gives you a personal, non-transferable licence to view the course content. Do not share your account or redistribute lessons.</li>
        <li>Prices are shown in Indian rupees and include applicable taxes unless stated otherwise.</li>
        <li>Because content is delivered digitally and immediately, purchases are generally non-refundable. [PLACEHOLDER] Confirm the refund policy with your payment provider and counsel.</li>
        <li>Course content is educational. It is not a guarantee of any job, promotion or certification outcome.</li>
      </ul>
      <h2>Website use</h2>
      <p>Do not attempt to disrupt the service or access data that is not yours. We may suspend accounts that break these terms.</p>
      <h2>Liability</h2>
      <p>To the extent the law allows, we are not liable for indirect losses. Estimates on this site are planning guides, not quotes.</p>
      <h2>Contact</h2>
      <p><a href={`mailto:${BRAND.email}`} className="underline">{BRAND.email}</a></p>
    </LegalPage>
  );
}
