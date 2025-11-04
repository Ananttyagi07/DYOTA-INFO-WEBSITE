import { useEffect, useRef, useState } from "react";
import { Code, Lightbulb, Server, Users2, GraduationCap } from "lucide-react";
import { Card } from "@/components/ui/card";
import ServiceBlog from "./services/ServiceBlog";

const Services = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedService, setSelectedService] = useState<any>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: Code,
      title: "Software & Web Development",
      description: "We craft high-performance applications and websites that blend user-friendly design with cutting-edge technology — helping businesses go digital, stay agile, and scale effortlessly.",
      image: "/images/services-images/software-development.jpg",
      features: [
        "Custom Web Applications",
        "Mobile-Responsive Design",
        "Enterprise Software Solutions",
        "E-commerce Platforms",
        "Progressive Web Apps"
      ],
      detailedContent: {
        overview: "At Dyota Infotech, we specialize in building robust, scalable, and user-centric software solutions that drive digital transformation. Our expert team combines technical excellence with creative innovation to deliver applications that not only meet but exceed expectations. From concept to deployment, we ensure every solution is tailored to your unique business needs.",
        benefits: [
          "Faster time-to-market with agile development methodologies",
          "Scalable architecture that grows with your business",
          "Intuitive user interfaces that enhance user engagement",
          "Cross-platform compatibility for maximum reach",
          "Robust security measures to protect your data",
          "Continuous support and maintenance post-launch"
        ],
        technologies: ["React", "Node.js", "Python", "TypeScript", "PostgreSQL", "MongoDB", "AWS", "Docker", "Kubernetes"],
        process: [
          "Requirements Analysis: We dive deep into understanding your business goals and technical requirements",
          "Design & Prototyping: Create wireframes and prototypes to visualize the solution",
          "Development: Build the application using best practices and modern technologies",
          "Testing & QA: Rigorous testing to ensure quality and performance",
          "Deployment: Seamless deployment to production with minimal downtime",
          "Support: Ongoing maintenance and feature enhancements"
        ],
        caseStudy: "We helped a leading e-commerce company increase their conversion rate by 45% through a complete platform redesign and optimization. The new system handled 10x traffic during peak seasons with zero downtime."
      }
    },
    {
      icon: Lightbulb,
      title: "IT Consulting",
      description: "From digital transformation strategies to technology modernization, our experts guide clients toward solutions that enhance performance, security, and long-term business value.",
      image: "/images/services-images/it-consulting.jpeg",
      features: [
        "Digital Transformation Strategy",
        "Technology Assessment",
        "Cloud Migration Planning",
        "Security & Compliance",
        "Business Process Optimization"
      ],
      detailedContent: {
        overview: "Our IT consulting services empower organizations to navigate the complexities of digital transformation. With decades of combined experience, our consultants provide strategic guidance that aligns technology investments with business objectives, ensuring maximum ROI and competitive advantage.",
        benefits: [
          "Expert guidance on technology strategy and roadmap",
          "Cost optimization through efficient technology adoption",
          "Risk mitigation with comprehensive security assessments",
          "Improved operational efficiency and productivity",
          "Future-proof technology architecture",
          "Vendor-neutral recommendations focused on your success"
        ],
        technologies: ["Cloud Platforms", "DevOps Tools", "Security Frameworks", "Enterprise Architecture", "Data Analytics", "AI/ML Solutions"],
        process: [
          "Discovery: Understand your current state and business objectives",
          "Assessment: Evaluate existing infrastructure, processes, and pain points",
          "Strategy: Develop comprehensive IT strategy and roadmap",
          "Planning: Create detailed implementation plans with timelines",
          "Execution Support: Guide implementation with hands-on assistance",
          "Optimization: Continuous improvement and adaptation"
        ],
        caseStudy: "Our consultants helped a financial services firm modernize their legacy systems, reducing operational costs by 40% while improving system reliability and security compliance."
      }
    },
    {
      icon: Server,
      title: "IT Solutions",
      description: "We provide tailored IT infrastructure and automation solutions that align with your goals — ensuring seamless integration, strong security, and reliable performance across systems.",
      image: "/images/services-images/it-solutions.jpeg",
      features: [
        "Infrastructure Setup & Management",
        "Cloud Solutions (AWS, Azure, GCP)",
        "DevOps & Automation",
        "Cybersecurity Implementation",
        "System Integration"
      ],
      detailedContent: {
        overview: "Our comprehensive IT solutions cover the entire spectrum of infrastructure needs, from cloud migration to cybersecurity implementation. We build resilient, scalable systems that support your business growth while ensuring security and compliance at every level.",
        benefits: [
          "24/7 system monitoring and support",
          "Automated backup and disaster recovery",
          "Enhanced security posture with multi-layered protection",
          "Reduced downtime with proactive maintenance",
          "Cost-effective cloud optimization",
          "Seamless integration with existing systems"
        ],
        technologies: ["AWS", "Azure", "Google Cloud", "Terraform", "Ansible", "Kubernetes", "Jenkins", "Prometheus", "Grafana"],
        process: [
          "Infrastructure Assessment: Analyze current setup and identify gaps",
          "Solution Design: Create architecture tailored to your needs",
          "Implementation: Deploy infrastructure with minimal disruption",
          "Testing: Validate performance, security, and reliability",
          "Migration: Transfer data and services seamlessly",
          "Monitoring: Continuous oversight and optimization"
        ],
        caseStudy: "We migrated a retail chain's entire infrastructure to AWS, resulting in 60% cost savings and 99.99% uptime, while improving application performance by 3x."
      }
    },
    {
      icon: Users2,
      title: "Staff Augmentation",
      description: "Bridge your talent gap with our skilled IT professionals. Dyota Infotech provides flexible staffing solutions so you can scale your workforce as your business grows — without compromising quality.",
      image: "/images/services-images/staff-augumentation.jpeg",
      features: [
        "Skilled IT Professionals",
        "Flexible Engagement Models",
        "Quick Onboarding",
        "Seamless Team Integration",
        "Project-Based & Long-Term Support"
      ],
      detailedContent: {
        overview: "Access top-tier IT talent without the overhead of full-time hiring. Our staff augmentation services provide pre-vetted professionals who integrate seamlessly with your team, bringing specialized skills exactly when you need them.",
        benefits: [
          "Access to specialized expertise on demand",
          "Flexible scaling up or down based on project needs",
          "Reduced hiring time and recruitment costs",
          "No long-term commitments or overhead",
          "Pre-vetted professionals with proven track records",
          "Seamless integration with your existing team"
        ],
        technologies: ["Full-Stack Development", "Cloud Architecture", "DevOps", "Data Science", "Mobile Development", "QA & Testing", "UI/UX Design", "Project Management"],
        process: [
          "Requirement Analysis: Understand your skill needs and timeline",
          "Talent Matching: Select professionals from our vetted pool",
          "Interview & Selection: You interview and approve candidates",
          "Onboarding: Quick integration with your team and processes",
          "Management: Ongoing performance monitoring and support",
          "Flexibility: Scale resources up or down as needed"
        ],
        caseStudy: "We provided a tech startup with a team of 5 senior developers who helped launch their MVP in 3 months, resulting in successful Series A funding of $5M."
      }
    },
    {
      icon: GraduationCap,
      title: "IT Skill Upgradation",
      description: "We empower teams through structured training and upskilling programs on the latest technologies and tools — building the next generation of IT talent.",
      image: "/images/services-images/it-skill-upgradation.jpg",
      features: [
        "Custom Training Programs",
        "Latest Technology Workshops",
        "Certification Preparation",
        "Hands-on Project Training",
        "Continuous Learning Support"
      ],
      detailedContent: {
        overview: "In today's rapidly evolving tech landscape, continuous learning is essential. Our comprehensive training programs equip your team with cutting-edge skills, ensuring they stay ahead of the curve and drive innovation within your organization.",
        benefits: [
          "Customized curriculum aligned with your business needs",
          "Expert trainers with real-world industry experience",
          "Hands-on labs and practical projects",
          "Certification preparation and exam support",
          "Flexible delivery: on-site, remote, or hybrid",
          "Post-training mentorship and support"
        ],
        technologies: ["Cloud Computing", "DevOps & CI/CD", "Cybersecurity", "Data Science & AI", "Full-Stack Development", "Mobile Development", "Blockchain", "IoT"],
        process: [
          "Skills Assessment: Evaluate current team capabilities",
          "Curriculum Design: Create customized training roadmap",
          "Training Delivery: Conduct interactive sessions with hands-on labs",
          "Practice Projects: Apply learning to real-world scenarios",
          "Certification: Prepare and support for industry certifications",
          "Continuous Learning: Provide ongoing resources and mentorship"
        ],
        caseStudy: "We trained 50+ engineers at a Fortune 500 company in cloud technologies, resulting in successful migration of 200+ applications and achieving AWS certification for 80% of participants."
      }
    }
  ];

  return (
    <>
      {selectedService && (
        <ServiceBlog
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}

      <section
        ref={sectionRef}
        id="services"
        className="relative py-20 px-4 bg-gradient-to-b from-background via-secondary to-background overflow-hidden"
      >
        {/* Background decoration */}
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Our Services
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-8" />
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive IT solutions tailored to transform your business
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card
                  key={service.title}
                  onClick={() => setSelectedService(service)}
                  className={`group relative overflow-hidden bg-card border-border hover:border-primary transition-all duration-1000 delay-${index * 100} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} hover:shadow-2xl hover:shadow-primary/20 hover:scale-105 cursor-pointer`}
                >
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Animated border effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 delay-100" />
                  </div>

                  <div className="relative h-full flex flex-col">
                    {/* Service Image */}
                    <div className="relative h-48 w-full overflow-hidden rounded-t-xl">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                      <div className="absolute bottom-4 left-4 w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                        <Icon className="w-8 h-8 text-primary-foreground group-hover:rotate-[-6deg] transition-transform duration-300" />
                      </div>
                    </div>

                    <div className="p-8 flex flex-col flex-grow">
                      <h3 className="relative text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                        {service.title}
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-500" />
                      </h3>

                      <p className="text-muted-foreground mb-6 leading-relaxed flex-grow">
                        {service.description}
                      </p>

                      <div className="space-y-2">
                        <p className="text-sm font-semibold text-primary mb-3">Key Features:</p>
                        <ul className="space-y-2">
                          {service.features.map((feature) => (
                            <li key={feature} className="text-sm text-muted-foreground flex items-start">
                              <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-1.5 mr-2 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
