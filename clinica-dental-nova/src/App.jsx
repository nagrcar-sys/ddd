import { BrowserRouter as Router } from "react-router-dom";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import { HeroSection } from "./sections/Hero";
import { ServicesSection, BenefitsSection, TeamSection, FAQSection } from "./sections/ServicesBenefits";
import { GallerySection } from "./sections/Gallery";
import { TestimonialsSection } from "./sections/Testimonials";
import { ContactSection } from "./sections/Contact";
import { businessConfig } from "./data/businessConfig";
import { theme, cssVariables } from "./config";
import { useEffect } from "react";

function App() {
  // Inject CSS variables into document root
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = cssVariables;
    document.documentElement.appendChild(style);
    return () => document.documentElement.removeChild(style);
  }, [cssVariables]);

  return (
    <Router>
      <div className="min-h-screen bg-background">
        {/* Inject theme variables */}
        <style dangerouslySetInnerHTML={{ __html: cssVariables }} />
        
        <Header
          businessName={businessConfig.identity.name}
          logo={businessConfig.identity.logo}
          phone={businessConfig.contact.phone}
          address={businessConfig.contact.address}
          navigation={businessConfig.navigation}
          ctaText="Solicitar cita"
          ctaHref="#contacto"
        />
        
        <main id="main-content" role="main">
          <HeroSection config={businessConfig.hero} />
          <ServicesSection config={{ ...businessConfig.services, sectionId: "tratamientos" }} />
          <BenefitsSection config={{ ...businessConfig.benefits, sectionId: "ventajas" }} />
          <TeamSection config={businessConfig.team} />
          <GallerySection config={{ ...businessConfig.gallery, sectionId: "instalaciones" }} />
          <TestimonialsSection config={businessConfig.testimonials} />
          <FAQSection config={businessConfig.faq} />
          <ContactSection config={{
            ...businessConfig.contactForm,
            contactInfo: businessConfig.contact,
            mapEmbedUrl: businessConfig.contact.mapEmbedUrl,
            sectionId: "contacto",
          }} />
        </main>
        
        <Footer
          businessName={businessConfig.identity.name}
          tagline={businessConfig.identity.tagline}
          address={businessConfig.contact.address}
          phone={businessConfig.contact.phone}
          email={businessConfig.contact.email}
          hours={businessConfig.contact.hours}
          socialLinks={businessConfig.socialLinks}
          legalLinks={businessConfig.legalLinks}
        />
      </div>
    </Router>
  );
}

export default App;
