import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { Container } from '../ui/Container';

const Footer = ({ config = {}, ...legacyProps }) => {
  const businessConfig = Object.keys(config || {}).length ? config : legacyProps;
  const businessName = businessConfig.identity?.name || businessConfig.businessName || 'Centro de Estética XXI';
  const tagline = businessConfig.identity?.tagline || businessConfig.tagline || 'Belleza real, cuidado personalizado';
  const address = businessConfig.contact?.address || businessConfig.address || '';
  const phone = businessConfig.contact?.phone || businessConfig.phone || '';
  const email = businessConfig.contact?.email || businessConfig.email || '';
  const hours = businessConfig.contact?.hours || businessConfig.hours || '';
  const socialLinks = businessConfig.socialLinks || {};
  const legalLinks = businessConfig.legalLinks || [];
  const navigation = businessConfig.navigation || [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Beneficios', href: '#beneficios' },
    { label: 'Galería', href: '#galeria' },
    { label: 'Testimonios', href: '#testimonios' },
    { label: 'Contacto', href: '#contacto' },
  ];

  const currentYear = new Date().getFullYear();
  const whatsappHref = phone ? `https://wa.me/${String(phone).replace(/[^\d]/g, '')}` : null;

  const socialIcons = {
    facebook: Facebook,
    instagram: Instagram,
    twitter: Twitter,
  };

  return (
    <footer className="bg-text text-white" role="contentinfo">
      <Container>
        <div className="py-16 lg:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center border border-white/10">
                  <span className="text-white font-heading font-bold text-2xl">
                    {businessName.charAt(0)}
                  </span>
                </div>
                <span className="font-heading font-bold text-xl leading-tight">{businessName}</span>
              </div>
              <p className="text-gray-300 text-base mb-6 max-w-sm leading-relaxed">{tagline}</p>
              <p className="text-sm text-gray-400 mb-6">Centro de estética y belleza en Cáceres. Cita previa y atención personalizada.</p>
              <div className="flex gap-3">
                {Object.entries(socialLinks)
                  .filter(([, url]) => Boolean(url))
                  .map(([platform, url]) => {
                    const Icon = socialIcons[platform.toLowerCase()];
                    return Icon ? (
                      <a
                        key={platform}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Síguenos en ${platform}`}
                        className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-gray-200 hover:text-white hover:bg-primary transition-all duration-200"
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </a>
                    ) : null;
                  })}
                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Contactar por WhatsApp"
                    className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-gray-200 hover:text-white hover:bg-primary transition-all duration-200"
                  >
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-lg mb-4">Contacto</h3>
              <address className="not-italic space-y-3 text-gray-300">
                {address && (
                  <a href={`https://maps.google.com/?q=${encodeURIComponent(address)}`} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-white transition-colors">
                    <MapPin className="w-5 h-5 text-accent-light flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{address}</span>
                  </a>
                )}
                {phone && (
                  <a href={`tel:${String(phone).replace(/\s+/g, '')}`} className="flex items-center gap-3 hover:text-white transition-colors">
                    <Phone className="w-5 h-5 text-accent-light flex-shrink-0" aria-hidden="true" />
                    <span>{phone}</span>
                  </a>
                )}
                {email && (
                  <a href={`mailto:${email}`} className="flex items-center gap-3 hover:text-white transition-colors">
                    <Mail className="w-5 h-5 text-accent-light flex-shrink-0" aria-hidden="true" />
                    <span className="break-all">{email}</span>
                  </a>
                )}
                {hours && (
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-accent-light flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{hours}</span>
                  </div>
                )}
              </address>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-lg mb-4">Navegación</h3>
              <nav aria-label="Enlaces de navegación">
                <ul className="space-y-2">
                  {navigation.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} className="text-gray-300 hover:text-white transition-colors">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-lg mb-4">Reserva tu cita</h3>
              <p className="text-gray-300 mb-4 leading-relaxed">Te asesoramos de forma personalizada para elegir el tratamiento que mejor se adapta a ti.</p>
              <div className="space-y-3">
                {whatsappHref && (
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-primary text-white font-medium hover:bg-primary-light transition-colors">
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    Reservar por WhatsApp
                  </a>
                )}
                {phone && (
                  <a href={`tel:${String(phone).replace(/\s+/g, '')}`} className="block text-gray-300 hover:text-white transition-colors">
                    o llama al {phone}
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <p className="text-gray-400 text-sm">© {currentYear} {businessName}. Todos los derechos reservados.</p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                <p className="text-gray-400 text-sm">Cita previa · Atención personalizada en Cáceres</p>
                {legalLinks.length > 0 && (
                  <nav aria-label="Enlaces legales" className="flex flex-wrap items-center gap-4">
                    {legalLinks.map((link) => (
                      <a key={link.href} href={link.href} className="text-gray-400 hover:text-white text-sm transition-colors">
                        {link.label}
                      </a>
                    ))}
                  </nav>
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
