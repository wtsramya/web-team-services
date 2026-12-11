"use client";

import { useState } from "react";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { ServicesSection } from "./ServicesSection";
import { WhyChooseUsSection } from "./WhyChooseUsSection";
import { PortfolioSection } from "./PortfolioSection";
import { ProcessSection } from "./ProcessSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { SERVICES } from "@/data/siteData";

export function HomeClient() {
  const [selectedService, setSelectedService] = useState<string>(
    SERVICES[0].shortLabel
  );

  const [contactKey, setContactKey] = useState(0);

  const handleSelectServiceForQuote = (serviceLabel: string) => {
    setSelectedService(serviceLabel);
    setContactKey((k) => k + 1);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-mesh-dark bg-tech-grid text-slate-100">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection
          onSelectServiceForQuote={handleSelectServiceForQuote}
        />
        <WhyChooseUsSection />
        <PortfolioSection
          onSelectProjectService={handleSelectServiceForQuote}
        />
        <ProcessSection />
        <ContactSection
          key={contactKey}
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>
      <Footer />
    </div>
  );
}
