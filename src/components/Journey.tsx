import { useState, useEffect, useRef } from "react";
import { Timeline } from "@/components/ui/timeline";
import { Rocket, Target, Award, TrendingUp, Globe, Users } from "lucide-react";

const Journey = () => {
  const [scrollY, setScrollY] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const scrollProgress = -rect.top / (rect.height - window.innerHeight);
        setScrollY(Math.max(0, Math.min(1, scrollProgress)));
      }
    };

    const scrollContainer = document.querySelector('.h-screen.overflow-y-auto');
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll);
      return () => scrollContainer.removeEventListener('scroll', handleScroll);
    }
  }, []);
  const data = [
    {
      title: "2020",
      content: (
        <div>
          <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">
            Foundation & Vision
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Dyota Infotech was founded with a bold vision to transform how businesses leverage technology. Starting with a small but passionate team, we set out to redefine innovation in the IT industry.
          </p>
          <div className="space-y-2">
            {["Established core team", "First 10 clients onboarded", "Developed company vision"].map((achievement) => (
              <div key={achievement} className="flex items-center">
                <span className="inline-block w-2 h-2 rounded-full bg-primary mr-2" />
                <span className="text-sm text-muted-foreground">{achievement}</span>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: "2021",
      content: (
        <div>
          <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">
            Expansion & Growth
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Rapid expansion across multiple sectors. We doubled our team size and expanded our service offerings to include comprehensive IT consulting and staff augmentation.
          </p>
          <div className="space-y-2">
            {["50+ projects delivered", "Team grew to 30+ professionals", "Opened second office"].map((achievement) => (
              <div key={achievement} className="flex items-center">
                <span className="inline-block w-2 h-2 rounded-full bg-primary mr-2" />
                <span className="text-sm text-muted-foreground">{achievement}</span>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: "2022",
      content: (
        <div>
          <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">
            Recognition & Excellence
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Received industry recognition for our innovative solutions and commitment to client success. Launched our flagship training programs for IT skill upgradation.
          </p>
          <div className="space-y-2">
            {["Won 'Best IT Solutions Provider' award", "100+ successful projects", "Launched training academy"].map((achievement) => (
              <div key={achievement} className="flex items-center">
                <span className="inline-block w-2 h-2 rounded-full bg-primary mr-2" />
                <span className="text-sm text-muted-foreground">{achievement}</span>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: "2023",
      content: (
        <div>
          <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">
            Digital Innovation
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Pioneered cutting-edge solutions in cloud computing, AI integration, and digital transformation. Became a trusted partner for enterprises across multiple industries.
          </p>
          <div className="space-y-2">
            {["200+ enterprise clients", "Global reach established", "AI/ML solutions launched"].map((achievement) => (
              <div key={achievement} className="flex items-center">
                <span className="inline-block w-2 h-2 rounded-full bg-primary mr-2" />
                <span className="text-sm text-muted-foreground">{achievement}</span>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: "2024",
      content: (
        <div>
          <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">
            Global Presence
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Established international partnerships and expanded our global footprint. Strengthened our position as a leader in innovative IT solutions and digital transformation.
          </p>
          <div className="space-y-2">
            {["International partnerships", "500+ projects completed", "Multiple technology awards"].map((achievement) => (
              <div key={achievement} className="flex items-center">
                <span className="inline-block w-2 h-2 rounded-full bg-primary mr-2" />
                <span className="text-sm text-muted-foreground">{achievement}</span>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: "2025",
      content: (
        <div>
          <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">
            Future Forward
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Continuing to push boundaries with emerging technologies. Focused on sustainability, AI-driven solutions, and empowering the next generation of IT professionals.
          </p>
          <div className="space-y-2">
            {["Sustainable tech initiatives", "Advanced AI solutions", "1000+ trained professionals"].map((achievement) => (
              <div key={achievement} className="flex items-center">
                <span className="inline-block w-2 h-2 rounded-full bg-primary mr-2" />
                <span className="text-sm text-muted-foreground">{achievement}</span>
              </div>
            ))}
          </div>
        </div>
      ),
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="relative py-20 px-4 bg-gradient-to-b from-background via-secondary to-background overflow-hidden"
    >
      {/* Parallax Background Elements */}
      <div
        className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl transition-transform duration-300"
        style={{
          transform: `translate(${scrollY * 100}px, ${scrollY * -50}px) scale(${1 + scrollY * 0.3})`
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl transition-transform duration-300"
        style={{
          transform: `translate(${scrollY * -100}px, ${scrollY * 50}px) scale(${1 + scrollY * 0.3})`
        }}
      />

      {/* Floating Icons with Parallax */}
      <div className="absolute inset-0 pointer-events-none">
        <Rocket
          className="absolute top-20 left-[10%] w-12 h-12 text-primary/20 transition-all duration-500"
          style={{
            transform: `translateY(${scrollY * -120}px) rotate(${scrollY * 45}deg)`,
            opacity: 0.2 + scrollY * 0.3
          }}
        />
        <Target
          className="absolute top-40 right-[15%] w-16 h-16 text-accent/20 transition-all duration-500"
          style={{
            transform: `translateY(${scrollY * 80}px) rotate(${scrollY * -30}deg)`,
            opacity: 0.2 + scrollY * 0.3
          }}
        />
        <Award
          className="absolute bottom-60 left-[20%] w-14 h-14 text-primary/20 transition-all duration-500"
          style={{
            transform: `translateY(${scrollY * -100}px) scale(${1 + scrollY * 0.5})`,
            opacity: 0.2 + scrollY * 0.3
          }}
        />
        <TrendingUp
          className="absolute bottom-40 right-[25%] w-12 h-12 text-accent/20 transition-all duration-500"
          style={{
            transform: `translateY(${scrollY * 90}px) rotate(${scrollY * 20}deg)`,
            opacity: 0.2 + scrollY * 0.3
          }}
        />
        <Globe
          className="absolute top-60 left-[30%] w-16 h-16 text-primary/20 transition-all duration-500"
          style={{
            transform: `translateY(${scrollY * -60}px) rotate(${scrollY * 360}deg)`,
            opacity: 0.2 + scrollY * 0.3
          }}
        />
        <Users
          className="absolute top-96 right-[20%] w-14 h-14 text-accent/20 transition-all duration-500"
          style={{
            transform: `translateY(${scrollY * 70}px) scale(${1 - scrollY * 0.3})`,
            opacity: 0.2 + scrollY * 0.3
          }}
        />
      </div>

      {/* Animated Grid Background */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          transform: `translateY(${scrollY * 50}px)`,
          backgroundImage: `linear-gradient(hsl(var(--primary) / 0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary) / 0.3) 1px, transparent 1px)`,
          backgroundSize: '100px 100px'
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div
          className="text-center mb-20 transition-all duration-700"
          style={{
            transform: `translateY(${scrollY * -30}px)`,
            opacity: 1 - scrollY * 0.5
          }}
        >
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Our Journey
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-8" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From humble beginnings to global innovation leadership - discover the milestones that shaped Dyota Infotech
          </p>
        </div>

        <div
          className="transition-transform duration-500"
          style={{
            transform: `scale(${0.95 + scrollY * 0.05})`
          }}
        >
          <Timeline data={data} />
        </div>
      </div>
    </section>
  );
};

export default Journey;
