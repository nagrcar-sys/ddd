import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';
import { Container } from '../ui/Container';

const Footer = ({ config }) => {
  const { identity = {}, contact = {}, navigation = [], legalLinks = [], legalNote = '' } = config || {};
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-dark text-white" role="contentinfo">
      <Container className="pb-28 sm:pb-0">
        <div className="py-14 lg:py-16">
          <div className="hairline-top mb-10 max-w-24 opacity-90" aria-hidden="true" />
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 lg:gap-12">
            <div className="md:col-span-5 lg:col-span-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/60">Centro de Educación Infantil</p>
              <p className="font-heading text-3xl font-semibold tracking-tight text-white mt-1">Angélica</p>
              <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-white/70">
                Equipo cercano, dirección implicada y actividades diarias y de verano en Urbanización Las Rapaces, Chiclana de la Frontera.
              </p>
              {contact.rating && (
                <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-white/85 tabular-nums">
                  <span aria-hidden="true">★</span>
                  {contact.rating} en Google · {contact.reviewCount} reseñas
                </p>
              )}
            </div>

            <div className="md:col-span-7 lg:col-span-4">
              <h2 className="font-heading text-lg font-semibold text-white mb-4">Dónde estamos</h2>
              <address className="not-italic space-y-3 text-sm text-white/75">
                <a
                  href={contact.googleMapsUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 hover:text-white transition-colors"
                >
                  <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-warm-sage" aria-hidden="true" />
                  <span className="leading-relaxed">
                    {contact.address}
                    {contact.plusCode && <span className="block text-xs text-white/55 mt-0.5 tabular-nums">Plus Code: {contact.plusCode}</span>}
                  </span>
                </a>
                {contact.phone && (
                  <a href={contact.telHref} className="flex items-center gap-3 hover:text-white transition-colors tabular-nums">
                    <Phone className="h-4 w-4 flex-shrink-0 text-warm-sand" aria-hidden="true" />
                    {contact.phone}
                  </a>
                )}
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent-light" aria-hidden="true" />
                  <span className="leading-relaxed">{contact.hours}</span>
                </div>
              </address>
            </div>

            <div className="md:col-span-12 lg:col-span-3">
              <h2 className="font-heading text-lg font-semibold text-white mb-4">Información</h2>
              <nav aria-label="Enlaces del sitio" className="mb-6">
                <ul className="space-y-2 text-sm">
                  {navigation.map((link) => (
                    <li key={`${link.href}-${link.label}`}>
                      <a href={link.href} className="text-white/75 hover:text-white transition-colors">
                        {link.label}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href={contact.googleMapsUrl || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-white/75 hover:text-white transition-colors"
                    >
                      Google Maps
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </nav>
              {legalLinks.length > 0 && (
                <nav aria-label="Enlaces legales">
                  <ul className="space-y-2.5 text-sm">
                    {legalLinks.map((link) => (
                      <li key={link.id || link.label} id={link.id || link.href.replace('#', '')} className="scroll-mt-24">
                        <a href={link.href} className="text-white/75 hover:text-white transition-colors">
                          {link.label}
                        </a>
                        {link.pending && (
                          <span className="block text-[11px] text-white/45">Pendiente de texto legal definitivo</span>
                        )}
                      </li>
                    ))}
                  </ul>
                  {legalNote && <p className="mt-4 text-xs leading-relaxed text-white/50">{legalNote}</p>}
                </nav>
              )}
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
            <p>© {currentYear} {identity.name || 'Centro De Educación Infantil Angélica'}. Todos los derechos reservados.</p>
            <p>{identity.tagline}</p>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
