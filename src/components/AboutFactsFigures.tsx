import { useEffect, useState } from "react";
import { CheckCircle2, Award, Shield, TrendingUp } from "lucide-react";

const AboutFactsFigures = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const facts = [
    { label: "Projects Delivered", value: "1000+", icon: CheckCircle2 },
    { label: "Team of Innovators", value: "300+", icon: Award },
    { label: "Our Clients", value: "500+", icon: TrendingUp },
    { label: "Countries", value: "25+", icon: Shield },
    { label: "Industries Served", value: "15+", icon: Award }
  ];

  const certifications = [
    {
      name: "ISO 9001:2015",
      description: "Quality Management Systems",
      badge: "🏆"
    },
    {
      name: "ISO/IEC 27001:2022",
      description: "Information Security Management",
      badge: "🔐"
    },
    {
      name: "Microsoft Partner",
      description: "Gold Certified Partner",
      badge: "💎"
    },
    {
      name: "AWS Partner",
      description: "Advanced Consulting Partner",
      badge: "☁️"
    }
  ];

  return (
    <section className="relative py-20 px-4 bg-gradient-to-b from-background to-secondary overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Facts & Figures Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            FACTS & FIGURES
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            We envisage to build better products and offer high-end services, inventing disruptive business
            models to provide strategic business advantage. Check our important facts & figures.
          </p>
        </div>

        {/* Stats Grid */}
        <div
          className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-20 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {facts.map((fact, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-card to-card/50 border border-border rounded-xl p-8 text-center hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group"
            >
              <fact.icon className="w-12 h-12 mx-auto mb-4 text-primary group-hover:scale-110 transition-transform duration-300" />
              <div className="text-4xl md:text-5xl font-bold text-primary mb-3 group-hover:scale-110 transition-transform duration-300">
                {fact.value}
              </div>
              <div className="text-sm font-semibold text-foreground">{fact.label}</div>
            </div>
          ))}
        </div>

        {/* Certifications Section */}
        <div
          className={`transition-all duration-1000 delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Our Certifications & Recognitions
          </h3>
          <p className="text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
            We are an ISO 9001:2015 and ISO/IEC 27001:2022 Certified Company, delivering excellence through our services.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-8 text-center hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group"
              >
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {cert.badge}
                </div>
                <h4 className="text-xl font-bold text-foreground mb-2">{cert.name}</h4>
                <p className="text-sm text-muted-foreground">{cert.description}</p>
              </div>
            ))}
          </div>

          {/* Vision Statement */}
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-2xl p-8 md:p-12">
            <div className="text-center">
              <Shield className="w-16 h-16 mx-auto mb-6 text-primary" />
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Commitment to Excellence
              </h3>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-6">
                Our certifications reflect our unwavering commitment to quality, security, and continuous
                improvement. We adhere to international standards to ensure that every project we deliver
                meets the highest benchmarks of excellence.
              </p>
              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">100%</div>
                  <div className="text-sm text-muted-foreground">Quality Assurance</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                  <div className="text-sm text-muted-foreground">Support Available</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">ISO</div>
                  <div className="text-sm text-muted-foreground">Certified Standards</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Stats */}
        <div
          className={`mt-16 grid md:grid-cols-4 gap-6 transition-all duration-1000 delay-600 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="bg-card border border-border rounded-xl p-6 text-center hover:border-primary transition-all duration-300">
            <div className="text-3xl font-bold text-primary mb-2">98%</div>
            <div className="text-sm text-muted-foreground">Client Satisfaction Rate</div>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 text-center hover:border-primary transition-all duration-300">
            <div className="text-3xl font-bold text-primary mb-2">50K+</div>
            <div className="text-sm text-muted-foreground">Devices Supported</div>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 text-center hover:border-primary transition-all duration-300">
            <div className="text-3xl font-bold text-primary mb-2">20+</div>
            <div className="text-sm text-muted-foreground">Strategic Alliances</div>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 text-center hover:border-primary transition-all duration-300">
            <div className="text-3xl font-bold text-primary mb-2">15+</div>
            <div className="text-sm text-muted-foreground">Years of Excellence</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutFactsFigures;
