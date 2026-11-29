// The twelve enterprise solutions from the previous Dyota site.
import type { PhotoKey } from "./photos";
export type Solution = { photo: PhotoKey; slug: string; title: string; line: string; description: string; features: string[]; group: "Infrastructure" | "Operations" | "Intelligence" | "Resilience" };

export const solutions: Solution[] = [
  {
    photo: "city", slug: "smart-city", title: "Smart City", group: "Intelligence",
    line: "Cities that run efficiently, safely and connected.",
    description: "We redefine urban infrastructure by combining AI-driven automation, secure IT frameworks and scalable cloud. With data-centre management, Integrated Command & Control Centres (ICCC), security and network optimisation, cities run efficiently while public safety, connectivity and data intelligence improve.",
    features: ["AI-powered surveillance & analytics", "IoT-based smart city management", "Environmental tracking systems", "Real-time governance enablement"],
  },
  {
    photo: "network-cables", slug: "noc", title: "NOC", group: "Operations",
    line: "24×7 eyes on your network, with a human who answers.",
    description: "Our NOC solutions give you round-the-clock network monitoring, proactive issue resolution and infrastructure optimisation for maximum uptime and security. A multi-tier support model covers incident management, capacity planning, security monitoring and real-time troubleshooting.",
    features: ["24×7 network monitoring", "Proactive issue resolution", "AI-driven analytics", "Hybrid & dedicated NOC support"],
  },
  {
    photo: "classroom", slug: "training-and-learning", title: "Training & Learning", group: "Intelligence",
    line: "Continuous learning that fuels delivery.",
    description: "Continuous learning fuels innovation. Our technical training equips IT professionals with practical skills in infrastructure management, cloud computing, automation, cybersecurity and emerging technologies.",
    features: ["Hands-on workshops", "Certification programmes", "Expert-led training", "Cloud & security frameworks"],
  },
  {
    photo: "ai", slug: "automation-and-ai", title: "Automation & AI", group: "Intelligence",
    line: "Less toil, faster recovery, smarter operations.",
    description: "We use AI-driven automation to streamline operations, strengthen security and tune performance. Our work covers intelligent automation for cloud management, proactive monitoring, predictive analytics and self-healing systems.",
    features: ["AI-powered observability", "Automated workflows", "Predictive analytics", "Self-healing systems"],
  },
  {
    photo: "earth-night", slug: "business-continuity", title: "Business Continuity", group: "Resilience",
    line: "Keep running when something breaks.",
    description: "Strategic disaster recovery, risk mitigation and proactive IT resilience so operations continue through disruption. We combine cloud-based recovery, automated backup and high-availability infrastructure.",
    features: ["Disaster recovery planning", "Automated backup systems", "Failover strategies", "Risk assessments"],
  },
  {
    photo: "cloud-cubes", slug: "cloud", title: "Cloud", group: "Infrastructure",
    line: "Hybrid, private and multi-cloud without the sprawl.",
    description: "Harness hybrid, private and multi-cloud environments with efficiency, security and scale. Our expertise spans cloud migration, automation, data security and infrastructure optimisation.",
    features: ["Hybrid & multi-cloud environments", "Cloud migration services", "AI-driven observability", "Cost optimisation"],
  },
  {
    photo: "dc-racks", slug: "dc-infrastructure", title: "DC Infrastructure", group: "Infrastructure",
    line: "High-performance, secure data-centre IT.",
    description: "High-performance, scalable and secure IT environments built for efficiency and resilience: server management, storage optimisation, network security and disaster recovery for seamless operations.",
    features: ["Server & storage optimisation", "Network security", "Disaster recovery", "Cloud-integrated data centres"],
  },
  {
    photo: "hardware-repair", slug: "dc-non-it", title: "DC Non-IT", group: "Infrastructure",
    line: "Power, cooling and safety for the room around the racks.",
    description: "End-to-end management of data-centre facilities: power distribution, HVAC and fire suppression, structured cabling, CCTV surveillance and access control.",
    features: ["Power & HVAC management", "Fire suppression systems", "Structured cabling", "24×7 facility monitoring"],
  },
  {
    photo: "circuit-glass", slug: "data-backup-recovery", title: "Data Backup & Recovery", group: "Resilience",
    line: "Your data, protected and restorable fast.",
    description: "Uninterrupted access to critical data, protected against failures, cyber threats and system crashes through cloud-integrated, automated and disaster-proof recovery frameworks.",
    features: ["Real-time backup", "Encrypted storage", "Instant recovery solutions", "AI-powered threat detection"],
  },
  {
    photo: "blockchain", slug: "datacentre-transformation", title: "Datacentre Transformation", group: "Infrastructure",
    line: "Modernise the data centre you already have.",
    description: "We help enterprises optimise, modernise and secure their IT environments: hybrid cloud integration, AI-driven automation, scalable storage, virtualisation and advanced security.",
    features: ["Hybrid cloud integration", "AI-driven automation", "Virtualisation", "Infrastructure migration"],
  },
  {
    photo: "analytics", slug: "digital-infrastructure", title: "Digital Infrastructure", group: "Operations",
    line: "Connected, integrated, ready to scale.",
    description: "We modernise, integrate and secure IT environments for seamless connectivity, optimised operations and future-ready scale, across hybrid-cloud architecture, intelligent automation and enterprise networking.",
    features: ["Hybrid cloud architecture", "Intelligent automation", "Cybersecurity integration", "Smart city infrastructure"],
  },
  {
    photo: "circuit", slug: "network-security", title: "Network Infrastructure & Security", group: "Operations",
    line: "Resilient networks that are hard to break into.",
    description: "Resilient, high-performance and secure IT ecosystems, using AI-driven security protocols, multi-layered access control and intelligent automation to protect against cyber threats.",
    features: ["Network design & optimisation", "AI-driven security protocols", "Multi-layered access control", "Proactive risk management"],
  },
];

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);
