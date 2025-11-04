import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import SolutionsGrid from "@/components/SolutionsGrid";
import Journey from "@/components/Journey";
import Technologies from "@/components/Technologies";
import Portfolio from "@/components/Portfolio";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import WhyChooseUs from "@/components/WhyChooseUs";
import Registration from "@/components/Registration";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SupportDesk from "@/components/SupportDesk";

const Index = () => {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    // Listen for hash changes from navbar clicks
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "") || "home";
      setActiveSection(hash);
      // Scroll to top when section changes
      window.scrollTo(0, 0);
    };

    window.addEventListener("hashchange", handleHashChange);
    handleHashChange(); // Set initial section

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const renderSection = () => {
    switch (activeSection) {
      case "home":
        return <Hero />;
      case "about":
        return <About />;
      case "services":
        return <Services />;
      case "solutions":
        return <SolutionsGrid />;
      case "journey":
        return <Journey />;
      case "technologies":
        return <Technologies />;
      case "portfolio":
        return <Portfolio />;
      case "team":
        return <Team />;
      case "testimonials":
        return <Testimonials />;
      case "registration":
        return <Registration />;
      case "why-choose-us":
        return <WhyChooseUs />;
      case "contact":
        return (
          <>
            <Contact />
            <Footer />
          </>
        );
      default:
        return <Hero />;
    }
  };

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <Navbar />
      <div className="h-screen overflow-y-auto pt-20">
        {renderSection()}
      </div>
      <SupportDesk />
    </div>
  );
};

export default Index;
