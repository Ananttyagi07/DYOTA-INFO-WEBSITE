import { useEffect, useState } from "react";
import { Building2, Users, Award, TrendingUp } from "lucide-react";

const CompanySummary = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const stats = [
    { icon: Building2, label: "Years of Excellence", value: "10+" },
    { icon: Users, label: "Happy Clients", value: "500+" },
    { icon: Award, label: "Projects Delivered", value: "1000+" },
    { icon: TrendingUp, label: "Success Rate", value: "98%" },
  ];

  const partners = [
    { name: "Microsoft", logo: "https://img.icons8.com/color/96/microsoft.png" },
    { name: "Google Cloud", logo: "https://img.icons8.com/color/96/google-cloud.png" },
    { name: "AWS", logo: "https://img.icons8.com/color/96/amazon-web-services.png" },
    { name: "IBM", logo: "https://img.icons8.com/color/96/ibm.png" },
    { name: "Oracle", logo: "https://img.icons8.com/color/96/oracle-logo.png" },
    { name: "SAP", logo: "https://img.icons8.com/color/96/sap.png" },
  ];

  return (
    <section className="relative py-20 px-4 bg-gradient-to-b from-secondary to-background overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Company Overview */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            About Dyota Infotech
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8">
            At Dyota Infotech, we're not just a technology company — we're your strategic partner
            in digital transformation. With over a decade of excellence, we've been empowering
            businesses worldwide with cutting-edge IT solutions that drive growth, efficiency, and innovation.
          </p>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Our expertise spans enterprise software development, cloud solutions, AI/ML integration,
            cybersecurity, and digital consulting. We combine technical excellence with business acumen
            to deliver solutions that create real value.
          </p>
        </div>

        {/* Stats Grid */}
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-6 mb-20 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-xl p-6 text-center hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group"
            >
              <stat.icon className="w-12 h-12 mx-auto mb-4 text-primary group-hover:scale-110 transition-transform duration-300" />
              <div className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Partner Companies */}
        <div
          className={`transition-all duration-1000 delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Our Technology Partners
          </h3>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            We collaborate with industry leaders to deliver world-class solutions
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-6 flex items-center justify-center hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:scale-105 group"
              >
                <div className="text-center">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="w-16 h-16 mx-auto mb-2 opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <p className="text-xs text-muted-foreground group-hover:text-primary transition-colors duration-300">
                    {partner.name}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-16 bg-card/50 border border-border rounded-2xl p-8 backdrop-blur-sm">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <h4 className="text-xl font-semibold text-primary mb-3">Global Reach</h4>
                <p className="text-muted-foreground">
                  Serving clients across 25+ countries with 24/7 support
                </p>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-primary mb-3">Certified Team</h4>
                <p className="text-muted-foreground">
                  100+ certified professionals with expertise in latest technologies
                </p>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-primary mb-3">Innovation First</h4>
                <p className="text-muted-foreground">
                  R&D investment of 15% annually in emerging technologies
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanySummary;
