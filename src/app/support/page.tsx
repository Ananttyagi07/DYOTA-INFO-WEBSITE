import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import LeadForm from "@/components/ui/LeadForm";

export const metadata: Metadata = { title: "Support desk", description: "Raise a support ticket with the Dyota Infotech support team.", alternates: { canonical: "/support" } };

export default function SupportPage() {
  return (
    <>
      <PageHero image={"network-cables"} eyebrow="Support desk" title="Something broken? Tell us." outline={["broken?"]} lede="Existing customers can raise a ticket here. Include as much detail as you can." />
      <section className="px-6 pb-24"><div className="mx-auto max-w-4xl">
        <LeadForm type="support" submit="Raise ticket" success="Ticket received. Our support team will contact you shortly." fields={[
          { name: "name", label: "Contact name", required: true }, { name: "email", label: "Contact email", type: "email", required: true },
          { name: "phone", label: "Contact number", type: "tel" }, { name: "company", label: "Company / project", required: true },
          { name: "model", label: "Model / make of system" }, { name: "serial", label: "Serial number" },
          { name: "os", label: "Operating system" }, { name: "usersAffected", label: "End users affected" },
          { name: "impact", label: "Business impact", type: "select", options: ["Low: minor inconvenience", "Medium: some work blocked", "High: major work blocked", "Critical: service is down"] },
          { name: "location", label: "Site location, city" },
          { name: "message", label: "Problem description", type: "textarea", required: true },
        ]} />
      </div></section>
    </>
  );
}
