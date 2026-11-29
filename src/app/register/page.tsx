import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import LeadForm from "@/components/ui/LeadForm";

export const metadata: Metadata = { title: "Training registration", description: "Register for instructor-led IT training with Dyota Infotech.", alternates: { canonical: "/register" } };

export default function RegisterPage() {
  return (
    <>
      <PageHero image={"classroom"} eyebrow="Training" title="Register for training." outline={["training."]} lede="For instructor-led and institutional programmes. Prefer to learn at your own pace?">
        <Link href="/courses" className="btn btn-ghost">Browse ₹x online courses</Link>
      </PageHero>
      <section className="px-6 pb-24"><div className="mx-auto max-w-4xl">
        <LeadForm type="training" submit="Register interest" success="Thanks. Our training team will contact you with dates and fees." fields={[
          { name: "name", label: "Candidate name", required: true }, { name: "email", label: "Email", type: "email", required: true },
          { name: "phone", label: "Mobile", type: "tel", required: true }, { name: "institution", label: "Institution name" },
          { name: "gender", label: "Gender", type: "select", options: ["Female", "Male", "Other", "Prefer not to say"] }, { name: "dob", label: "Date of birth", type: "date" },
          { name: "qualification", label: "Qualification", type: "select", options: ["BTech", "MTech", "BCA", "MCA", "BSc", "MSc", "Other"] }, { name: "yearOfCompletion", label: "Year of completion" },
          { name: "city", label: "City" }, { name: "state", label: "State" },
          { name: "course", label: "Course of interest", type: "select", required: true, options: ["AI/ML", "Data Science", "Full Stack Development", "Cloud Computing", "Cybersecurity", "DevOps", "Linux Administration"] },
          { name: "message", label: "Anything else we should know?", type: "textarea" },
        ]} />
      </div></section>
    </>
  );
}
