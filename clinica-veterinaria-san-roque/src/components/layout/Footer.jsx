import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Container } from '../ui/Container';

const Footer = ({ config }) => {
  const businessConfig = config || {};
  const businessName = businessConfig.identity?.name || 'Mi Negocio';
  const tagline = businessConfig.identity?.tagline || 'Tu negocio local de confianza';
  const address = businessConfig.contact?.address || '';
  const phone = businessConfig.contact?.phone || '';
  const email = businessConfig.contact?.email || '';
  const hours = businessConfig.contact?.hours || '';
  const socialLinks = businessConfig.socialLinks || {};
  const legalLinks = businessConfig.legalLinks || [];

  const currentYear = new Date().getFullYear();

  const defaultNavigation = {
    empresa: [
      { label: 'Nosotros', href: '#nosotros' },
      { label: 'Servicios', href: '#servicios' },
      { label: 'Equipo', href: '#equipo' },
      { label: 'Carreras', href: '#carreras' },
    ],
    soporte: [
      { label: 'Contacto', href: '#contacto' },
      { label: 'Preguntas frecuentes', href: '#faq' },
      { label: 'Ubicación', href: '#ubicacion' },
      { label: 'Horarios', href: '#horarios' },
    ],
    legal: [
      { label: 'Privacidad', href: '#privacidad' },
      { label: 'Términos', href: '#terminos' },
      { label: 'Cookies', href: '#cookies' },
    ],
  };

  const socialIcons = {
    facebook: Facebook,
    instagram: Instagram,
    twitter: Twitter,
  };

  return (
    <footer className='bg-text text-white' role='contentinfo'>
      <Container>
        <div className='py-16 lg:py-24'>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12'>
            <div className='lg:col-span-2'>
              <div className='flex items-center gap-3 mb-4'>
                <div className='w-12 h-12 rounded-xl bg-primary flex items-center justify-center'>
                  <span className='text-white font-heading font-bold text-2xl'>
                    {businessName.charAt(0)}
                  </span>
                </div>
                <span className='font-heading font-bold text-xl'>{businessName}</span>
              </div>
              <p className='text-gray-400 text-base mb-6 max-w-xs'>{tagline}</p>
              <div className='flex gap-4'>
                {Object.entries(socialLinks).map(([platform, url]) => {
                  const Icon = socialIcons[platform.toLowerCase()];
                  return Icon ? (
                    <a
                      key={platform}
                      href={url}
                      target='_blank'
                      rel='noopener noreferrer'
                      aria-label={'Síguenos en ' + platform}
                      className='w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-primary transition-all duration-200'
                    >
                      <Icon className='w-5 h-5' aria-hidden='true' />
                    </a>
                  ) : null;
                })}
              </div>
            </div>

            <div>
              <h3 className='font-heading font-semibold text-lg mb-4'>Contacto</h3>
              <address className='not-italic space-y-3 text-gray-300'>
                {address && (
                  <a href={'https://maps.google.com/?q=' + encodeURIComponent(address)} target='_blank' rel='noopener' className='flex items-start gap-3 hover:text-white transition-colors'>
                    <MapPin className='w-5 h-5 text-primary flex-shrink-0 mt-0.5' aria-hidden='true' />
                    <span>{address}</span>
                  </a>
                )}
                {phone && (
                  <a href={'tel:' + phone} className='flex items-center gap-3 hover:text-white transition-colors'>
                    <Phone className='w-5 h-5 text-primary flex-shrink-0' aria-hidden='true' />
                    <span>{phone}</span>
                  </a>
                )}
                {email && (
                  <a href={'mailto:' + email} className='flex items-center gap-3 hover:text-white transition-colors'>
                    <Mail className='w-5 h-5 text-primary flex-shrink-0' aria-hidden='true' />
                    <span>{email}</span>
                  </a>
                )}
                {hours && (
                  <div className='flex items-start gap-3'>
                    <Clock className='w-5 h-5 text-primary flex-shrink-0 mt-0.5' aria-hidden='true' />
                    <span>{hours}</span>
                  </div>
                )}
              </address>
            </div>

            <div>
              <h3 className='font-heading font-semibold text-lg mb-4'>Empresa</h3>
              <nav aria-label='Enlaces de empresa'>
                <ul className='space-y-2'>
                  {defaultNavigation.empresa?.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className='text-gray-300 hover:text-white transition-colors'>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div>
              <h3 className='font-heading font-semibold text-lg mb-4'>Soporte</h3>
              <nav aria-label='Enlaces de soporte'>
                <ul className='space-y-2'>
                  {defaultNavigation.soporte?.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className='text-gray-300 hover:text-white transition-colors'>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          <div className='mt-12 pt-8 border-t border-white/10'>
            <div className='flex flex-col sm:flex-row items-center justify-between gap-4'>
              <p className='text-gray-400 text-sm'>© {currentYear} {businessName}. Todos los derechos reservados.</p>
              {legalLinks.length > 0 && (
                <nav aria-label='Enlaces legales' className='flex flex-wrap items-center gap-4'>
                  {legalLinks.map((link) => (
                    <Link key={link.href} href={link.href} className='text-gray-400 hover:text-white text-sm transition-colors'>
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