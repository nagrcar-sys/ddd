import { Facebook, Instagram, Twitter, Linkedin, Youtube, MapPin, Phone, Mail, Clock } from "lucide-react";
import { Container } from "../ui/Container";
import BrandLogo from "../ui/BrandLogo";
import { getTelLink, getMailtoLink, getGoogleMapsUrl, getIcon, isExternalHref } from "../../lib/utils";

const Footer = ({ config }) => {
  const businessConfig = config || {};
  const businessName = businessConfig.identity?.name || "Tu negocio";
  const logoWordmark = businessConfig.identity?.logoWordmark;
  const tagline = businessConfig.identity?.tagline || "";
  const address = businessConfig.contact?.address || "";
  const phone = businessConfig.contact?.phone || "";
  const email = businessConfig.contact?.email || "";
  const hours = businessConfig.contact?.hours || "";
  const socialLinks = businessConfig.socialLinks || {};
  const legalLinks = businessConfig.legalLinks || [];
  const legalNote = businessConfig.legalNote || "";
  const navigation = businessConfig.navigation || [];

  const currentYear = new Date().getFullYear();

  const defaultNavigation = [
    { label: "Inicio", href: "#inicio" },
    { label: "Servicios", href: "#servicios" },
    { label: "Beneficios", href: "#beneficios" },
    { label: "Galería", href: "#galeria" },
    { label: "Opiniones", href: "#testimonios" },
    { label: "Contacto", href: "#contacto" },
  ];
  const navLinks = (navigation.length ? navigation : defaultNavigation).filter((l) => l?.href && l?.label);

  const socialIconFallback = { facebook: Facebook, instagram: Instagram, twitter: Twitter, linkedin: Linkedin, youtube: Youtube };

  return (
    <footer className="bg-[#0A234F] text-white" role="contentinfo">
      <Container>
        <div className="py-14 lg:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-5">
                {logoWordmark?.lines?.length ? (
                  <BrandLogo
                    wordmark={logoWordmark.lines}
                    subtitle={logoWordmark.subtitle}
                    tone="light"
                    size="lg"
                  />
                ) : businessConfig.identity?.logo ? (
                  <span className="inline-flex items-center justify-center rounded-xl bg-white p-1.5 shadow-sm flex-shrink-0">
                    <img src={businessConfig.identity.logo} alt={`${businessName} - Logo`} className="h-16 sm:h-[4.75rem] w-auto max-w-[190px] sm:max-w-[220px] flex-shrink-0 object-contain" loading="lazy" decoding="async" />
                  </span>
                ) : (
                  <div className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-heading font-bold text-xl">{(businessName || "A").charAt(0)}</span>
                  </div>
                )}
                <span className="sr-only">{businessName}</span>
              </div>
              {tagline && <p className="text-gray-300 text-base mb-6 leading-relaxed">{tagline}</p>}
              <div className="flex flex-wrap gap-3">
                {Object.entries(socialLinks).filter(([, url]) => typeof url === "string" && url.trim()).map(([platform, url]) => {
                  const Icon = getIcon(platform, socialIconFallback[platform.toLowerCase()] || null);
                  if (!Icon) return null;
                  return (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visitar perfil en ${platform}`}
                      className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-gray-200 hover:text-white hover:bg-primary transition-all duration-200"
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-lg mb-4">Contacto</h3>
              <address className="not-italic space-y-3 text-gray-300">
                {address && (
                  <a href={getGoogleMapsUrl(address)} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-white transition-colors">
                    <MapPin className="w-5 h-5 text-accent-light flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="leading-relaxed">{address}</span>
                  </a>
                )}
                {phone && (
                  <a href={getTelLink(phone)} className="flex items-center gap-3 hover:text-white transition-colors">
                    <Phone className="w-5 h-5 text-accent-light flex-shrink-0" aria-hidden="true" />
                    <span>{phone}</span>
                  </a>
                )}
                {email && (
                  <a href={getMailtoLink(email)} className="flex items-center gap-3 hover:text-white transition-colors break-all">
                    <Mail className="w-5 h-5 text-accent-light flex-shrink-0" aria-hidden="true" />
                    <span>{email}</span>
                  </a>
                )}
                {hours && (
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-accent-light flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="leading-relaxed">{hours}</span>
                  </div>
                )}
              </address>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-lg mb-4">Secciones</h3>
              <nav aria-label="Enlaces del sitio">
                <ul className="space-y-2.5">
                  {navLinks.map((link) => {
                    const external = isExternalHref(link.href);
                    return (
                      <li key={`${link.href}-${link.label}`}>
                        <a href={link.href} className="text-gray-300 hover:text-white transition-colors" {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                          {link.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-lg mb-4">Información</h3>
              {legalLinks.length > 0 ? (
                <nav aria-label="Enlaces legales">
                  <ul className="space-y-3">
                    {legalLinks.map((link) => {
                      const external = isExternalHref(link.href);
                      return (
                        <li key={`${link.href}-${link.label}`} id={link.id} className="scroll-mt-24">
                          <a href={link.href} className="text-gray-300 hover:text-white transition-colors" {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                            {link.label}
                          </a>
                          {link.pending && <span className="block text-xs text-gray-300/80 mt-0.5">Pendiente de revisión legal final</span>}
                        </li>
                      );
                    })}
                  </ul>
                  {legalNote && <p className="mt-4 text-xs text-gray-300 leading-relaxed">{legalNote}</p>}
                </nav>
              ) : (
                <p className="text-gray-400 text-sm leading-relaxed">Atención personalizada y profesional en Chiclana de la Frontera. Escríbenos o llámanos y te orientamos sin compromiso.</p>
              )}
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-gray-400 text-sm text-center sm:text-left">© {currentYear} {businessName}. Todos los derechos reservados.</p>
              <p className="text-gray-400 text-sm">{tagline}</p>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
