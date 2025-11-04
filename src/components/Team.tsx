import { useEffect, useRef, useState } from "react";
import { Heart, Coffee, Zap, Star } from "lucide-react";

const Team = () => {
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

  const stats = [
    { number: "100+", label: "Team Members", icon: Star },
    { number: "15+", label: "Countries", icon: Zap },
    { number: "10K+", label: "Coffee Cups", icon: Coffee },
    { number: "500+", label: "Happy Clients", icon: Heart }
  ];

  const values = [
    {
      title: "Innovation First",
      description: "We encourage creative thinking and embrace new technologies. Our team is empowered to experiment, learn, and push boundaries in everything we do."
    },
    {
      title: "Collaborative Culture",
      description: "Teamwork is at our core. We believe the best solutions come from diverse perspectives working together towards a common goal."
    },
    {
      title: "Continuous Learning",
      description: "The tech landscape evolves rapidly, and so do we. We invest in our team's growth through training, certifications, and knowledge sharing."
    },
    {
      title: "Work-Life Balance",
      description: "We understand that great work comes from happy people. Flexible schedules, remote options, and wellness programs support our team's well-being."
    },
    {
      title: "Client-Centric Approach",
      description: "Every team member is committed to delivering exceptional value. We don't just build software—we build lasting partnerships."
    },
    {
      title: "Diversity & Inclusion",
      description: "We celebrate differences and create an environment where everyone feels valued, respected, and empowered to contribute their best work."
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="team" 
      className="relative py-20 px-4 bg-gradient-to-b from-background to-secondary overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Our Team & Culture
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-8" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Passionate technologists, creative thinkers, and problem solvers united by a common mission
          </p>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className={`text-center p-8 rounded-2xl bg-card border border-border hover:border-primary transition-all duration-1000 delay-${index * 100} ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'} hover:shadow-lg hover:shadow-primary/20`}
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <div className="font-display text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground font-medium">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Culture & Values */}
        <div className={`mb-16 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
            What Makes Us Different
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <div
                key={value.title}
                className={`p-6 rounded-xl bg-card border border-border hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 delay-${(index + 1) * 100}`}
              >
                <h4 className="font-display text-xl font-bold text-foreground mb-3">{value.title}</h4>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Join Us CTA */}
        <div className={`text-center transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-4xl mx-auto p-8 rounded-2xl bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-primary/20">
            <h3 className="font-display text-3xl font-bold text-foreground mb-4">
              Join Our Growing Team
            </h3>
            <p className="text-lg text-muted-foreground mb-6">
              We're always looking for talented, passionate individuals who want to make a difference. Explore career opportunities at Dyota Infotech.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-3 text-lg font-semibold text-primary-foreground bg-gradient-to-r from-primary to-accent rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:scale-105"
              >
                View Open Positions
              </a>
              <a 
                href="#about"
                className="inline-flex items-center justify-center px-8 py-3 text-lg font-semibold text-primary border-2 border-primary rounded-lg hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-105"
              >
                Learn More About Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
