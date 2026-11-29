// Case studies carried over from the previous site. Clients are anonymised there and every
// result is UNVERIFIED: the owner must confirm each number (or swap in real projects) before launch.
import type { PhotoKey } from "./photos";
export type CaseStudy = {
  photo: PhotoKey; slug: string; title: string; client: string; industry: string; summary: string;
  problem: string; built: string; results: { value: string; label: string }[]; tech: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    photo: "phone", slug: "ecommerce-platform", title: "E-commerce platform transformation", client: "Global retail chain", industry: "Retail & e-commerce",
    summary: "A platform handling 100K+ daily transactions with live inventory, recommendations and payments.",
    problem: "The old storefront slowed down at peak season and could not keep stock in sync across warehouses.",
    built: "A new commerce platform with real-time inventory, AI-powered recommendations and integrated payments.",
    results: [{ value: "300%", label: "increase in online sales" }, { value: "45%", label: "better conversion" }, { value: "99.9%", label: "uptime" }],
    tech: ["React", "Node.js", "AWS", "MongoDB", "Stripe"],
  },
  {
    photo: "circuit", slug: "healthcare-system", title: "Healthcare management system", client: "Multi-specialty hospital network", industry: "Healthcare",
    summary: "One system for doctors, patients and admin staff: scheduling, records and telemedicine.",
    problem: "Paper-heavy workflows and disconnected tools slowed patient processing.",
    built: "An integrated platform covering appointments, electronic health records and telemedicine, built for compliance.",
    results: [{ value: "70%", label: "less paperwork" }, { value: "50%", label: "faster patient processing" }, { value: "Higher", label: "patient satisfaction" }],
    tech: ["Angular", "Python", "PostgreSQL", "Azure"],
  },
  {
    photo: "analytics", slug: "financial-analytics", title: "Financial analytics dashboard", client: "Investment firm", industry: "Finance & banking",
    summary: "Real-time market insight, portfolio management and risk tools with rich visualisation.",
    problem: "Analysts waited on batch reports and could not see risk as it changed.",
    built: "A real-time analytics platform with portfolio views, risk assessment and interactive charts.",
    results: [{ value: "Real-time", label: "data processing" }, { value: "40%", label: "faster decisions" }, { value: "Advanced", label: "risk analytics" }],
    tech: ["Next.js", "Python", "TensorFlow", "AWS", "D3.js"],
  },
  {
    photo: "iot-wiring", slug: "supply-chain", title: "Supply chain optimisation", client: "Manufacturing corporation", industry: "Manufacturing & logistics",
    summary: "AI-driven inventory, demand prediction and logistics across multiple warehouses.",
    problem: "Excess stock in some warehouses and shortages in others raised cost and delayed delivery.",
    built: "A supply-chain system that predicts demand, optimises inventory and streamlines logistics.",
    results: [{ value: "35%", label: "lower inventory cost" }, { value: "50%", label: "faster delivery" }, { value: "Better", label: "demand forecasting" }],
    tech: ["Vue.js", "Java", "Machine learning", "Google Cloud", "IoT"],
  },
  {
    photo: "classroom", slug: "edtech-platform", title: "EdTech learning platform", client: "Educational institution", industry: "Education",
    summary: "Live classes, assignments, progress tracking and personalised paths for 50,000+ students.",
    problem: "Remote teaching relied on separate tools with no view of student progress.",
    built: "A learning platform with live classes, interactive assignments and AI-personalised learning paths.",
    results: [{ value: "90%", label: "student engagement" }, { value: "50K+", label: "students" }, { value: "100K+", label: "users supported" }],
    tech: ["React", "Node.js", "MongoDB", "WebRTC", "AWS"],
  },
  {
    photo: "city", slug: "smart-city-iot", title: "Smart city IoT solution", client: "Municipal government", industry: "Smart city & IoT",
    summary: "Traffic, waste, energy and citizen services through IoT sensors and analytics.",
    problem: "City services ran in silos with little live data to act on.",
    built: "An infrastructure management system bringing sensor data from traffic, waste and energy into one view.",
    results: [{ value: "25%", label: "energy savings" }, { value: "Better", label: "traffic flow" }, { value: "Improved", label: "citizen services" }],
    tech: ["IoT platforms", "Python", "Azure IoT", "React"],
  },
];

export const getCase = (slug: string) => caseStudies.find((c) => c.slug === slug);
