import { X } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface SolutionDetailProps {
  solution: {
    icon: LucideIcon;
    title: string;
    description: string;
    features: string[];
    gradient: string;
    image: string;
  };
  onClose: () => void;
}

const SolutionDetail = ({ solution, onClose }: SolutionDetailProps) => {
  const Icon = solution.icon;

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
              src={solution.image}
              alt={solution.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/80 to-transparent" />

            {/* Title Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${solution.gradient} flex items-center justify-center shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                  {solution.title}
                </h2>
              </div>
              <p className="text-lg text-muted-foreground max-w-3xl">
                {solution.description}
              </p>
            </div>
          </div>

          {/* Content Sections */}
          <div className="p-8 space-y-12">
            {/* Key Features */}
            <section>
              <h3 className="text-3xl font-bold text-foreground mb-6 flex items-center gap-3">
                <span className="w-2 h-8 bg-gradient-to-b from-primary to-accent rounded-full" />
                Key Features
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {solution.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors duration-300"
                  >
                    <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${solution.gradient} flex items-center justify-center flex-shrink-0 mt-1`}>
                      <span className="text-white text-xs font-bold">
                        {index + 1}
                      </span>
                    </div>
                    <p className="text-muted-foreground">{feature}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Overview */}
            <section>
              <h3 className="text-3xl font-bold text-foreground mb-4 flex items-center gap-3">
                <span className="w-2 h-8 bg-gradient-to-b from-primary to-accent rounded-full" />
                Overview
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {solution.description}
              </p>
            </section>

            {/* Why Choose This Solution */}
            <section className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-8 border border-primary/20">
              <h3 className="text-3xl font-bold text-foreground mb-4 flex items-center gap-3">
                <span className="w-2 h-8 bg-gradient-to-b from-primary to-accent rounded-full" />
                Why Choose This Solution?
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${solution.gradient} flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Expert Implementation</h4>
                      <p className="text-sm text-muted-foreground">Industry-leading expertise with proven track record</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${solution.gradient} flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">24/7 Support</h4>
                      <p className="text-sm text-muted-foreground">Round-the-clock monitoring and assistance</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${solution.gradient} flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Scalable Architecture</h4>
                      <p className="text-sm text-muted-foreground">Solutions that grow with your business</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${solution.gradient} flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Cost Effective</h4>
                      <p className="text-sm text-muted-foreground">Optimized solutions for maximum ROI</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* CTA Section */}
            <section className={`bg-gradient-to-r ${solution.gradient} rounded-2xl p-8 text-center`}>
              <h3 className="text-3xl font-bold text-white mb-4">
                Ready to Get Started?
              </h3>
              <p className="text-white/90 text-lg mb-6 max-w-2xl mx-auto">
                Let's discuss how our {solution.title} can transform your business and help you achieve your goals.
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

export default SolutionDetail;
