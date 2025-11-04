import { useEffect, useRef, useState } from "react";
import { Quote, Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

const Testimonials = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CTO, TechCorp International",
      designation: "CTO, TechCorp International",
      src: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
      quote: "Dyota Infotech transformed our entire digital infrastructure. Their team's expertise in cloud migration and system optimization resulted in a 60% reduction in operational costs. The level of professionalism and technical knowledge is unmatched."
    },
    {
      name: "Michael Chen",
      role: "CEO, Global Retail Solutions",
      designation: "CEO, Global Retail Solutions",
      src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      quote: "Working with Dyota Infotech on our e-commerce platform was a game-changer. They delivered ahead of schedule and the solution exceeded our expectations. Our online sales tripled within the first quarter after launch."
    },
    {
      name: "Dr. Emily Rodriguez",
      role: "Director of Operations, HealthCare Plus Network",
      designation: "Director of Operations, HealthCare Plus Network",
      src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
      quote: "The healthcare management system developed by Dyota Infotech has revolutionized how we serve our patients. It's intuitive, secure, and has significantly improved our operational efficiency. Highly recommended!"
    },
    {
      name: "David Kumar",
      role: "VP of Engineering, FinanceFirst Corp",
      designation: "VP of Engineering, FinanceFirst Corp",
      src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
      quote: "Exceptional work on our financial analytics platform. The team understood our complex requirements and delivered a robust, scalable solution. Their ongoing support and expertise continue to add tremendous value."
    },
    {
      name: "Lisa Thompson",
      role: "Head of IT, Manufacturing Excellence Ltd",
      designation: "Head of IT, Manufacturing Excellence Ltd",
      src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face",
      quote: "The AI-driven supply chain solution from Dyota Infotech has transformed our operations. We've seen dramatic improvements in efficiency and cost savings. Their team's dedication to our success is remarkable."
    },
    {
      name: "James Anderson",
      role: "Founder & CEO, EduTech Innovations",
      designation: "Founder & CEO, EduTech Innovations",
      src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
      quote: "Our online learning platform has empowered thousands of students, thanks to Dyota Infotech's brilliant work. They created a scalable, feature-rich solution that continues to evolve with our needs. True partners in innovation!"
    }
  ];

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative py-20 px-4 bg-gradient-to-b from-secondary via-background to-secondary overflow-hidden"
    >
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Client Testimonials
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-8" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Don't just take our word for it—hear what our clients have to say
          </p>
        </div>

        {/* Animated Testimonials */}
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <AnimatedTestimonials testimonials={testimonials} autoplay={true} />
        </div>

        {/* Overall Stats */}
        <div className={`mt-16 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="font-display text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                98%
              </div>
              <div className="text-muted-foreground">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                500+
              </div>
              <div className="text-muted-foreground">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                95%
              </div>
              <div className="text-muted-foreground">Client Retention Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
