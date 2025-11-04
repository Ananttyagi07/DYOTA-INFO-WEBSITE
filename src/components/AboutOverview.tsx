import { useEffect, useState } from "react";
import { Building2, Globe, Target, TrendingUp } from "lucide-react";

const AboutOverview = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const highlights = [
    {
      icon: Building2,
      title: "Established Excellence",
      description: "Since 2015, delivering cutting-edge IT solutions across diverse industries"
    },
    {
      icon: Globe,
      title: "Global Presence",
      description: "Serving clients across 25+ countries with 24/7 support and dedicated teams"
    },
    {
      icon: Target,
      title: "Customer-Centric",
      description: "Every solution tailored to drive measurable business outcomes and ROI"
    },
    {
      icon: TrendingUp,
      title: "Consistent Growth",
      description: "25-30% YoY growth driven by innovation and client satisfaction"
    }
  ];

  const metrics = [
    { label: "Happy Clients", value: "500+", description: "Fortune 500 and SMEs worldwide" },
    { label: "Professional Team", value: "300+", description: "Certified and experienced engineers" },
    { label: "Projects Delivered", value: "1000+", description: "Successful implementations" },
    { label: "Revenue Growth", value: "30%", description: "Year-over-year expansion" },
    { label: "Countries Served", value: "25+", description: "Global footprint" },
    { label: "Technology Partners", value: "20+", description: "Strategic alliances" }
  ];

  return (
    <section className="relative py-20 px-4 bg-gradient-to-b from-background to-secondary overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Welcome Section */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            About Us
          </h2>
          <h3 className="text-3xl md:text-4xl font-semibold text-foreground mb-8">
            Welcome To DYOTA INFOTECH
          </h3>

          <div className="max-w-5xl mx-auto space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              DYOTA INFOTECH is a leading IT Infrastructure and Solutions Company that empowers enterprises
              across industries with a global presence, providing innovative services across multiple countries.
            </p>

            <p>
              As an IT services and digital transformation partner, DYOTA INFOTECH brings extensive domain
              and technology expertise to drive competitive differentiation with measurable business outcomes.
              Our solutions are designed to transform the way businesses operate in the digital age.
            </p>

            <p>
              Since our inception in 2015, DYOTA INFOTECH has championed a customer-centric approach and
              leverages all delivery models—from infrastructure support to seamless integration and deployment.
              We pride ourselves on being more than a vendor; we are your strategic technology partner.
            </p>

            <p>
              Working with over 500 clients and supported by a team of 300+ certified engineers spread
              across India and 25+ countries, DYOTA INFOTECH's innovative approach and unwavering client
              focus have driven consistent 25-30% year-over-year growth.
            </p>

            <p className="text-primary font-semibold text-xl">
              DYOTA INFOTECH is ISO 9001:2015 and ISO/IEC 27001:2022 Certified.
            </p>
          </div>
        </div>

        {/* Highlights Grid */}
        <div
          className={`grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group"
            >
              <highlight.icon className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
              <h4 className="text-lg font-semibold text-foreground mb-2">{highlight.title}</h4>
              <p className="text-sm text-muted-foreground">{highlight.description}</p>
            </div>
          ))}
        </div>

        {/* Our Growth Section */}
        <div
          className={`transition-all duration-1000 delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Growth, Your Trust—Numbers That Matter
            </h3>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our journey is defined by the trust our clients place in us and the results we deliver
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {metrics.map((metric, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-card to-card/50 border border-border rounded-xl p-6 text-center hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group"
              >
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform duration-300">
                  {metric.value}
                </div>
                <div className="text-sm font-semibold text-foreground mb-1">{metric.label}</div>
                <div className="text-xs text-muted-foreground">{metric.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutOverview;
