import { useState, useEffect, useRef, useCallback } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import { Container } from '../ui/Container';

function Wordmark({ name }) {
  return (
    <span className="flex items-center gap-3 min-w-0">
      {/* Emblema tipográfico ligero: tres arcos contenidos, sustituible por identity.logo */}
      <span className="relative flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-primary/15 bg-white" aria-hidden="true">
        <svg viewBox="0 0 40 40" className="h-8 w-8" fill="none">
          <path d="M7 26a13 13 0 0 1 26 0" stroke="#DFB46A" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M11 26a9 9 0 0 1 18 0" stroke="#86BFAE" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M15 26a5 5 0 0 1 10 0" stroke="#D98B73" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </span>
      <span className="flex flex-col leading-none min-w-0">
        <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-text-muted">Parque Infantil</span>
        <span className="font-heading text-[1.35rem] sm:text-[1.5rem] font-semibold tracking-tight text-primary">Arco Iris</span>
      </span>
    </span>
  );
}

const Header = ({
  businessName = 'PARQUE INFANTIL ARCOIRIS',
  logo = null,
  phone = '',
  telHref = '',
  address = '',
  navigation = [],
  ctaText = 'Solicitar plaza / Visita',
  ctaHref = '#contacto',
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef(null);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isMobileMenuOpen) closeMobileMenu();
      if (e.key === 'Tab' && isMobileMenuOpen && mobileMenuRef.current) {
        const focusable = mobileMenuRef.current.querySelectorAll('a[href], button:not([disabled])');
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    if (isMobileMenuOpen) document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isMobileMenuOpen, closeMobileMenu]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        isScrolled || isMobileMenuOpen
          ? 'bg-background/96 backdrop-blur-md border-b border-border shadow-[0_1px_0_rgba(15,61,76,0.05)]'
          : 'bg-background/92 backdrop-blur-sm border-b border-border/60'
      }`}
      role="banner"
    >
      <nav aria-label="Navegación principal">
        <Container>
          <div className="flex h-16 lg:h-[4.75rem] items-center justify-between gap-4">
            <a href="#inicio" className="min-w-0 flex-shrink" aria-label={`Ir al inicio de ${businessName}`}>
              {logo ? (
                <img src={logo} alt={`${businessName} - Logo`} className="h-11 sm:h-12 w-auto max-w-[210px] object-contain" />
              ) : (
                <Wordmark name={businessName} />
              )}
            </a>

            <div className="hidden lg:flex items-center gap-6 xl:gap-8">
              {navigation.map((link) => (
                <a
                  key={`${link.href}-${link.label}`}
                  href={link.href}
                  className="text-sm font-medium text-text-light hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
              {phone && (
                <a
                  href={telHref || `tel:${phone.replace(/[\s()-]/g, '')}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold tabular-nums text-primary hover:text-primary-light transition-colors whitespace-nowrap"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {phone}
                </a>
              )}
              <a
                href={ctaHref}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-light focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap"
              >
                {ctaText}
              </a>
            </div>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border/80 text-primary hover:bg-surface transition-colors"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </Container>

        <div
          ref={mobileMenuRef}
          id="mobile-menu"
          className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-200 ${
            isMobileMenuOpen ? 'max-h-[34rem] opacity-100 border-t border-border' : 'max-h-0 opacity-0 invisible'
          }`}
        >
          <div className="bg-background">
            <Container>
              <div className="flex flex-col gap-1 py-4">
                {navigation.map((link) => (
                  <a
                    key={`m-${link.href}-${link.label}`}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="min-h-[44px] flex items-center rounded-lg px-3 text-base font-medium text-text hover:bg-surface transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="mt-2 border-t border-border pt-3 flex flex-col gap-1">
                  {phone && (
                    <a
                      href={telHref || `tel:${phone.replace(/[\s()-]/g, '')}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold tabular-nums text-primary"
                    >
                      <Phone className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                      {phone}
                    </a>
                  )}
                  {address && (
                    <div className="flex items-start gap-3 px-3 py-2 text-sm text-text-muted">
                      <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                      <span>{address}</span>
                    </div>
                  )}
                </div>
                <a
                  href={ctaHref}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="mt-3 inline-flex min-h-[48px] items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-white"
                >
                  {ctaText}
                </a>
              </div>
            </Container>
          </div>
        </div>
      </nav>
      <div className="rainbow-hairline" aria-hidden="true" />
    </header>
  );
};

export default Header;
