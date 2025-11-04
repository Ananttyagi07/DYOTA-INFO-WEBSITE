import { X } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface ServiceDetailProps {
  service: {
    icon: LucideIcon;
    title: string;
    description: string;
    image: string;
    features: string[];
    detailedContent: {
      overview: string;
      benefits: string[];
      technologies: string[];
      process: string[];
      caseStudy?: string;
    };
  };
  onClose: () => void;
}

const ServiceDetail = ({ service, onClose }: ServiceDetailProps) => {
  const Icon = service.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-md p-4 overflow-y-auto">
      <div className="relative w-full max-w-6xl bg-card rounded-3xl shadow-2xl my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="sticky top-6 left-full ml-[-4rem] z-50 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110 shadow-lg"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Content */}
        <div className="overflow-hidden">
          {/* Hero Section with Image */}
          <div className="relative h-80 overflow-hidden">
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/80 to-transparent" />

            {/* Title Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                  <Icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                  {service.title}
                </h2>
              </div>
              <p className="text-lg text-muted-foreground max-w-3xl">
                {service.description}
              </p>
            </div>
          </div>

          {/* Content Sections */}
          <div className="p-8 space-y-12">
            {/* Overview */}
            <section>
              <h3 className="text-3xl font-bold text-foreground mb-4 flex items-center gap-3">
                <span className="w-2 h-8 bg-gradient-to-b from-primary to-accent rounded-full" />
                Overview
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {service.detailedContent.overview}
              </p>
            </section>

            {/* Key Benefits */}
            <section>
              <h3 className="text-3xl font-bold text-foreground mb-6 flex items-center gap-3">
                <span className="w-2 h-8 bg-gradient-to-b from-primary to-accent rounded-full" />
                Key Benefits
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {service.detailedContent.benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors duration-300"
                  >
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-primary-foreground text-xs font-bold">
                        {index + 1}
                      </span>
                    </div>
                    <p className="text-muted-foreground">{benefit}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Technologies & Tools */}
            <section>
              <h3 className="text-3xl font-bold text-foreground mb-6 flex items-center gap-3">
                <span className="w-2 h-8 bg-gradient-to-b from-primary to-accent rounded-full" />
                Technologies & Tools
              </h3>
              <div className="flex flex-wrap gap-3">
                {service.detailedContent.technologies.map((tech, index) => (
                  <div
                    key={index}
                    className="px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 text-foreground font-medium hover:scale-105 transition-transform duration-300"
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </section>

            {/* Our Process */}
            <section>
              <h3 className="text-3xl font-bold text-foreground mb-6 flex items-center gap-3">
                <span className="w-2 h-8 bg-gradient-to-b from-primary to-accent rounded-full" />
                Our Process
              </h3>
              <div className="space-y-4">
                {service.detailedContent.process.map((step, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-6 rounded-xl border border-border hover:border-primary transition-colors duration-300 group"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-primary-foreground text-lg font-bold">
                        {index + 1}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-lg pt-2">{step}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Case Study (if available) */}
            {service.detailedContent.caseStudy && (
              <section className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-8 border border-primary/20">
                <h3 className="text-3xl font-bold text-foreground mb-4 flex items-center gap-3">
                  <span className="w-2 h-8 bg-gradient-to-b from-primary to-accent rounded-full" />
                  Success Story
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {service.detailedContent.caseStudy}
                </p>
              </section>
            )}

            {/* CTA Section */}
            <section className="bg-gradient-to-r from-primary to-accent rounded-2xl p-8 text-center">
              <h3 className="text-3xl font-bold text-primary-foreground mb-4">
                Ready to Get Started?
              </h3>
              <p className="text-primary-foreground/90 text-lg mb-6 max-w-2xl mx-auto">
                Let's discuss how our {service.title} can transform your business and help you achieve your goals.
              </p>
              <button className="px-8 py-4 bg-background text-foreground rounded-xl font-semibold hover:scale-105 transition-transform duration-300 shadow-lg">
                Contact Us Today
              </button>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
