import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { businessConfig as config } from "./data/businessConfig";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { HeroSection } from "./sections/Hero";
import { ServicesSection, BenefitsSection } from "./sections/ServicesBenefits";
import { ContactSection } from "./sections/Contact";
import { LocationSection } from "./sections/Location";
import { GallerySection } from "./sections/Gallery";

export default function App() {
  const [selectedStage, setSelectedStage] = useState(null);
  return <>
    <Header config={config} />
    <main>
      <HeroSection config={config} />
      <ServicesSection config={config} onStageSelect={setSelectedStage} />
      <BenefitsSection config={config} gallery={<GallerySection images={config.galleryImages} embedded />} />
      <ContactSection config={config} selectedStage={selectedStage} />
      <LocationSection config={config} />
    </main>
    <Footer config={config} />
    <a className="floating-whatsapp" href={config.contact.people[0].whatsapp} target="_blank" rel="noreferrer" aria-label="Contactar por WhatsApp"><MessageCircle size={21} /></a>
  </>;
}
