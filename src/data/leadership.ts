// Leadership. The company profile deck names nobody, so every person below is a placeholder
// to be filled in by the owner: set `placeholder: false` once the name, role and bio are real.
// Photos: drop a square jpg in public/team/ and set `photo` (e.g. "/team/jane.jpg").
import type { GroupKey } from "./services";

export type Leader = {
  id: string;
  name: string;
  role: string;
  bio: string;
  focus: string[];
  /** public path of a portrait, or undefined to show initials */
  photo?: string;
  linkedin?: string;
  placeholder: boolean;
};

export type PracticeLead = Leader & { area: GroupKey; areaTitle: string; owns: string };

/** Company leadership: the people accountable for the whole business. */
export const executives: Leader[] = [
  { id: "ceo", name: "[PLACEHOLDER] Full name", role: "[PLACEHOLDER] Founder & Managing Director", bio: "[PLACEHOLDER] Two or three sentences: background, years in IT, and what the company is trying to do for clients.", focus: ["Strategy & clients", "Partnerships", "Growth"], placeholder: true },
  { id: "delivery", name: "[PLACEHOLDER] Full name", role: "[PLACEHOLDER] Head of Delivery & Operations", bio: "[PLACEHOLDER] Background in running NOC, service desk and project delivery. Owns scope, quality and escalation.", focus: ["Delivery quality", "Service governance", "Escalation"], placeholder: true },
  { id: "tech", name: "[PLACEHOLDER] Full name", role: "[PLACEHOLDER] Head of Solutions & Architecture", bio: "[PLACEHOLDER] Background in infrastructure and cloud design. Owns assessments, designs and migration plans.", focus: ["Solution design", "Cloud & platforms", "Security & resilience"], placeholder: true },
];

/** One named lead per service area in the profile: who answers for that part of the work. */
export const practiceLeads: PracticeLead[] = [
  { id: "infra", area: "infrastructure", areaTitle: "Infrastructure", owns: "Compute, Linux and Windows, virtualisation, HCI, Red Hat and SUSE platforms.", name: "[PLACEHOLDER] Full name", role: "[PLACEHOLDER] Infrastructure Practice Lead", bio: "", focus: [], placeholder: true },
  { id: "cloud", area: "cloud", areaTitle: "Cloud & platforms", owns: "Public, private and hybrid cloud, OpenStack, OpenShift and automation.", name: "[PLACEHOLDER] Full name", role: "[PLACEHOLDER] Cloud Practice Lead", bio: "", focus: [], placeholder: true },
  { id: "data", area: "data-protection", areaTitle: "Data protection", owns: "Storage, backup, replication, disaster recovery and database support.", name: "[PLACEHOLDER] Full name", role: "[PLACEHOLDER] Data Protection Lead", bio: "", focus: [], placeholder: true },
  { id: "ops", area: "operations", areaTitle: "Operations & security", owns: "NOC, service desk, remote support, monitoring and infrastructure security.", name: "[PLACEHOLDER] Full name", role: "[PLACEHOLDER] Operations Lead", bio: "", focus: [], placeholder: true },
  { id: "sap", area: "sap", areaTitle: "SAP services", owns: "SAP landscape support, Basis coordination, resource alignment and integration support.", name: "[PLACEHOLDER] Full name", role: "[PLACEHOLDER] SAP Practice Lead", bio: "", focus: [], placeholder: true },
  { id: "people", area: "people", areaTitle: "People & capability", owns: "Staffing models, resource alignment, technical training and knowledge transfer.", name: "[PLACEHOLDER] Full name", role: "[PLACEHOLDER] Training & Resourcing Lead", bio: "", focus: [], placeholder: true },
];

export const initials = (name: string) => name.replace(/\[PLACEHOLDER\]/g, "").trim().split(/\s+/).map((p) => p[0]).filter(Boolean).slice(0, 2).join("").toUpperCase() || "?";
