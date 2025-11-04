import { useEffect, useRef, useState } from "react";
import { ExternalLink, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Portfolio = () => {
  const [isVisible, setIsVisible] = useState(false);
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

  const projects = [
    {
      title: "E-Commerce Platform Transformation",
      client: "Global Retail Chain",
      industry: "Retail & E-Commerce",
      description: "Developed a comprehensive e-commerce platform handling 100K+ daily transactions with real-time inventory management, AI-powered recommendations, and seamless payment integration.",
      results: ["300% increase in online sales", "45% improvement in conversion rate", "99.9% uptime achieved"],
      technologies: ["React", "Node.js", "AWS", "MongoDB", "Stripe"]
    },
    {
      title: "Healthcare Management System",
      client: "Multi-Specialty Hospital Network",
      industry: "Healthcare",
      description: "Built an integrated healthcare management system connecting doctors, patients, and administrative staff. Features include appointment scheduling, electronic health records, and telemedicine capabilities.",
      results: ["70% reduction in paperwork", "50% faster patient processing", "Enhanced patient satisfaction"],
      technologies: ["Angular", "Python", "PostgreSQL", "Azure", "HIPAA Compliant"]
    },
    {
      title: "Financial Analytics Dashboard",
      client: "Investment Firm",
      industry: "Finance & Banking",
      description: "Created a real-time financial analytics platform providing comprehensive market insights, portfolio management, and risk assessment tools with advanced data visualization.",
      results: ["Real-time data processing", "40% faster decision making", "Advanced risk analytics"],
      technologies: ["Next.js", "Python", "TensorFlow", "AWS", "D3.js"]
    },
    {
      title: "Supply Chain Optimization",
      client: "Manufacturing Corporation",
      industry: "Manufacturing & Logistics",
      description: "Implemented an AI-driven supply chain management system optimizing inventory, predicting demand, and streamlining logistics operations across multiple warehouses.",
      results: ["35% reduction in inventory costs", "50% faster delivery times", "Improved demand forecasting"],
      technologies: ["Vue.js", "Java", "Machine Learning", "Google Cloud", "IoT Integration"]
    },
    {
      title: "EdTech Learning Platform",
      client: "Educational Institution",
      industry: "Education",
      description: "Developed a comprehensive online learning platform with live classes, interactive assignments, progress tracking, and AI-powered personalized learning paths for 50,000+ students.",
      results: ["90% student engagement rate", "Enhanced learning outcomes", "Scalable to 100K+ users"],
      technologies: ["React", "Node.js", "MongoDB", "WebRTC", "AWS"]
    },
    {
      title: "Smart City IoT Solution",
      client: "Municipal Government",
      industry: "Smart City & IoT",
      description: "Engineered a smart city infrastructure management system integrating traffic monitoring, waste management, energy optimization, and citizen services through IoT sensors and data analytics.",
      results: ["25% energy savings", "Improved traffic flow", "Enhanced citizen services"],
      technologies: ["IoT Platforms", "Python", "Azure IoT", "React", "Real-time Analytics"]
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="portfolio" 
      className="relative py-20 px-4 bg-gradient-to-b from-secondary via-background to-secondary overflow-hidden"
    >
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Success Stories
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-8" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real-world impact through innovative technology solutions
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={project.title}
              className={`group relative overflow-hidden bg-card border-border hover:border-primary transition-all duration-1000 delay-${index * 100} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} hover:shadow-2xl hover:shadow-primary/20`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-primary/20 text-primary mb-3">
                      {project.industry}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground font-medium">{project.client}</p>
                  </div>
                  <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                </div>

                <p className="text-muted-foreground leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="mb-6">
                  <h4 className="font-semibold text-foreground mb-3 flex items-center">
                    <ArrowRight className="w-4 h-4 mr-2 text-primary" />
                    Key Results
                  </h4>
                  <ul className="space-y-2">
                    {project.results.map((result) => (
                      <li key={result} className="text-sm text-muted-foreground flex items-start">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-1.5 mr-2 flex-shrink-0" />
                        {result}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-3 text-sm">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs font-medium rounded-md bg-secondary text-foreground border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className={`mt-12 text-center transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Button 
            size="lg"
            className="bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:scale-105"
          >
            View More Case Studies
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
