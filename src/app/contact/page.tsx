import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import LeadForm from "@/components/ui/LeadForm";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = { title: "Contact", description: "Talk to Dyota Infotech about IT consulting, infrastructure and cloud, SAP services, support, staffing or training.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return (
    <>
      <PageHero image={"city"} eyebrow="Contact" title="Let's talk about it." outline={["talk"]} lede="Tell us what you're working on. We reply within one working day." />
      <section className="px-6 pb-24">
        <div className="mx-auto grid max-w-[1500px] gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="grid content-start gap-6">
            {[["Email", BRAND.email, `mailto:${BRAND.email}`], ["Phone", BRAND.phone, ""], ["Office", BRAND.address, ""]].map(([l, v, h]) => (
              <div key={l} className="border-t border-line pt-4"><p className="eyebrow">{l}</p>{h ? <a href={h} className="font-display text-xl font-semibold underline-offset-4 hover:underline">{v}</a> : <p className="font-display text-xl font-semibold">{v}</p>}</div>
            ))}
            <div className="border-t border-line pt-4"><p className="eyebrow">Book a call</p>
              {BRAND.bookingUrl ? <a className="btn mt-2" href={BRAND.bookingUrl}>Pick a time</a> : <p className="mt-1 text-steel-700">[PLACEHOLDER] Booking link not set. Use the form and we&apos;ll arrange a time.</p>}</div>
          </div>
          <LeadForm type="contact" submit="Send message" fields={[
            { name: "name", label: "Full name", required: true }, { name: "email", label: "Email", type: "email", required: true },
            { name: "phone", label: "Phone", type: "tel" }, { name: "company", label: "Company" },
            { name: "interest", label: "I'm interested in", type: "select", options: ["IT consulting & solution design", "Infrastructure & cloud", "Data protection & disaster recovery", "NOC, service desk & remote support", "SAP services", "Staffing & resource alignment", "Training", "Something else"] },
            { name: "message", label: "How can we help?", type: "textarea", required: true },
          ]} />
        </div>
      </section>
    </>
  );
}
