import { BrowserRouter as Router } from "react-router-dom";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import { HeroSection } from "./sections/Hero";
import { ServicesSection, BenefitsSection, EditorialSection, TeamSection, FAQSection } from "./sections/ServicesBenefits";
import { GallerySection } from "./sections/Gallery";
import { TestimonialsSection } from "./sections/Testimonials";
import { ContactSection } from "./sections/Contact";
import { businessConfig } from "./data/businessConfig";
import { cssVariables, layout } from "./config";
import { useEffect } from "react";
import { cleanText, isPlaceholder } from "./lib/utils";

function resolveLayout(section, value) {
  const v = typeof value === "string" ? value : value?.variant || value?.layout;
  return v || layout?.[section] || undefined;
}

function App() {
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = cssVariables;
    document.documentElement.appendChild(style);
    return () => document.documentElement.removeChild(style);
  }, []);

  useEffect(() => {
    const name = cleanText(businessConfig.identity?.name, "Tu negocio");
    const tagline = cleanText(businessConfig.identity?.tagline, "Web profesional");
    const seoTitle = cleanText(businessConfig.seo?.title, `${name} | ${tagline}`);
    const seoDesc = cleanText(businessConfig.seo?.description, tagline);
    const themeColor = cleanText(businessConfig.seo?.themeColor, "#0B2D71");

    document.title = seoTitle;

    const setMeta = (selector, attr, value) => {
      if (!value) return;
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement("meta");
        const [k, v] = selector.replace("meta[", "").replace("]", "").split("=");
        el.setAttribute(k, v.replace(/"/g, ""));
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', "content", seoDesc);
    setMeta('meta[name="theme-color"]', "content", themeColor);
    setMeta('meta[property="og:title"]', "content", seoTitle);
    setMeta('meta[property="og:description"]', "content", seoDesc);
    setMeta('meta[property="og:type"]', "content", "website");
    setMeta('meta[name="twitter:card"]', "content", "summary_large_image");
    setMeta('meta[name="twitter:title"]', "content", seoTitle);
    setMeta('meta[name="twitter:description"]', "content", seoDesc);

    const ogImage = cleanText(businessConfig.seo?.ogImage, "");
    if (ogImage) {
      setMeta('meta[property="og:image"]', "content", ogImage);
      setMeta('meta[name="twitter:image"]', "content", ogImage);
    }

    const favicon = cleanText(businessConfig.identity?.favicon, "");
    if (favicon && !isPlaceholder(favicon)) {
      let link = document.head.querySelector('link[rel="icon"]');
      if (link) link.setAttribute("href", favicon);
    }
  }, []);

  const heroConfig = { ...businessConfig.hero, ...(businessConfig.hero?.layout ? {} : {}) };
  const heroLayout = resolveLayout("hero", businessConfig.hero?.layout || businessConfig.layout?.hero);
  const servicesConfig = {
    ...(businessConfig.services || {}),
    sectionId: businessConfig.services?.sectionId || "servicios",
    variant: resolveLayout("services", businessConfig.services?.variant) || "grid",
  };

  return (
    <Router>
      <div className="min-h-screen bg-background text-text">
        <Header
          businessName={cleanText(businessConfig.identity?.name, "Tu negocio")}
          logo={cleanText(businessConfig.identity?.logo, null)}
          logoWordmark={businessConfig.identity?.logoWordmark}
          phone={cleanText(businessConfig.contact?.phone, "")}
          address={cleanText(businessConfig.contact?.address, "")}
          navigation={businessConfig.navigation}
          ctaText={cleanText(businessConfig.headerCTA?.text, "Contactar")}
          ctaHref={cleanText(businessConfig.headerCTA?.href, "#contacto")}
        />

        <main id="main-content" role="main">
          <HeroSection config={heroConfig} layout={heroLayout} />

          {businessConfig.editorial && <EditorialSection config={businessConfig.editorial} />}

          <ServicesSection config={servicesConfig} />

          <BenefitsSection config={{ ...businessConfig.benefits, variant: resolveLayout("benefits", businessConfig.benefits?.variant) }} />

          {businessConfig.team?.members?.length > 0 && <TeamSection config={businessConfig.team} />}

          <GallerySection config={{ ...businessConfig.gallery, sectionId: "galeria", layout: resolveLayout("gallery", businessConfig.gallery?.layout) }} />

          <TestimonialsSection config={{ ...businessConfig.testimonials, layout: resolveLayout("testimonials", businessConfig.testimonials?.layout) }} />

          {businessConfig.faq?.faqs?.length > 0 && <FAQSection config={businessConfig.faq} />}

          <ContactSection config={{
            ...businessConfig.contactForm,
            contactInfo: businessConfig.contact,
            mapEmbedUrl: businessConfig.contact?.mapEmbedUrl,
            sectionId: "contacto",
          }} />
        </main>

        <Footer config={businessConfig} />

        {/* Mobile quick actions (conversion) */}
        <nav aria-label="Accesos rápidos" className="fixed inset-x-0 bottom-0 z-40 sm:hidden border-t border-primary/10 bg-white/95 backdrop-blur-md px-4 py-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] shadow-[0_-8px_24px_-16px_rgba(16,32,58,0.25)]">
          <div className="grid grid-cols-2 gap-3">
            <a
              href={cleanText(businessConfig.contact?.whatsappUrl, "#contacto")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[48px] rounded-lg bg-primary text-white font-semibold text-sm"
            >
              WhatsApp
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center justify-center min-h-[48px] rounded-lg border border-primary/20 text-primary font-semibold text-sm bg-[#FFF8F1]"
            >
              Reservar plaza
            </a>
          </div>
        </nav>
        <div className="h-[7.5rem] sm:hidden" aria-hidden="true" />
      </div>
    </Router>
  );
}

export default App;
