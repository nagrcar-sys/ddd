import { useState, useEffect, useRef, useCallback } from "react";
import { Menu, X, Phone, MapPin } from "lucide-react";
import Button from "../ui/Button";
import { Container } from "../ui/Container";
import { getTelLink, isExternalHref } from "../../lib/utils";

const Header = ({
  businessName = "Tu negocio",
  logo,
  phone = "",
  address = "",
  navigation = [],
  ctaText = "Contactar",
  ctaHref = "#contacto",
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef(null);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isMobileMenuOpen) closeMobileMenu();
      if (e.key === "Tab" && isMobileMenuOpen && mobileMenuRef.current) {
        const focusable = mobileMenuRef.current.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
      document.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen, closeMobileMenu]);

  const navLinks = navigation.length > 0 ? navigation : [
    { label: "Inicio", href: "#inicio" },
    { label: "Servicios", href: "#servicios" },
    { label: "Beneficios", href: "#beneficios" },
    { label: "Galería", href: "#galeria" },
    { label: "Opiniones", href: "#testimonios" },
    { label: "Contacto", href: "#contacto" },
  ];

  const isExternalCta = isExternalHref(ctaHref);
  const headerSolid = isScrolled || isMobileMenuOpen;
  const linkClass = headerSolid
    ? "text-text-muted hover:text-primary"
    : "text-white/90 hover:text-white";
  const brandClass = headerSolid ? "text-text" : "text-white";
  const phoneClass = headerSolid ? "text-text-muted hover:text-primary" : "text-white/90 hover:text-white";
  const iconBtnClass = headerSolid
    ? "text-text hover:bg-gray-100 focus:ring-primary"
    : "text-white hover:bg-white/10 focus:ring-white/60";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerSolid ? "bg-white/96 backdrop-blur-md shadow-sm border-b border-gray-100/80" : "bg-primary/95 backdrop-blur-md shadow-sm border-b border-white/10"}`}
      role="banner"
    >
      <nav className="relative" aria-label="Navegación principal">
        <Container>
          <div className="flex items-center justify-between h-16 lg:h-20 gap-4">
            <a href="#inicio" className="flex items-center gap-3 min-w-0" aria-label={`Ir al inicio de ${businessName}`}>
              {logo ? (
                <img src={logo} alt={`${businessName} - Logo`} className="h-12 sm:h-14 lg:h-16 w-auto max-w-[180px] sm:max-w-[220px] lg:max-w-[260px] flex-shrink-0 object-contain" />
              ) : (
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${headerSolid ? "bg-primary" : "bg-white/15 backdrop-blur-sm border border-white/20"}`}>
                  <span className="text-white font-heading font-bold text-xl">{(businessName || "A").charAt(0)}</span>
                </div>
              )}
              <span className="sr-only">{businessName}</span>
            </a>

            <div className="hidden lg:flex items-center gap-6 xl:gap-8">
              {navLinks.map((link) => {
                const external = isExternalHref(link.href);
                return (
                  <a
                    key={`${link.href}-${link.label}`}
                    href={link.href}
                    className={`${linkClass} transition-colors font-medium text-sm`}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {link.label}
                  </a>
                );
              })}
              {phone && (
                <a href={getTelLink(phone)} className={`flex items-center gap-2 text-sm transition-colors ${phoneClass}`}>
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden xl:inline">{phone}</span>
                </a>
              )}
              <Button asChild variant={headerSolid ? "primary" : "light"} size="md" className="hidden lg:inline-flex">
                <a href={ctaHref} {...(isExternalCta ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{ctaText}</a>
              </Button>
            </div>

            <button
              ref={menuButtonRef}
              className={`lg:hidden p-2.5 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${iconBtnClass}`}
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              type="button"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </Container>

        <div
          ref={mobileMenuRef}
          id="mobile-menu"
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "max-h-[32rem] opacity-100 border-t border-gray-100" : "max-h-0 opacity-0"}`}
        >
          <div className="bg-white/98 backdrop-blur-md">
            <Container>
              <div className="flex flex-col gap-1 py-4">
                {navLinks.map((link) => {
                  const external = isExternalHref(link.href);
                  return (
                    <a
                      key={`m-${link.href}-${link.label}`}
                      href={link.href}
                      className="px-4 py-3 text-text hover:text-primary hover:bg-gray-50 rounded-lg transition-colors font-medium"
                      onClick={closeMobileMenu}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {link.label}
                    </a>
                  );
                })}
                {(phone || address) && (
                  <div className="mt-2 pt-3 border-t border-gray-100 flex flex-col gap-1">
                    {phone && (
                      <a href={getTelLink(phone)} className="flex items-center gap-3 px-4 py-3 text-text hover:text-primary hover:bg-gray-50 rounded-lg transition-colors" onClick={closeMobileMenu}>
                        <Phone className="w-5 h-5 text-primary flex-shrink-0" aria-hidden="true" />
                        <span>{phone}</span>
                      </a>
                    )}
                    {address && (
                      <div className="flex items-start gap-3 px-4 py-3 text-text-muted">
                        <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="text-sm leading-snug">{address}</span>
                      </div>
                    )}
                  </div>
                )}
                <div className="pt-3 px-1">
                  <Button asChild variant="primary" className="w-full">
                    <a href={ctaHref} onClick={closeMobileMenu} {...(isExternalCta ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{ctaText}</a>
                  </Button>
                </div>
              </div>
            </Container>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
