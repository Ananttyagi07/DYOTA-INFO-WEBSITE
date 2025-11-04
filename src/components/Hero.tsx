import { useEffect, useState } from "react";
import dyotaLogo from "@/assets/dyota-logo.png";
import { Button } from "@/components/ui/button";
import { ContainerTextFlip } from "@/components/ui/container-text-flip";
import CompanySummary from "@/components/CompanySummary";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <>
      <section id="home" className="relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-secondary py-20 min-h-screen">
        {/* Animated background grid */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(hsl(var(--primary) / 0.1) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary) / 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>

        {/* Glowing orbs */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-glow-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-glow-pulse" style={{ animationDelay: '1s' }} />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <img
              src={dyotaLogo}
              alt="Dyota Infotech Logo"
              className="mx-auto mb-8 w-64 md:w-80 lg:w-96 drop-shadow-2xl animate-scale-in"
            />

            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient-shift bg-[length:200%_auto]" style={{ textShadow: '0 0 8px hsl(var(--primary) / 0.3)' }}>
              DYOTA INFOTECH
            </h1>

            <div className="flex flex-col items-center mb-8 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <p className="font-display text-2xl md:text-3xl lg:text-4xl text-accent font-medium mb-4">
                Global IT Solution
              </p>
              <ContainerTextFlip
                words={["Innovative", "Scalable", "Secure", "Future-Ready"]}
                interval={2500}
                className="text-3xl md:text-5xl lg:text-6xl"
              />
            </div>

            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed animate-fade-in" style={{ animationDelay: '0.5s' }}>
              Technology isn't just about code — it's about creating meaningful digital experiences that transform businesses.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.7s' }}>
              <Button
                size="lg"
                className="relative bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:scale-105 text-lg px-8 py-6 group overflow-hidden"
              >
                <span className="relative z-10">Our Services</span>
                <span className="absolute inset-0 bg-gradient-to-r from-accent to-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="relative border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground shadow-lg transition-all duration-300 hover:scale-105 text-lg px-8 py-6 group overflow-hidden"
              >
                <span className="relative z-10">Get in Touch</span>
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-primary to-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Company Summary Section */}
      <CompanySummary />
    </>
  );
};

export default Hero;
