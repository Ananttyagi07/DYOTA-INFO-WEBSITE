import { useEffect, useState } from "react";
import {
  Building2,
  Shield,
  GraduationCap,
  Bot,
  CloudCog,
  Database,
  HardDrive,
  Server,
  Network,
  Zap,
  RefreshCw,
  Lock,
} from "lucide-react";
import SolutionDetail from "./solutions/SolutionDetail";

const SolutionsGrid = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedSolution, setSelectedSolution] = useState<any>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const solutions = [
    {
      icon: Building2,
      title: "Smart City Solution",
      description:
        "DYOTA INFOTECH is redefining urban infrastructure through cutting-edge Smart City solutions, seamlessly integrating AI-driven automation, secure IT frameworks, and scalable cloud environments. With expertise in datacenter management, Integrated Command & Control Centers (ICCC), security, and network optimization, we ensure cities operate efficiently while enhancing public safety, connectivity, and data intelligence.",
      features: [
        "AI-powered surveillance & analytics",
        "IoT-based smart city management",
        "Environmental tracking systems",
        "Real-time governance enablement",
      ],
      gradient: "from-blue-500 to-cyan-500",
      image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80",
    },
    {
      icon: Shield,
      title: "NOC Solution",
      description:
        "DYOTA INFOTECH's NOC Solutions provide 24×7 network monitoring, proactive issue resolution, and infrastructure optimization, ensuring maximum uptime, security, and efficiency for enterprises. With a multi-tier support system, we handle incident management, capacity planning, security monitoring, and real-time troubleshooting.",
      features: [
        "24×7 network monitoring",
        "Proactive issue resolution",
        "AI-driven analytics",
        "Hybrid & dedicated NOC support",
      ],
      gradient: "from-purple-500 to-pink-500",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    },
    {
      icon: GraduationCap,
      title: "Training and Learning",
      description:
        "At DYOTA INFOTECH, we believe that continuous learning fuels innovation and success. Our Technical Training & Learning Solutions are designed to equip IT professionals with cutting-edge skills in infrastructure management, cloud computing, automation, cybersecurity, and emerging technologies.",
      features: [
        "Hands-on workshops",
        "Certification programs",
        "Expert-led training",
        "Cloud & security frameworks",
      ],
      gradient: "from-green-500 to-teal-500",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80",
    },
    {
      icon: Bot,
      title: "Automation & AI",
      description:
        "DYOTA INFOTECH is revolutionizing IT infrastructure with AI-driven automation, enabling businesses to streamline operations, enhance security, and optimize performance. Our solutions cover intelligent automation for cloud management, proactive IT monitoring, predictive analytics, and self-healing systems.",
      features: [
        "AI-powered observability",
        "Automated workflows",
        "Predictive analytics",
        "Self-healing systems",
      ],
      gradient: "from-orange-500 to-red-500",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    },
    {
      icon: RefreshCw,
      title: "Business Continuity",
      description:
        "DYOTA INFOTECH's Business Continuity Solutions provide enterprises with strategic disaster recovery, risk mitigation, and proactive IT resilience, ensuring uninterrupted operations even in the face of disruptions. Our approach integrates cloud-based recovery solutions, automated backup systems, and high-availability infrastructure.",
      features: [
        "Disaster recovery planning",
        "Automated backup systems",
        "Failover strategies",
        "Risk assessments",
      ],
      gradient: "from-indigo-500 to-purple-500",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
    },
    {
      icon: CloudCog,
      title: "Cloud Solutions",
      description:
        "DYOTA INFOTECH's Cloud Solutions enable enterprises to harness the power of hybrid, private, and multi-cloud environments, ensuring efficiency, security, and scalability. Our expertise spans cloud migration, automation, data security, and infrastructure optimization.",
      features: [
        "Hybrid & multi-cloud environments",
        "Cloud migration services",
        "AI-driven observability",
        "Cost optimization",
      ],
      gradient: "from-sky-500 to-blue-500",
      image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80",
    },
    {
      icon: Server,
      title: "DC Infrastructure",
      description:
        "DYOTA INFOTECH's Data Center Infrastructure Solutions provide enterprises with high-performance, scalable, and secure IT environments designed for maximum efficiency and resilience. From server management, storage optimization, network security, and disaster recovery, we ensure seamless operations.",
      features: [
        "Server & storage optimization",
        "Network security",
        "Disaster recovery",
        "Cloud-integrated data centers",
      ],
      gradient: "from-violet-500 to-purple-500",
      image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=800&q=80",
    },
    {
      icon: HardDrive,
      title: "DC Non-IT",
      description:
        "DYOTA INFOTECH's DC Non-IT Solutions provide end-to-end management of data center facilities, ensuring seamless operations, security, and efficiency. From power distribution, HVAC systems, and fire suppression to structured cabling, CCTV surveillance, and access control.",
      features: [
        "Power & HVAC management",
        "Fire suppression systems",
        "Structured cabling",
        "24×7 facility monitoring",
      ],
      gradient: "from-gray-500 to-slate-500",
      image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80",
    },
    {
      icon: Database,
      title: "Data Backup & Recovery",
      description:
        "DYOTA INFOTECH's Data Backup & Recovery Solutions ensure businesses maintain uninterrupted access to critical data, protecting against unexpected failures, cyber threats, and system crashes. With cloud-integrated, automated, and disaster-proof recovery frameworks.",
      features: [
        "Real-time backup",
        "Encrypted storage",
        "Instant recovery solutions",
        "AI-powered threat detection",
      ],
      gradient: "from-emerald-500 to-green-500",
      image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&q=80",
    },
    {
      icon: Zap,
      title: "Datacentre Transformation",
      description:
        "DYOTA INFOTECH's Datacentre Solutions & Transformation services empower enterprises to optimize, modernize, and secure their IT environments. From hybrid cloud integration and AI-driven automation to scalable storage, virtualization, and advanced security.",
      features: [
        "Hybrid cloud integration",
        "AI-driven automation",
        "Virtualization",
        "Infrastructure migration",
      ],
      gradient: "from-yellow-500 to-orange-500",
      image: "https://images.unsplash.com/photo-1639322537228-f710d846310a?w=800&q=80",
    },
    {
      icon: Network,
      title: "Digital Infrastructure",
      description:
        "DYOTA INFOTECH's Digital Infrastructure Solutions enable enterprises to modernize, integrate, and secure their IT environments, ensuring seamless connectivity, optimized operations, and future-ready scalability. Our expertise spans hybrid cloud architecture, intelligent automation, and enterprise networking.",
      features: [
        "Hybrid cloud architecture",
        "Intelligent automation",
        "Cybersecurity integration",
        "Smart city infrastructure",
      ],
      gradient: "from-pink-500 to-rose-500",
      image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&q=80",
    },
    {
      icon: Lock,
      title: "Network Infrastructure & Security",
      description:
        "DYOTA INFOTECH's Network Infrastructure & Security Solutions enable enterprises to build resilient, high-performance, and secure IT ecosystems. With AI-driven security protocols, multi-layered access control, and intelligent automation, we protect digital landscapes against cyber threats.",
      features: [
        "Network design & optimization",
        "AI-driven security protocols",
        "Multi-layered access control",
        "Proactive risk management",
      ],
      gradient: "from-red-500 to-pink-500",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
    },
  ];

  return (
    <>
      {selectedSolution && (
        <SolutionDetail
          solution={selectedSolution}
          onClose={() => setSelectedSolution(null)}
        />
      )}

      <section id="solutions" className="relative py-20 px-4 bg-gradient-to-b from-secondary to-background overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Our Solutions
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Comprehensive IT solutions designed to transform your business operations, enhance security,
            and drive digital innovation across all industries.
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className={`transition-all duration-1000 delay-${index * 100} ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 h-full group relative">
                {/* Background Image */}
                <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                  <img
                    src={solution.image}
                    alt={solution.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="relative z-10 p-6">
                  {/* Icon */}
                  <div
                    className={`w-14 h-14 rounded-lg bg-gradient-to-br ${solution.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <solution.icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                    {solution.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {solution.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2">
                    {solution.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                        <span className="text-xs text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Learn More Link */}
                  <div className="mt-4 pt-4 border-t border-border">
                    <button
                      onClick={() => setSelectedSolution(solution)}
                      className="relative text-sm text-primary hover:text-accent transition-colors duration-300 font-medium inline-flex items-center gap-1 group/link"
                    >
                      <span className="relative">
                        Learn More
                        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-primary to-accent scale-x-0 group-hover/link:scale-x-100 transition-transform duration-300 origin-left" />
                      </span>
                      <span className="transition-all duration-300 group-hover/link:translate-x-1">→</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div
          className={`mt-16 bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-2xl p-8 transition-all duration-1000 delay-600 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              ISO Certified Excellence
            </h3>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We are an ISO 9001:2015 and ISO/IEC 27001:2022 Certified Company, delivering excellence
              through our services with a commitment to quality, security, and continuous improvement.
            </p>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default SolutionsGrid;
