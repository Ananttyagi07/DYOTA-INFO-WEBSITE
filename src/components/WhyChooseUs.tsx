import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Shield, Zap, Trophy } from "lucide-react";

const WhyChooseUs = () => {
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

  const reasons = [
    {
      icon: CheckCircle2,
      title: "Proven Expertise",
      description: "Years of experience delivering innovative solutions across diverse industries",
      stat: "100+",
      statLabel: "Projects Delivered"
    },
    {
      icon: Shield,
      title: "Reliable & Secure",
      description: "Enterprise-grade security and reliability you can trust for your business",
      stat: "99.9%",
      statLabel: "Uptime Guarantee"
    },
    {
      icon: Zap,
      title: "Fast Delivery",
      description: "Agile methodologies ensuring rapid deployment without compromising quality",
      stat: "50%",
      statLabel: "Faster Time-to-Market"
    },
    {
      icon: Trophy,
      title: "Excellence Driven",
      description: "Committed to exceeding expectations with every project we undertake",
      stat: "95%",
      statLabel: "Client Satisfaction"
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="why-choose-us" 
      className="relative flex items-center py-20 px-4 bg-gradient-to-br from-background via-secondary to-background overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Why Choose Dyota Infotech
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-8" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your trusted partner for digital transformation and innovation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className={`relative group transition-all duration-1000 delay-${(index + 1) * 150} ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
              >
                <div className="p-8 rounded-2xl bg-card border border-border hover:border-primary transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 h-full flex flex-col">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-foreground mb-3">{reason.title}</h3>
                  <p className="text-muted-foreground mb-6 flex-grow leading-relaxed">{reason.description}</p>
                  
                  <div className="mt-auto">
                    <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-1">
                      {reason.stat}
                    </div>
                    <div className="text-sm text-muted-foreground">{reason.statLabel}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className={`mt-20 text-center transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-4xl mx-auto p-8 rounded-2xl bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-primary/20">
            <h3 className="text-3xl font-bold text-foreground mb-4">
              Ready to Transform Your Business?
            </h3>
            <p className="text-lg text-muted-foreground mb-6">
              Join hundreds of satisfied clients who trust Dyota Infotech for their digital journey
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-3 text-lg font-semibold text-primary-foreground bg-gradient-to-r from-primary to-accent rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:scale-105"
              >
                Start Your Project
              </a>
              <a 
                href="#services"
                className="inline-flex items-center justify-center px-8 py-3 text-lg font-semibold text-primary border-2 border-primary rounded-lg hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-105"
              >
                Explore Services
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
