import { useEffect, useRef, useState } from "react";
import { Code2, Lightbulb, Users, Rocket } from "lucide-react";
import AboutOverview from "./AboutOverview";
import AboutTeam from "./AboutTeam";
import AboutFactsFigures from "./AboutFactsFigures";

const About = () => {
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

  const values = [
    { icon: Code2, title: "Innovation", description: "Pushing boundaries with cutting-edge solutions" },
    { icon: Lightbulb, title: "Creativity", description: "Transforming ideas into digital reality" },
    { icon: Users, title: "Collaboration", description: "Building partnerships that last" },
    { icon: Rocket, title: "Growth", description: "Scaling businesses to new heights" },
  ];

  return (
    <>
      <section
        ref={sectionRef}
        id="about"
        className="relative flex items-center py-20 px-4 bg-gradient-to-b from-secondary to-background overflow-hidden"
      >
        {/* Background decoration */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              About Dyota Infotech
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-8" />
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className={`space-y-6 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <h3 className="text-3xl font-bold text-foreground">Our Vision</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                At Dyota Infotech Pvt. Ltd., we believe technology isn't just about code — it's about creating meaningful digital experiences that transform businesses.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Founded with a vision to redefine innovation in IT, Dyota Infotech stands at the forefront of software and web development, helping organizations bridge the gap between what they have and what they aspire to become.
              </p>
            </div>

            <div className={`space-y-6 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <h3 className="text-3xl font-bold text-foreground">Our Approach</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our team of passionate technologists, consultants, and developers brings together creativity, expertise, and futuristic thinking to deliver solutions that are smart, scalable, and human-centered.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Whether it's designing enterprise software, optimizing IT infrastructure, or upskilling teams for tomorrow's challenges — Dyota Infotech is your trusted innovation partner.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className={`relative group transition-all duration-1000 delay-${(index + 1) * 200} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                >
                  <div className="p-6 rounded-xl bg-card border border-border hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 h-full">
                    <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <h4 className="text-xl font-bold text-foreground mb-2">{value.title}</h4>
                    <p className="text-muted-foreground">{value.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional About Pages */}
      <AboutOverview />
      <AboutTeam />
      <AboutFactsFigures />
    </>
  );
};

export default About;
