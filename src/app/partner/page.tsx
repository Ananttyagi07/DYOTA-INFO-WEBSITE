import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import LeadForm from "@/components/ui/LeadForm";

export const metadata: Metadata = { title: "Partner with us", description: "Become a Dyota Infotech partner.", alternates: { canonical: "/partner" } };

export default function PartnerPage() {
  return (
    <>
      <PageHero image={"earth-night"} eyebrow="Partners" title="Grow with us." outline={["Grow"]} lede="Tell us about your company. We'll follow up with next steps and the documents we need to onboard you." />
      <section className="px-6 pb-24"><div className="mx-auto max-w-4xl">
        <LeadForm type="partner" submit="Submit enquiry" success="Thanks. Our partnerships team will contact you." fields={[
          { name: "company", label: "Legal company name", required: true }, { name: "tradingName", label: "Trading name" },
          { name: "name", label: "Contact person", required: true }, { name: "email", label: "Contact email", type: "email", required: true },
          { name: "phone", label: "Contact phone", type: "tel" }, { name: "designation", label: "Designation" },
          { name: "country", label: "Country" }, { name: "city", label: "City" },
          { name: "industry", label: "Industry" }, { name: "employees", label: "Total employees" },
          { name: "yearsInBusiness", label: "Years in business" }, { name: "websiteUrl", label: "Website" },
          { name: "partnerType", label: "Partnership type", type: "select", options: ["Reseller", "Technology partner", "Implementation partner", "Staffing / delivery", "Other"] },
          { name: "message", label: "About your company and services", type: "textarea", required: true },
        ]} />
        <p className="mt-4 text-sm text-steel-700">Bank, tax and licence details are collected later, by email, once we agree to proceed. Please don&apos;t put them in this form.</p>
      </div></section>
    </>
  );
}
