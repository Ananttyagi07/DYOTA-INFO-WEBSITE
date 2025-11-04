import { useEffect, useRef, useState } from "react";
import { Code2, Database, Cloud, Smartphone, Brain, Shield, Server, Cpu, Boxes, Workflow, ChartBar, Lock } from "lucide-react";

const Technologies = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const techCategories = [
    {
      category: "Frontend Development",
      icon: Code2,
      color: "from-blue-500 to-cyan-500",
      description: "Building responsive, interactive, and user-friendly interfaces with modern frameworks",
      technologies: ["React", "Next.js", "Vue.js", "Angular", "TypeScript", "Tailwind CSS", "Redux", "GraphQL", "Material-UI", "Sass"],
      expertise: "10+ years of experience building scalable frontend applications",
      bgImage: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80"
    },
    {
      category: "Backend Development",
      icon: Server,
      color: "from-green-500 to-emerald-500",
      description: "Robust server-side solutions with high performance and scalability",
      technologies: ["Node.js", "Python", "Java", "C#", ".NET Core", "Express", "Django", "Spring Boot", "FastAPI", "NestJS"],
      expertise: "Enterprise-grade backend systems powering millions of users",
      bgImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80"
    },
    {
      category: "Cloud & DevOps",
      icon: Cloud,
      color: "from-purple-500 to-pink-500",
      description: "Cloud-native architecture and automated deployment pipelines",
      technologies: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Jenkins", "GitLab CI/CD", "Terraform", "Ansible", "Prometheus"],
      expertise: "Managing cloud infrastructure for Fortune 500 companies",
      bgImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80"
    },
    {
      category: "Databases",
      icon: Database,
      color: "from-orange-500 to-red-500",
      description: "Data management solutions for structured and unstructured data",
      technologies: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Cassandra", "DynamoDB", "Elasticsearch", "Neo4j", "MariaDB", "CouchDB"],
      expertise: "Optimized database systems handling billions of transactions",
      bgImage: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&q=80"
    },
    {
      category: "Mobile Development",
      icon: Smartphone,
      color: "from-indigo-500 to-blue-500",
      description: "Cross-platform and native mobile applications for iOS and Android",
      technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Xamarin", "Ionic", "Progressive Web Apps", "SwiftUI", "Jetpack Compose"],
      expertise: "100+ mobile apps deployed with 50M+ downloads",
      bgImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80"
    },
    {
      category: "AI & Machine Learning",
      icon: Brain,
      color: "from-pink-500 to-rose-500",
      description: "Intelligent systems powered by artificial intelligence and machine learning",
      technologies: ["TensorFlow", "PyTorch", "Scikit-learn", "OpenAI", "Hugging Face", "Computer Vision", "NLP", "Deep Learning", "LangChain", "LLMs"],
      expertise: "Advanced AI models for predictive analytics and automation",
      bgImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80"
    },
    {
      category: "Cybersecurity",
      icon: Shield,
      color: "from-red-500 to-orange-500",
      description: "Comprehensive security solutions to protect your digital assets",
      technologies: ["OAuth 2.0", "JWT", "SSL/TLS", "Firewall", "OWASP", "Penetration Testing", "Encryption", "Zero Trust", "SIEM", "IAM"],
      expertise: "ISO 27001 certified security implementations",
      bgImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80"
    },
    {
      category: "Data Analytics",
      icon: ChartBar,
      color: "from-teal-500 to-green-500",
      description: "Transform data into actionable insights with advanced analytics",
      technologies: ["Power BI", "Tableau", "Apache Spark", "Hadoop", "Pandas", "NumPy", "D3.js", "Apache Kafka", "Airflow", "dbt"],
      expertise: "Big data processing and real-time analytics at scale",
      bgImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
    },
    {
      category: "Blockchain",
      icon: Lock,
      color: "from-yellow-500 to-amber-500",
      description: "Decentralized solutions and smart contract development",
      technologies: ["Ethereum", "Solidity", "Web3.js", "Hyperledger", "Smart Contracts", "DApps", "IPFS", "Polygon", "Hardhat"],
      expertise: "Secure blockchain implementations for fintech and supply chain",
      bgImage: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80"
    },
    {
      category: "IoT & Edge Computing",
      icon: Cpu,
      color: "from-cyan-500 to-blue-500",
      description: "Connected devices and edge computing solutions for real-time processing",
      technologies: ["MQTT", "Arduino", "Raspberry Pi", "LoRaWAN", "Zigbee", "Edge AI", "Azure IoT", "AWS IoT", "ThingsBoard"],
      expertise: "1M+ connected devices in production environments",
      bgImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80"
    },
    {
      category: "Microservices",
      icon: Boxes,
      color: "from-violet-500 to-purple-500",
      description: "Scalable microservices architecture with service mesh",
      technologies: ["Docker", "Kubernetes", "Istio", "gRPC", "RabbitMQ", "Apache Kafka", "Service Mesh", "API Gateway", "Kong"],
      expertise: "Distributed systems with 99.99% uptime",
      bgImage: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80"
    },
    {
      category: "Automation & Testing",
      icon: Workflow,
      color: "from-lime-500 to-green-500",
      description: "Automated testing and continuous integration for quality assurance",
      technologies: ["Selenium", "Jest", "Cypress", "Playwright", "JUnit", "pytest", "Postman", "SonarQube", "TestNG", "Cucumber"],
      expertise: "Automated test suites covering 95%+ code coverage",
      bgImage: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&q=80"
    }
  ];

  const certifications = [
    { name: "AWS Certified Solutions Architect", count: "15+ certified professionals" },
    { name: "Microsoft Azure Certified", count: "12+ certified professionals" },
    { name: "Google Cloud Professional", count: "10+ certified professionals" },
    { name: "Kubernetes Administrator (CKA)", count: "8+ certified professionals" },
    { name: "Certified Ethical Hacker (CEH)", count: "6+ certified professionals" },
    { name: "PMP & Agile Certifications", count: "20+ certified professionals" }
  ];

  const stats = [
    { label: "Technologies Mastered", value: "100+" },
    { label: "Certified Professionals", value: "50+" },
    { label: "Years of Combined Experience", value: "200+" },
    { label: "Successful Projects", value: "500+" }
  ];

  return (
    <section
      ref={sectionRef}
      id="technologies"
      className="relative py-20 px-4 bg-gradient-to-b from-background via-secondary to-background overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Our Technology Stack
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-8" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Leveraging cutting-edge technologies to build scalable, secure, and innovative solutions that drive digital transformation
          </p>
        </div>

        {/* Stats Section */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 mb-20 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {stats.map((stat, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 hover:scale-105 transition-all duration-300 text-center"
            >
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Technology Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {techCategories.map((tech, index) => {
            const Icon = tech.icon;
            return (
              <div
                key={tech.category}
                className={`group transition-all duration-1000 delay-${index * 50} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              >
                <div className="relative h-full rounded-2xl overflow-hidden border border-border hover:border-primary transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:scale-105">
                  {/* Background Image */}
                  <div className="absolute inset-0 z-0">
                    <img
                      src={tech.bgImage}
                      alt={tech.category}
                      className="w-full h-full object-cover opacity-15 group-hover:opacity-20 group-hover:scale-110 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-card/95 via-card/90 to-card/95" />
                  </div>

                  {/* Content */}
                  <div className="relative z-10 p-8">
                    {/* Icon and Header */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${tech.color} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                        <Icon className="w-8 h-8 text-white group-hover:rotate-[-3deg] transition-transform duration-300" strokeWidth={2.5} />
                      </div>
                      <h3 className="font-display text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {tech.category}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {tech.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {tech.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="px-3 py-1.5 text-sm font-medium rounded-full bg-secondary/80 backdrop-blur-sm text-foreground border border-border hover:border-primary hover:bg-primary/10 transition-all duration-200 cursor-default"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>

                    {/* Expertise Badge */}
                    <div className="pt-4 border-t border-border/50">
                      <div className="flex items-start gap-2">
                        <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${tech.color} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <p className="text-sm text-muted-foreground font-medium">{tech.expertise}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Certifications Section */}
        <div className={`mb-20 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Industry Certifications
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our team holds industry-recognized certifications from leading technology providers
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-card border border-border hover:border-primary transition-all duration-300 hover:shadow-lg flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xl font-bold">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">{cert.name}</h4>
                  <p className="text-sm text-muted-foreground">{cert.count}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className={`transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-accent p-8 md:p-12 text-center">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
            </div>

            <div className="relative z-10">
              <h3 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
                Always Evolving, Always Innovating
              </h3>
              <p className="text-white/90 text-lg mb-8 max-w-3xl mx-auto leading-relaxed">
                We continuously update our technology stack to stay ahead of industry trends and deliver the best solutions to our clients. Our team invests 100+ hours annually in learning new technologies and obtaining certifications.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <button className="px-8 py-4 bg-white text-foreground rounded-xl font-semibold hover:scale-105 transition-all duration-300 shadow-lg">
                  Explore Our Projects
                </button>
                <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-foreground transition-all duration-300">
                  Talk to Our Experts
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Technologies;
