// Company facts, taken from the Dyota Infotech company profile deck (Refined Company Profile).
// Nothing here is a client count, award, certification or partner level: the profile makes none of those claims.
// If the owner adds any later, keep the supporting document alongside it.

/** What the profile and this site actually contain. Counted from the data files, so they never drift. */
import { groups, services } from "./services";
export const stats = [
  { value: groups.length, suffix: "", label: "Service areas" },
  { value: services.length, suffix: "", label: "Specialisms" },
  { value: 3, suffix: "", label: "Engagement models" },
  { value: 5, suffix: "", label: "Steps, understand to improve" },
];

/** Slide 2: the three things the company does. */
export const pillars = [
  { title: "Consulting & solutioning", text: "Understand requirements, assess environments and recommend fit-for-purpose solutions." },
  { title: "Implementation & support", text: "Assist with deployment, administration, troubleshooting and ongoing operations." },
  { title: "Training & resources", text: "Build practical skills and align technical resources to defined project needs." },
];

/** Slide 18: how we describe ourselves. */
export const values = [
  { title: "Responsive", text: "Direct communication and focused delivery teams." },
  { title: "Flexible", text: "Project, remote support and resource-based engagement." },
  { title: "Practical", text: "Solutions aligned to business needs and existing environments." },
];

/** Slide 4: the five-step approach. */
export const approach = [
  { n: "01", title: "Understand", text: "Requirements, environment and business priorities, before anything is proposed.", points: ["Requirements review", "Environment assessment", "Risks and gaps"] },
  { n: "02", title: "Design", text: "Practical compute, storage, network, security, cloud and resilience designs.", points: ["Fit-for-purpose design", "Migration and rollback plan", "Responsibilities agreed"] },
  { n: "03", title: "Deliver", text: "Deployment and administration with defined scope, milestones and handover documentation.", points: ["Defined scope", "Milestones", "Handover documentation"] },
  { n: "04", title: "Support", text: "Agreed service windows, ticket priorities, escalation paths and reporting.", points: ["Service windows", "Ticket priorities", "Escalation paths"] },
  { n: "05", title: "Improve", text: "Tickets, trends and recurring issues reviewed so the same problem does not come back.", points: ["Service reviews", "Recurring-issue analysis", "Knowledge transfer"] },
];

/** Slide 4: the three engagement models. */
export const engagements = [
  { code: "P", title: "Project-based delivery", text: "Defined scope, milestones, responsibilities and handover documentation.", fit: "A migration, build-out or one-off piece of work." },
  { code: "R", title: "Remote / managed support", text: "Agreed service windows, ticket priorities, escalation paths and reporting.", fit: "Day-to-day operations you would rather not staff alone." },
  { code: "T", title: "Resource augmentation", text: "Skill-matched engineers for temporary, contract or dedicated assignments.", fit: "Extra skills or capacity for a defined period." },
];
export const ENGAGEMENT_NOTE = "Engagements are tailored to the client’s scope, operating hours, access controls and service-level expectations.";

/** Slide 13: how we run operations. */
export const principles = [
  { title: "Least-privilege access", text: "People and tools get only the access the task needs." },
  { title: "Change control", text: "Changes are planned, approved and reversible." },
  { title: "Documented escalation", text: "Everyone knows who to call, and in what order." },
  { title: "Audit-ready records", text: "Tickets, changes and handovers are written down." },
];

export const cultureValues = [
  { title: "Small team, direct line", text: "A small, responsive delivery model with direct communication." },
  { title: "Practical work", text: "Real environments and real tickets, aligned to what the client needs." },
  { title: "Always learning", text: "Training and knowledge transfer are part of what we sell, so they are part of the job." },
  { title: "Clear scope", text: "Defined responsibilities, milestones and handover on every engagement." },
];

/** Platforms and environments named in the profile. Listed as environments we can support, subject to agreed skills and scope. Not partner or certification claims. */
export const techCategories = [
  { name: "Public cloud", text: "Migration, administration and cost optimisation.", items: ["AWS", "Microsoft Azure", "Google Cloud"] },
  { name: "Private & hybrid cloud", text: "Platforms you run yourself, connected to the public cloud when it makes sense.", items: ["OpenStack", "SUSE container platform", "OpenShift", "Virtualised platforms", "HCI"] },
  { name: "Virtualisation & HCI", text: "Cluster health, capacity, upgrades and migrations.", items: ["VMware", "Hyper-V", "KVM", "Nutanix"] },
  { name: "Operating systems", text: "Administration, hardening, patching and lifecycle support.", items: ["Red Hat Enterprise Linux", "Red Hat Satellite", "SUSE Linux", "Windows Server"] },
  { name: "Containers & automation", text: "Repeatable administration and platform operations.", items: ["Docker", "Kubernetes", "OpenShift", "Infrastructure as Code", "CI/CD concepts", "Approved scripts"] },
  { name: "Monitoring & observability", text: "Visibility that speeds up investigation.", items: ["Metrics", "Logs", "Alerts", "Dashboards", "NOC tooling"] },
  { name: "Storage & data protection", text: "Capacity, backup, replication and recovery.", items: ["SAN / NAS", "Backup", "Replication", "Disaster recovery", "Database platforms"] },
  { name: "Network & security", text: "Foundations, access and hardening.", items: ["Routing", "Switching", "DNS", "DHCP", "Firewalls", "Identity & access", "Patching"] },
  { name: "SAP", text: "Landscape support and resource alignment.", items: ["SAP Basis", "ERP", "SAP HANA / database", "Integration", "ABAP / technical", "Functional consultants"] },
];

export const faqs = [
  { q: "What does Dyota Infotech do?", a: "We provide IT consulting, infrastructure and cloud solutions, remote support, SAP services and technical training: practical technology capability without unnecessary complexity." },
  { q: "Do you work with small companies?", a: "Yes. Our approach is designed for small and mid-sized IT teams, MSPs and project-based delivery partners, with engagements scoped to fit." },
  { q: "How do the online courses work?", a: "Pick a course, pay once (price shown on each course), and learn at your own pace with video, notes and progress tracking. Your access does not expire." },
  { q: "Can you train our whole team?", a: "Yes. Training duration and syllabus are tailored to the learner’s starting level and target role, as workshops, role-based learning or hands-on labs." },
  { q: "How do we start?", a: "Send us a message. We reply within one working day to set up a short call, then recommend a fit-for-purpose approach: project, managed support or resource augmentation." },
  { q: "Do you support systems after go-live?", a: "Yes. Remote and managed support runs to agreed service windows, ticket priorities and escalation paths, with regular reporting." },
];

export const jobs: { slug: string; title: string; type: string; place: string; text: string }[] = [
  // [PLACEHOLDER] No openings are listed in the company profile. These are examples to replace.
  { slug: "linux-infrastructure-engineer", title: "Linux & Infrastructure Engineer [PLACEHOLDER]", type: "Full-time", place: "[PLACEHOLDER]", text: "Administer and automate customer infrastructure on Linux, virtualisation and cloud." },
  { slug: "noc-service-desk-engineer", title: "NOC & Service Desk Engineer [PLACEHOLDER]", type: "Full-time", place: "[PLACEHOLDER]", text: "Monitor, triage and resolve incidents for client environments." },
  { slug: "sap-basis-consultant", title: "SAP Basis Consultant [PLACEHOLDER]", type: "Contract", place: "[PLACEHOLDER]", text: "SAP system administration, monitoring and transport coordination." },
  { slug: "technical-trainer", title: "Technical Trainer [PLACEHOLDER]", type: "Contract", place: "Remote", text: "Create and deliver courses for our learning platform." },
];

/**
 * Client quotes. [PLACEHOLDER] The company profile contains none, so these are slots, not real quotes.
 * Replace each with a real, permissioned quote (set placeholder: false), or delete the entry.
 * With no entries, the section hides itself.
 */
export type Testimonial = { quote: string; name: string; role: string; company: string; service: string; placeholder: boolean };
export const testimonials: Testimonial[] = [
  { quote: "[PLACEHOLDER] A sentence or two from a real client about what Dyota did for them: the problem, how the team worked, and the result they saw.", name: "[PLACEHOLDER] Client name", role: "[PLACEHOLDER] Job title", company: "[PLACEHOLDER] Company", service: "Cloud & platforms", placeholder: true },
  { quote: "[PLACEHOLDER] A quote about support: how quickly the team responded, how issues were escalated and how clearly it was reported.", name: "[PLACEHOLDER] Client name", role: "[PLACEHOLDER] Job title", company: "[PLACEHOLDER] Company", service: "NOC & service desk", placeholder: true },
  { quote: "[PLACEHOLDER] A quote about resourcing or training: how well the engineers fitted the team, or how useful the sessions were.", name: "[PLACEHOLDER] Client name", role: "[PLACEHOLDER] Job title", company: "[PLACEHOLDER] Company", service: "People & capability", placeholder: true },
];
