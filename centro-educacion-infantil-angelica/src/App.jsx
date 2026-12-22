import { useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import MobileQuickBar from './components/layout/MobileQuickBar';
import { HeroSection } from './sections/Hero';
import { MetricsBand } from './sections/MetricsBand';
import { PillarsSection } from './sections/Pillars';
import { TrustFamilySection } from './sections/TrustFamily';
import { GallerySection } from './sections/Gallery';
import { ContactSection } from './sections/Contact';
import { businessConfig } from './data/businessConfig';
import { cssVariables } from './config';
import { cleanText, isPlaceholder } from './lib/utils';

function App() {
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = cssVariables;
    document.documentElement.appendChild(style);
    return () => document.documentElement.removeChild(style);
  }, []);

  useEffect(() => {
    const { identity = {}, seo = {} } = businessConfig;
    const name = cleanText(identity.name, 'Centro De Educación Infantil Angélica');
    const title = cleanText(seo.title, name);
    const description = cleanText(seo.description, identity.tagline || '');
    const themeColor = cleanText(seo.themeColor, '#23463F');

    document.title = title;

    const setMeta = (selector, attr, value) => {
      if (!value) return;
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        const [k, v] = selector.replace('meta[', '').replace(']', '').split('=');
        el.setAttribute(k, v.replace(/"/g, ''));
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[name="theme-color"]', 'content', themeColor);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:type"]', 'content', 'website');
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('meta[name="twitter:card"]', 'content', cleanText(seo.twitterCard, 'summary_large_image'));

    const ogImage = cleanText(seo.ogImage, '');
    if (ogImage && !isPlaceholder(ogImage)) {
      setMeta('meta[property="og:image"]', 'content', ogImage);
      setMeta('meta[name="twitter:image"]', 'content', ogImage);
    }

    const favicon = cleanText(identity.favicon, '');
    if (favicon && !isPlaceholder(favicon)) {
      const link = document.head.querySelector('link[rel="icon"]');
      if (link) link.setAttribute('href', favicon);
    }
  }, []);

  return (
    <Router>
      <div className="min-h-screen w-full max-w-full overflow-x-clip bg-background text-text">
        <a href="#main-content" className="skip-link">Saltar al contenido principal</a>

        <Header
          businessName={cleanText(businessConfig.identity?.name, 'Centro De Educación Infantil Angélica')}
          shortName={cleanText(businessConfig.identity?.shortName, 'Angélica')}
          logo={cleanText(businessConfig.identity?.logo, null)}
          phone={cleanText(businessConfig.contact?.phone, '')}
          telHref={cleanText(businessConfig.contact?.telHref, '')}
          address={cleanText(businessConfig.contact?.address, '')}
          navigation={businessConfig.navigation}
          ctaText={cleanText(businessConfig.headerCTA?.text, 'Solicitar plaza / Visita')}
          ctaHref={cleanText(businessConfig.headerCTA?.href, '#contacto')}
        />

        <main id="main-content" role="main">
          <HeroSection config={businessConfig.hero} contact={businessConfig.contact} />
          <MetricsBand config={businessConfig.metrics} />
          <PillarsSection config={businessConfig.pillars} />
          <TrustFamilySection config={businessConfig.trust} />
          <GallerySection config={businessConfig.gallery} />
          <ContactSection config={{ ...businessConfig.contactForm, contact: businessConfig.contact, mapEmbedUrl: businessConfig.contact.mapEmbedUrl }} />
        </main>

        <Footer config={businessConfig} />
        <MobileQuickBar
          whatsappUrl={businessConfig.contact?.whatsappUrl}
          telHref={businessConfig.contact?.telHref}
        />
      </div>
    </Router>
  );
}

export default App;
