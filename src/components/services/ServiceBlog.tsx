import { X, ArrowLeft, CheckCircle2, Lightbulb, Target, TrendingUp } from "lucide-react";
import { LucideIcon } from "lucide-react";
import { useEffect } from "react";

interface ServiceBlogProps {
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

const ServiceBlog = ({ service, onClose }: ServiceBlogProps) => {
  const Icon = service.icon;

  useEffect(() => {
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      {/* Modal Container */}
      <div className="relative w-full max-w-6xl bg-background rounded-3xl shadow-2xl my-8 max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-xl border-b border-border rounded-t-3xl">
          <div className="px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Services</span>
          </button>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Scrollable Content Area */}
      <div className="overflow-y-auto flex-1">
        {/* Hero Section */}
        <div className="relative h-[50vh] min-h-[300px] overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 right-0">
          <div className="px-4 sm:px-6 lg:px-8 pb-8">
            <div className="flex items-center gap-4 mb-6">
              <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-2xl`}>
                <Icon className="w-10 h-10 text-white" />
              </div>
              <div>
                <div className="text-sm text-primary font-semibold mb-2">OUR SERVICES</div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                  {service.title}
                </h1>
              </div>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {service.description}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <article className="px-4 sm:px-6 lg:px-8 py-12">
        {/* Overview Section */}
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
              <Lightbulb className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Overview</h2>
          </div>
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-muted-foreground leading-relaxed">
              {service.detailedContent.overview}
            </p>
          </div>
        </section>

        {/* Key Benefits Section */}
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Key Benefits</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {service.detailedContent.benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border hover:border-primary hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                </div>
                <p className="text-muted-foreground leading-relaxed">{benefit}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Technologies Section */}
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Technologies & Tools</h2>
          </div>
          <div className="flex flex-wrap gap-4">
            {service.detailedContent.technologies.map((tech, index) => (
              <div
                key={index}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 text-foreground font-medium hover:scale-105 hover:shadow-lg transition-all duration-300"
              >
                {tech}
              </div>
            ))}
          </div>
        </section>

        {/* Our Process Section */}
        <section className="mb-20">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Process</h2>
            <p className="text-lg text-muted-foreground">
              We follow a systematic approach to ensure successful project delivery
            </p>
          </div>
          <div className="space-y-6">
            {service.detailedContent.process.map((step, index) => (
              <div
                key={index}
                className="relative pl-20 pb-8 border-l-2 border-border last:border-l-0 last:pb-0"
              >
                <div className="absolute left-0 -translate-x-1/2 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                  <span className="text-white text-xl font-bold">{index + 1}</span>
                </div>
                <div className="bg-card border border-border rounded-2xl p-6 hover:border-primary hover:shadow-lg transition-all duration-300">
                  <p className="text-lg text-muted-foreground leading-relaxed">{step}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Case Study Section */}
        {service.detailedContent.caseStudy && (
          <section className="mb-20">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/10 via-accent/10 to-primary/5 border border-primary/20 p-8 md:p-12">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />

              <div className="relative z-10">
                <div className="inline-block px-4 py-2 rounded-full bg-primary/20 text-primary font-semibold mb-6">
                  SUCCESS STORY
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Real-World Impact
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {service.detailedContent.caseStudy}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-accent p-8 md:p-12 text-center">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Transform Your Business?
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Let's discuss how our {service.title} services can help you achieve your goals and drive success.
            </p>
            <button className="px-8 py-4 bg-white text-foreground rounded-xl font-semibold hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl">
              Get Started Today
            </button>
          </div>
        </section>
      </article>
      </div>
      </div>
    </div>
  );
};

export default ServiceBlog;
