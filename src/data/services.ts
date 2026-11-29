import type { PhotoKey } from "./photos";
// The five services from the previous Dyota site. Case-study numbers are carried over and unverified.
export type Service = {
  slug: string;
  photo: PhotoKey;
  n: string;
  title: string;
  line: string;
  description: string;
  features: string[];
  overview: string;
  benefits: string[];
  tech: string[];
  process: { step: string; text: string }[];
  result: { text: string; unverified: true };
};

export const services: Service[] = [
  {
    slug: "software-web-development", photo: "code-react",
    n: "01",
    title: "Software & Web Development",
    line: "Fast, secure applications that scale with your business.",
    description:
      "We build high-performance applications and websites that pair friendly design with solid engineering, so businesses can go digital, stay agile and scale.",
    features: ["Custom web applications", "Mobile-responsive design", "Enterprise software", "E-commerce platforms", "Progressive web apps"],
    overview:
      "We build robust, scalable software around how your business actually works. From first sketch to deployment, every solution is shaped to your needs and handed over with clear documentation.",
    benefits: [
      "Faster time to market with agile delivery",
      "Architecture that grows with you",
      "Interfaces people enjoy using",
      "Works across phones, tablets and desktops",
      "Security built in, not bolted on",
      "Support and maintenance after launch",
    ],
    tech: ["React", "Next.js", "Node.js", "Python", "TypeScript", "PostgreSQL", "AWS", "Docker"],
    process: [
      { step: "Requirements", text: "We learn your goals, users and constraints." },
      { step: "Design", text: "Wireframes and clickable prototypes before any code." },
      { step: "Build", text: "Short sprints, a working demo every two weeks." },
      { step: "Test", text: "Automated and manual testing for quality and speed." },
      { step: "Launch", text: "Deployment with minimal downtime." },
      { step: "Support", text: "Monitoring, fixes and new features." },
    ],
    result: { text: "E-commerce re-platform: conversion up 45%, 10x peak traffic with no downtime.", unverified: true },
  },
  {
    slug: "it-consulting", photo: "planning",
    n: "02",
    title: "IT Consulting",
    line: "Strategy that turns technology spend into business value.",
    description:
      "From digital transformation to modernising legacy systems, our consultants guide you to solutions that improve performance, security and long-term value.",
    features: ["Digital transformation strategy", "Technology assessment", "Cloud migration planning", "Security & compliance", "Process optimisation"],
    overview:
      "We help organisations make sense of technology choices. Our advice is vendor-neutral and tied to your business goals, so the roadmap you get is one you can actually execute.",
    benefits: [
      "A clear technology roadmap",
      "Lower cost through the right choices",
      "Risks found early through security assessments",
      "Better day-to-day efficiency",
      "Architecture that holds up for years",
      "Vendor-neutral recommendations",
    ],
    tech: ["Cloud platforms", "DevOps tooling", "Security frameworks", "Enterprise architecture", "Data analytics", "AI / ML"],
    process: [
      { step: "Discover", text: "Understand where you are and where you want to be." },
      { step: "Assess", text: "Review infrastructure, processes and pain points." },
      { step: "Strategise", text: "A prioritised IT strategy and roadmap." },
      { step: "Plan", text: "Detailed plans, owners and timelines." },
      { step: "Support", text: "Hands-on help during execution." },
      { step: "Improve", text: "Measure, learn, adjust." },
    ],
    result: { text: "Financial services firm: legacy modernisation cut operating cost by 40%.", unverified: true },
  },
  {
    slug: "it-solutions", photo: "dc-racks",
    n: "03",
    title: "IT Solutions",
    line: "Infrastructure and automation that stays up.",
    description:
      "Tailored infrastructure and automation that fit your goals: smooth integration, strong security and reliable performance across every system.",
    features: ["Infrastructure setup & management", "Cloud (AWS, Azure, GCP)", "DevOps & automation", "Cybersecurity", "System integration"],
    overview:
      "From cloud migration to security hardening, we build resilient systems that support growth while meeting compliance at every layer.",
    benefits: [
      "24/7 monitoring and support",
      "Automated backup and disaster recovery",
      "Layered security",
      "Less downtime through proactive maintenance",
      "Cost-optimised cloud",
      "Clean integration with what you already run",
    ],
    tech: ["AWS", "Azure", "Google Cloud", "Terraform", "Ansible", "Kubernetes", "Jenkins", "Prometheus", "Grafana"],
    process: [
      { step: "Assess", text: "Map the current setup and find the gaps." },
      { step: "Design", text: "Architecture tailored to your needs." },
      { step: "Implement", text: "Deploy with minimal disruption." },
      { step: "Test", text: "Validate performance, security, reliability." },
      { step: "Migrate", text: "Move data and services safely." },
      { step: "Monitor", text: "Watch, tune, report." },
    ],
    result: { text: "Retail chain moved to AWS: 60% lower cost, 99.99% uptime.", unverified: true },
  },
  {
    slug: "staff-augmentation", photo: "learner",
    n: "04",
    title: "Staff Augmentation",
    line: "Skilled engineers, exactly when you need them.",
    description:
      "Bridge your talent gap with vetted IT professionals. Scale your team up or down as your business grows, without compromising quality.",
    features: ["Skilled IT professionals", "Flexible engagement models", "Quick onboarding", "Seamless team integration", "Project-based & long-term"],
    overview:
      "Get specialised skills without the overhead of full-time hiring. Our people join your team, follow your process and start contributing fast.",
    benefits: [
      "Specialists on demand",
      "Scale up or down by project",
      "Shorter hiring cycles",
      "No long-term commitments",
      "Pre-vetted engineers",
      "You interview and approve every candidate",
    ],
    tech: ["Full-stack", "Cloud architecture", "DevOps", "Data science", "Mobile", "QA & testing", "UI/UX", "Project management"],
    process: [
      { step: "Requirements", text: "Skills, seniority, timeline." },
      { step: "Match", text: "Shortlist from our vetted pool." },
      { step: "Interview", text: "You meet and approve candidates." },
      { step: "Onboard", text: "Fast integration with your tools." },
      { step: "Manage", text: "Ongoing performance support." },
      { step: "Flex", text: "Adjust the team as needs change." },
    ],
    result: { text: "Startup team of 5 senior developers: MVP shipped in 3 months.", unverified: true },
  },
  {
    slug: "it-skill-upgradation", photo: "classroom",
    n: "05",
    title: "IT Skill Upgradation",
    line: "Training that moves people up, from L1 to architect.",
    description:
      "Structured training and upskilling on the tools teams use every day, building the next generation of IT talent. Also available as self-paced online courses.",
    features: ["Custom training programmes", "Technology workshops", "Certification preparation", "Hands-on project training", "Continuous learning support"],
    overview:
      "Technology changes fast and teams need to keep up. Our programmes are hands-on, taught by working engineers, and available on-site, remote or self-paced through our course platform.",
    benefits: [
      "Curriculum matched to your stack",
      "Trainers with real industry experience",
      "Labs and practical projects",
      "Certification prep and exam support",
      "On-site, remote or self-paced",
      "Mentoring after the course",
    ],
    tech: ["Cloud computing", "DevOps & CI/CD", "Cybersecurity", "Data science & AI", "Full-stack", "Linux", "Networking", "Automation"],
    process: [
      { step: "Assess", text: "Check where the team is today." },
      { step: "Design", text: "A roadmap tailored to the gaps." },
      { step: "Teach", text: "Interactive sessions with labs." },
      { step: "Practise", text: "Real-world projects." },
      { step: "Certify", text: "Prepare for industry exams." },
      { step: "Sustain", text: "Resources and mentorship afterwards." },
    ],
    result: { text: "50+ engineers trained on cloud, 200+ apps migrated, 80% certified.", unverified: true },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
