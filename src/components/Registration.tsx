import { useState } from "react";
import { UserPlus, Handshake, FileText, Building2 } from "lucide-react";
import OnlineRegistrationForm from "./registration/OnlineRegistrationForm";
import PartnerRegistrationForm from "./registration/PartnerRegistrationForm";

const Registration = () => {
  const [selectedForm, setSelectedForm] = useState<"online" | "partner" | null>(null);

  if (selectedForm === "online") {
    return <OnlineRegistrationForm onClose={() => setSelectedForm(null)} />;
  }

  if (selectedForm === "partner") {
    return <PartnerRegistrationForm onClose={() => setSelectedForm(null)} />;
  }

  return (
    <section
      id="registration"
      className="relative py-20 px-4 bg-gradient-to-b from-background via-secondary to-background overflow-hidden min-h-screen flex items-center"
    >
      {/* Background decoration */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Registration
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-8" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose your registration type and take the first step towards success
          </p>
        </div>

        {/* Registration Options */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Online Registration Card */}
          <div
            onClick={() => setSelectedForm("online")}
            className="group relative overflow-hidden bg-card border border-border rounded-3xl p-8 hover:border-primary transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:scale-105 cursor-pointer"
          >
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="relative z-10">
              {/* Icon */}
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <UserPlus className="w-10 h-10 text-white" />
              </div>

              {/* Title */}
              <h3 className="text-3xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                Online Registration
              </h3>

              {/* Description */}
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Register online today and take the first step towards success! Complete your registration with our simple and easy-to-use form.
              </p>

              {/* Features */}
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <FileText className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">Quick and easy registration process</span>
                </div>
                <div className="flex items-start gap-3">
                  <FileText className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">Instant confirmation</span>
                </div>
                <div className="flex items-start gap-3">
                  <FileText className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">Secure payment gateway</span>
                </div>
              </div>

              {/* CTA Button */}
              <div className="mt-8">
                <button className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-semibold hover:scale-105 transition-all duration-300 shadow-lg">
                  Register Now
                </button>
              </div>
            </div>
          </div>

          {/* Partner Registration Card */}
          <div
            onClick={() => setSelectedForm("partner")}
            className="group relative overflow-hidden bg-card border border-border rounded-3xl p-8 hover:border-primary transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:scale-105 cursor-pointer"
          >
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="relative z-10">
              {/* Icon */}
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <Handshake className="w-10 h-10 text-white" />
              </div>

              {/* Title */}
              <h3 className="text-3xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                Partner Registration
              </h3>

              {/* Description */}
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Join our partner network and grow your business with us. Complete your company registration and become our trusted partner.
              </p>

              {/* Features */}
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Building2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">Exclusive partnership benefits</span>
                </div>
                <div className="flex items-start gap-3">
                  <Building2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">Dedicated support team</span>
                </div>
                <div className="flex items-start gap-3">
                  <Building2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">Revenue sharing opportunities</span>
                </div>
              </div>

              {/* CTA Button */}
              <div className="mt-8">
                <button className="w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:scale-105 transition-all duration-300 shadow-lg">
                  Become a Partner
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Registration;
