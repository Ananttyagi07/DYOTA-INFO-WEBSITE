import { useEffect, useState } from "react";
import { Linkedin, Award, Code, Users } from "lucide-react";

const AboutTeam = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const teamMembers = [
    {
      name: "Rajesh Kumar",
      role: "Global Sales Head",
      title: "Sr. Technology Leader",
      experience: "20+ years of experience",
      description: "Strategic technology sales and business development expert",
      icon: Users
    },
    {
      name: "Priya Sharma",
      role: "Global Service Head",
      title: "Technology Certified IT Architect",
      experience: "18+ years of experience",
      description: "Enterprise architecture and cloud solutions specialist",
      icon: Award
    },
    {
      name: "Dr. Amit Verma",
      role: "Chief Technology Officer",
      title: "BTech, MTech, PhD",
      experience: "22+ years of experience",
      description: "Technology innovation and R&D leadership",
      icon: Code
    },
    {
      name: "Vikram Singh",
      role: "Global Software Head",
      title: "IIT, Software Development Architect",
      experience: "15+ years of experience",
      description: "Full-stack development and agile transformation expert",
      icon: Code
    }
  ];

  return (
    <section className="relative py-20 px-4 bg-gradient-to-b from-secondary to-background overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Team Introduction */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Our Team
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            At DYOTA INFOTECH, our technical team is the backbone of our comprehensive IT solutions. We are a
            diverse group of highly skilled professionals with deep expertise in various areas of IT, committed
            to delivering cutting-edge, practical solutions to help organizations stay competitive in today's
            digital world.
          </p>
        </div>

        {/* Team Description */}
        <div
          className={`max-w-5xl mx-auto mb-16 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="bg-card/50 border border-border rounded-2xl p-8 backdrop-blur-sm">
            <p className="text-muted-foreground leading-relaxed mb-6">
              Our team consists of industry-certified professionals with years of hands-on experience in the IT
              sector. Each member brings specialized knowledge across multiple domains, ensuring that our
              solutions are not only theoretical but also highly applicable to real-world business challenges.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We understand that a skilled workforce is key to a company's growth and innovation. Through our
              dedicated technical team, we aim to deliver solutions that not only enhance technical capabilities
              but also drive long-term business success.
            </p>
          </div>
        </div>

        {/* Leadership Team Grid */}
        <div
          className={`grid md:grid-cols-2 gap-8 transition-all duration-1000 delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-card to-card/50 border border-border rounded-xl p-8 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group"
            >
              <div className="flex items-start gap-6">
                {/* Icon */}
                <div className="bg-primary/10 p-4 rounded-xl group-hover:bg-primary/20 transition-colors duration-300">
                  <member.icon className="w-8 h-8 text-primary" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-foreground mb-1">{member.name}</h3>
                  <p className="text-primary font-semibold mb-2">{member.role}</p>
                  <p className="text-sm text-muted-foreground mb-2">{member.title}</p>
                  <p className="text-sm text-accent font-medium mb-3">{member.experience}</p>
                  <p className="text-muted-foreground">{member.description}</p>

                  {/* LinkedIn Icon */}
                  <div className="mt-4">
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors duration-300"
                    >
                      <Linkedin className="w-5 h-5" />
                      <span className="text-sm">Connect on LinkedIn</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Team Info */}
        <div
          className={`mt-16 grid md:grid-cols-3 gap-6 transition-all duration-1000 delay-600 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="bg-card border border-border rounded-xl p-6 text-center hover:border-primary transition-all duration-300">
            <div className="text-4xl font-bold text-primary mb-2">300+</div>
            <div className="text-foreground font-semibold mb-1">Team Members</div>
            <div className="text-sm text-muted-foreground">Across global offices</div>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 text-center hover:border-primary transition-all duration-300">
            <div className="text-4xl font-bold text-primary mb-2">50+</div>
            <div className="text-foreground font-semibold mb-1">Certifications</div>
            <div className="text-sm text-muted-foreground">Industry-recognized credentials</div>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 text-center hover:border-primary transition-all duration-300">
            <div className="text-4xl font-bold text-primary mb-2">15+</div>
            <div className="text-foreground font-semibold mb-1">Technology Domains</div>
            <div className="text-sm text-muted-foreground">Areas of expertise</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTeam;
