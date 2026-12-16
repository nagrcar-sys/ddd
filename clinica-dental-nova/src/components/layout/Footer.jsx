import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Clock } from "lucide-react";
import { Container } from "../ui/Container";

const Footer = ({ 
  businessName = "Mi Negocio",
  tagline = "Tu negocio local de confianza",
  address = "",
  phone = "",
  email = "",
  hours = "",
  socialLinks = {},
  navigation = [],
  legalLinks = [],
  copyright = "© {year} {name}. Todos los derechos reservados.",
}) => {
  const currentYear = new Date().getFullYear();

  // Group navigation by section based on href patterns
  const groupedNav = navigation.reduce((acc, item) => {
    const href = item.href || "";
    let category = "empresa";
    
    if (href.includes("contacto") || href.includes("faq") || href.includes("ubicacion") || href.includes("horario")) {
      category = "soporte";
    } else if (href.includes("equipo") || href.includes("instalaciones") || href.includes("tratamientos") || href.includes("servicios")) {
      category = "servicios";
    }
    
    if (!acc[category]) acc[category] = [];
    acc[category].push(item);
    return acc;
  }, {});

  const socialIcons = {
    facebook: Facebook,
    instagram: Instagram,
    twitter: Twitter,
    linkedin: Twitter,
  };

  return (
    <footer className="bg-text text-white" role="contentinfo">
      <Container>
        <div className="py-16 lg:py-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                  <span className="text-white font-heading font-bold text-2xl">
                    {businessName.charAt(0)}
                  </span>
                </div>
                <span className="font-heading font-bold text-xl">{businessName}</span>
              </div>
              <p className="text-gray-400 text-base mb-6 max-w-xs">{tagline}</p>
              <div className="flex gap-4">
                {Object.entries(socialLinks).map(([platform, url]) => {
                  if (!url) return null;
                  const Icon = socialIcons[platform.toLowerCase()];
                  return Icon ? (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={"Síguenos en " + platform}
                      className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-primary transition-all duration-200"
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </a>
                  ) : null;
                })}
              </div>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-lg mb-4">Contacto</h3>
              <address className="not-italic space-y-3 text-gray-300">
                {address && (
                  <a href={"https://maps.google.com/?q=" + encodeURIComponent(address)} target="_blank" rel="noopener" className="flex items-start gap-3 hover:text-white transition-colors">
                    <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{address}</span>
                  </a>
                )}
                {phone && (
                  <a href={"tel:" + phone} className="flex items-center gap-3 hover:text-white transition-colors">
                    <Phone className="w-5 h-5 text-primary flex-shrink-0" aria-hidden="true" />
                    <span>{phone}</span>
                  </a>
                )}
                {email && (
                  <a href={"mailto:" + email} className="flex items-center gap-3 hover:text-white transition-colors">
                    <Mail className="w-5 h-5 text-primary flex-shrink-0" aria-hidden="true" />
                    <span>{email}</span>
                  </a>
                )}
                {hours && (
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{hours}</span>
                  </div>
                )}
              </address>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-lg mb-4">Servicios</h3>
              <nav aria-label="Enlaces de servicios">
                <ul className="space-y-2">
                  {(groupedNav.servicios || groupedNav.empresa || []).slice(0, 5).map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-gray-300 hover:text-white transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-lg mb-4">Soporte</h3>
              <nav aria-label="Enlaces de soporte">
                <ul className="space-y-2">
                  {(groupedNav.soporte || []).slice(0, 5).map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-gray-300 hover:text-white transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-gray-400 text-sm">{copyright.replace("{year}", currentYear).replace("{name}", businessName)}</p>
              {legalLinks.length > 0 && (
                <nav aria-label="Enlaces legales" className="flex flex-wrap items-center gap-4">
                  {legalLinks.map((link) => (
                    <Link key={link.href} href={link.href} className="text-gray-400 hover:text-white text-sm transition-colors">
                      {link.label}
                    </Link>
                  ))}
                </nav>
              )}
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
