// Service catalogue, taken from the Dyota Infotech company profile (Refined Company Profile deck).
// Services and the old "solutions" are one section now. Only claims that appear in the profile are made here:
// no client counts, no uptime or cost-saving figures, no partner levels.
import type { PhotoKey } from "./photos";

export type GroupKey = "consulting" | "infrastructure" | "cloud" | "data-protection" | "operations" | "sap" | "people";

export type ServiceGroup = { key: GroupKey; n: string; title: string; line: string; photo: PhotoKey };

/** The six portfolio areas from the profile, in profile order. */
export const groups: ServiceGroup[] = [
  { key: "infrastructure", n: "01", title: "Infrastructure", line: "Compute, Windows and Linux, virtualisation, HCI and data-centre operations, plus Red Hat and SUSE platforms.", photo: "dc-racks" },
  { key: "cloud", n: "02", title: "Cloud & platforms", line: "Public, private and hybrid cloud; OpenStack, OpenShift, automation and cost optimisation.", photo: "cloud-cubes" },
  { key: "data-protection", n: "03", title: "Data protection", line: "Storage, backup, replication, disaster recovery and database support.", photo: "circuit-glass" },
  { key: "operations", n: "04", title: "Operations & security", line: "NOC, service desk, remote support, monitoring and infrastructure security.", photo: "network-cables" },
  { key: "sap", n: "05", title: "SAP services", line: "SAP landscape support, Basis coordination, resource alignment and integration support.", photo: "analytics" },
  { key: "people", n: "06", title: "People & capability", line: "IT staffing models, resource alignment, technical training and knowledge transfer.", photo: "classroom" },
];

export type ServiceItem = { title: string; text: string };

export type Service = {
  slug: string;
  group: GroupKey;
  photo: PhotoKey;
  title: string;
  /** one-line summary for cards */
  line: string;
  description: string;
  /** short labels shown as chips */
  features: string[];
  /** what we cover: titled blocks */
  items: ItemList;
  /** a left-to-right flow, e.g. Alert > Triage > Resolve */
  flow?: { label: string; steps: string[] };
  /** supporting tags: environments, formats, principles */
  tags?: { label: string; values: string[] };
  /** scope statement from the profile: shown as a plain note */
  note?: string;
  /** link to a related part of the site */
  link?: { href: string; label: string };
};
type ItemList = { heading: string; list: ServiceItem[] };

export const services: Service[] = [
  {
    slug: "it-consulting", group: "consulting", photo: "planning",
    title: "IT consulting, solution design & architecture",
    line: "Assess the environment, design the target solution, plan the move.",
    description: "A practical start: we review what you run today, design what you need next, and plan how to get there, with validation, rollback and handover built in.",
    features: ["Assessment", "Solution design", "Implementation planning"],
    items: { heading: "How an engagement starts", list: [
      { title: "Assess the current environment", text: "Review workloads, dependencies, capacity, risks, operational gaps and business priorities." },
      { title: "Design the target solution", text: "Develop practical compute, storage, network, security, cloud and resilience designs." },
      { title: "Plan implementation", text: "Define migration steps, responsibilities, validation, rollback and operational handover." },
    ] },
    flow: { label: "Approach", steps: ["Assess", "Design", "Plan"] },
    tags: { label: "Solution areas", values: ["On-premises", "Hybrid cloud", "Public cloud", "Private cloud", "Resilience & DR", "Security & operations"] },
  },
  {
    slug: "red-hat-open-source", group: "infrastructure", photo: "circuit",
    title: "Red Hat & open-source platforms",
    line: "RHEL, Satellite, OpenShift and OpenStack, run and documented.",
    description: "Linux administration and platform operations on Red Hat and open-source stacks, from hardening and patching to container and private-cloud platforms.",
    features: ["Red Hat Enterprise Linux", "Red Hat Satellite", "OpenShift & OpenStack"],
    items: { heading: "What we cover", list: [
      { title: "Red Hat Enterprise Linux", text: "Linux administration, system hardening, patching, troubleshooting and lifecycle support." },
      { title: "Red Hat Satellite", text: "Centralised system management, content lifecycle, patch orchestration and configuration visibility." },
      { title: "OpenShift & OpenStack", text: "Container platform and private-cloud concepts for deployment, orchestration and scalable infrastructure." },
    ] },
    flow: { label: "Support approach", steps: ["Assess", "Configure", "Maintain", "Monitor", "Document", "Transfer knowledge"] },
    link: { href: "/courses", label: "Linux learning paths on our course platform" },
  },
  {
    slug: "virtualization-hci", group: "infrastructure", photo: "blockchain",
    title: "Virtualisation & hyper-converged infrastructure",
    line: "Keep the platform healthy, then migrate and modernise with a plan.",
    description: "Administration of virtualisation and HCI platforms across compute, storage and network, plus migration and modernisation of the workloads on them.",
    features: ["Platform administration", "Migration & modernisation"],
    items: { heading: "What we cover", list: [
      { title: "Platform administration", text: "Cluster health, capacity, upgrades, performance and lifecycle coordination." },
      { title: "Migration & modernisation", text: "Workload assessment, migration planning, validation and operational handover." },
    ] },
    tags: { label: "Platform layers", values: ["Compute: VMs and hosts", "Storage: capacity and data", "Network: connectivity"] },
    note: "Relevant environments may include VMware, Hyper-V, KVM, Nutanix and other client-standard platforms, subject to agreed skills and scope.",
  },
  {
    slug: "legacy-mainframe-support", group: "infrastructure", photo: "hardware-repair",
    title: "Legacy platform & mainframe support coordination",
    line: "Keep existing environments running while you plan what comes next.",
    description: "Support for existing environments through documented processes, incident coordination and careful change planning, with phased options for modernising.",
    features: ["Operational continuity", "Modernisation planning", "Knowledge & transition"],
    items: { heading: "What we cover", list: [
      { title: "Operational continuity", text: "Support existing environments through documented processes, incident coordination and careful change planning." },
      { title: "Modernisation planning", text: "Assess integration, cloud connectivity, dependencies and phased modernisation options." },
      { title: "Knowledge & transition", text: "Capture runbooks, operating procedures, dependencies and transition requirements." },
    ] },
    note: "Specialist mainframe or legacy-platform work is scoped with appropriately qualified resources and client-approved access.",
  },
  {
    slug: "cloud-platform-services", group: "cloud", photo: "cloud-cubes",
    title: "Cloud & platform services",
    line: "Migrate, run and optimise across public, private and hybrid cloud.",
    description: "Workload discovery, migration, administration and cost control across the major public clouds and private platforms, with the foundations for platform engineering.",
    features: ["Cloud migration & operations", "Cost optimisation", "Platform engineering foundations"],
    items: { heading: "What we cover", list: [
      { title: "Cloud migration & operations", text: "Workload discovery, migration planning, provisioning, administration and operational handover." },
      { title: "Cloud cost optimisation", text: "Visibility, tagging, rightsizing, utilisation review and cost-control recommendations." },
      { title: "Platform engineering foundations", text: "OpenStack, OpenShift, containers, Kubernetes, infrastructure automation and Infrastructure as Code (IaC)." },
    ] },
    tags: { label: "Cloud landscape", values: ["Public: AWS, Microsoft Azure, Google Cloud", "Private: OpenStack, SUSE container platform, virtualised platforms, HCI", "Hybrid: connect workloads across environments"] },
  },
  {
    slug: "automation-devops-observability", group: "cloud", photo: "ai",
    title: "Automation, DevOps & observability",
    line: "Automate repeat work and see problems sooner.",
    description: "Approved scripts and IaC for repeatable administration, container and CI/CD platform operations, and monitoring that speeds up investigation.",
    features: ["Automation & IaC", "DevOps & containers", "Monitoring & observability"],
    items: { heading: "What we cover", list: [
      { title: "Automation & IaC", text: "Automate repeatable administration, provisioning and configuration using approved scripts and IaC practices." },
      { title: "DevOps & containers", text: "Support CI/CD concepts, Docker, Kubernetes and OpenShift platform operations." },
      { title: "Monitoring & observability", text: "Use metrics, logs, alerts and dashboards to improve visibility and speed up issue investigation." },
    ] },
    flow: { label: "Observability loop", steps: ["Collect signals", "Detect patterns", "Investigate", "Improve"] },
  },
  {
    slug: "storage-backup-data-protection", group: "data-protection", photo: "circuit-glass",
    title: "Compute, storage, backup & data protection",
    line: "Servers, storage and backups you can actually restore from.",
    description: "Server and storage administration with backup, replication and disaster recovery that is tested, not assumed.",
    features: ["Compute & operating systems", "Storage & data services", "Backup & disaster recovery"],
    items: { heading: "What we cover", list: [
      { title: "Compute & operating systems", text: "Server sizing, Windows and Linux administration, patching, performance and lifecycle support." },
      { title: "Storage & data services", text: "SAN / NAS concepts, capacity planning, storage administration and database platform coordination." },
      { title: "Backup & disaster recovery", text: "Backup monitoring, restore validation, replication coordination, DR runbooks and recovery testing." },
    ] },
    flow: { label: "Lifecycle", steps: ["Plan", "Implement", "Monitor", "Recover"] },
  },
  {
    slug: "noc-service-desk-support", group: "operations", photo: "network-cables",
    title: "NOC, service desk & remote infrastructure support",
    line: "Alert, triage, resolve, and report on it afterwards.",
    description: "Monitoring and incident handling with clear coverage, priorities and escalation, plus routine remote administration and regular service reporting.",
    features: ["NOC support", "Service desk", "Remote administration", "Service governance"],
    items: { heading: "What we cover", list: [
      { title: "NOC support", text: "Infrastructure and network monitoring, alert handling and operational coordination." },
      { title: "Service desk", text: "User support, ticket handling, troubleshooting and knowledge-base updates." },
      { title: "Remote administration", text: "Routine administration, patching coordination, health checks and maintenance." },
      { title: "Service governance", text: "Defined coverage, escalation matrix, access controls and regular reporting." },
    ] },
    flow: { label: "Operations workflow", steps: ["Alert", "Triage", "Resolve"] },
    tags: { label: "Every ticket", values: ["Monitor: availability, alerts and performance", "Respond: logging, prioritisation and escalation", "Report: tickets, trends, recurring issues and service reviews"] },
  },
  {
    slug: "network-security-resilience", group: "operations", photo: "circuit",
    title: "Network, security & infrastructure resilience",
    line: "Solid network foundations, hardened access, recoverable systems.",
    description: "Network operations, secure administration and recovery readiness, run on four principles we hold ourselves to.",
    features: ["Network foundations", "Access & hardening", "Protection & recovery"],
    items: { heading: "What we cover", list: [
      { title: "Network foundations", text: "Routing, switching, DNS, DHCP, firewall coordination and connectivity troubleshooting." },
      { title: "Access & hardening", text: "Identity and access practices, patching, configuration baselines and secure administration." },
      { title: "Protection & recovery", text: "Backup validation, recovery procedures, vulnerability remediation coordination and DR readiness." },
    ] },
    tags: { label: "Operational principles", values: ["Least-privilege access", "Change control", "Documented escalation", "Audit-ready records"] },
  },
  {
    slug: "sap-services", group: "sap", photo: "analytics",
    title: "SAP services & resource alignment",
    line: "SAP landscape support and the right people for your SAP work.",
    description: "Support planning and coordination for SAP environments, and flexible resource alignment for defined SAP project and support requirements.",
    features: ["Landscape support", "Basis & operations coordination", "Infrastructure alignment", "Resource alignment"],
    items: { heading: "What we cover", list: [
      { title: "SAP solution & landscape support", text: "Support planning and coordination for SAP environments, landscape dependencies, infrastructure readiness and system integration." },
      { title: "SAP Basis & operations coordination", text: "Coordinate system monitoring, user and access requests, transport and change activities, backup dependencies and incident escalation with the appropriate SAP specialists." },
      { title: "SAP infrastructure alignment", text: "Align compute, storage, database, operating system, network, backup and DR requirements for SAP workloads." },
      { title: "Integration & technical support", text: "Support coordination across SAP applications, databases, cloud platforms and enterprise infrastructure; document issues and handovers." },
    ] },
    flow: { label: "Resource alignment", steps: ["Requirement", "Skill mapping", "Screening", "Client interview", "Onboarding"] },
    tags: { label: "Skill areas", values: ["SAP Basis: administration, monitoring, transports", "Functional consultants, where available", "ABAP / technical, where available", "SAP HANA / database: operations and backup dependencies"] },
    note: "Resource availability and skill fit are confirmed against each client requirement.",
  },
  {
    slug: "resource-alignment-staffing", group: "people", photo: "learner",
    title: "Resource alignment & staffing support",
    line: "Skilled engineers matched to your scope, coverage and skill levels.",
    description: "We help identify and align technical resources to project scope, support coverage and required skill levels, from short-term capacity to permanent roles.",
    features: ["Contract resources", "Temporary staffing", "Direct placement", "Hybrid model"],
    items: { heading: "Staffing models", list: [
      { title: "Contract resources", text: "Engineers for defined project durations and deliverables." },
      { title: "Temporary staffing", text: "Short-term capacity for workload peaks and coverage needs." },
      { title: "Direct placement", text: "Candidate sourcing for permanent client roles." },
      { title: "Hybrid model", text: "A mix of contract, temporary and permanent hiring approaches." },
    ] },
    flow: { label: "How it runs", steps: ["Role definition", "Skill mapping", "Candidate screening", "Interview coordination", "Onboarding support"] },
  },
  {
    slug: "technical-training", group: "people", photo: "classroom",
    title: "Technical training & capability development",
    line: "Hands-on training for infrastructure, cloud and operations teams.",
    description: "Practical training for teams and individuals, from infrastructure fundamentals to modern platforms, delivered in the format that suits the learner.",
    features: ["Infrastructure fundamentals", "Cloud & modern platforms", "Operations readiness"],
    items: { heading: "Training tracks", list: [
      { title: "Infrastructure fundamentals", text: "Windows, Linux, networking, server administration, storage, backup and database foundations." },
      { title: "Cloud & modern platforms", text: "AWS, Azure, virtualisation, HCI, OpenStack, OpenShift, containers and automation concepts." },
      { title: "Operations readiness", text: "Monitoring, ticket handling, patching, remote support, documentation and customer communication." },
    ] },
    tags: { label: "Training formats", values: ["Focused workshops", "Role-based learning", "Hands-on labs", "Knowledge transfer", "Interview preparation"] },
    note: "Training duration and syllabus are tailored to the learner's starting level and target role.",
    link: { href: "/courses", label: "Browse self-paced online courses" },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const getGroup = (key: GroupKey) => groups.find((g) => g.key === key);
export const servicesIn = (key: GroupKey) => services.filter((s) => s.group === key);
