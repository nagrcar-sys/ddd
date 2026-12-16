import { useState, useEffect, useRef, useCallback } from "react";
import { Menu, X, Phone, MapPin } from "lucide-react";
import Button from "../ui/Button";
import { Container } from "../ui/Container";
import { getTelLink } from "../../lib/utils";

const Header = ({
  businessName = "Academia Vanessa",
  logo,
  phone = "",
  address = "",
  navigation = [],
  ctaText = "Contactar",
  ctaHref = "#contacto",
  primaryColor = "primary"
}) => {
  const telHref = phone ? getTelLink(phone) : "";

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef(null);
  const menuButtonRef = useRef(null);
  const lastFocusedElement = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  const handleKeyDown = useCallback((e) => {
    if (e.key === "Escape" && isMobileMenuOpen) {
      closeMobileMenu();
    }
    if (e.key === "Tab" && isMobileMenuOpen && mobileMenuRef.current) {
      const focusableElements = mobileMenuRef.current.querySelectorAll(
        "a[href], button, input, select, textarea, [tabindex]:not([tabindex=\"-1\"])"
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
  }, [isMobileMenuOpen, closeMobileMenu]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      lastFocusedElement.current = document.activeElement;
      document.body.style.overflow = "hidden";
      document.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen, handleKeyDown]);

  const navLinks = navigation.length > 0 ? navigation : [
    { label: "Inicio", href: "#inicio" },
    { label: "Servicios", href: "#servicios" },
    { label: "Beneficios", href: "#beneficios" },
    { label: "Galería", href: "#galeria" },
    { label: "Testimonios", href: "#testimonios" },
    { label: "Contacto", href: "#contacto" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/95 backdrop-blur-sm shadow-sm" : "bg-transparent"}`}
      role="banner"
    >
      <nav className="relative" aria-label="Navegación principal">
        <Container>
          <div className="flex items-center justify-between h-16 lg:h-20">
            <div className="flex items-center gap-3">
              {logo ? (
                <img src={logo} alt={businessName + " - Logo"} className="h-10 w-auto" />
              ) : (
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                  <span className="text-white font-heading font-bold text-xl">
                    {businessName.charAt(0)}
                  </span>
                </div>
              )}
              <span className="font-heading font-bold text-xl text-text hidden sm:block">
                {businessName}
              </span>
            </div>

            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-text-muted hover:text-primary transition-colors font-medium text-sm"
                >
                  {link.label}
                </a>
              ))}
              {(phone || address) && (
                <div className="flex items-center gap-4 ml-4 border-l border-gray-200 pl-4">
                  {phone && (
                    <a
                      href={telHref}
                      className="flex items-center gap-2 text-sm text-text-muted hover:text-primary transition-colors"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      <span>{phone}</span>
                    </a>
                  )}
                  {address && (
                    <span className="flex items-center gap-2 text-sm text-text-muted">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                      <span>{address}</span>
                    </span>
                  )}
                </div>
              )}
              <Button
                variant="primary"
                size="md"
                href={ctaHref}
                className="hidden lg:inline-flex"
              >
                {ctaText}
              </Button>
            </div>

            <button
              ref={menuButtonRef}
              className="lg:hidden p-2 rounded-lg text-text hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </Container>

        <div
          ref={mobileMenuRef}
          id="mobile-menu"
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
          role="navigation"
          aria-label="Menú móvil"
        >
          <Container>
            <div className="flex flex-col gap-2 pt-4 border-t border-gray-100">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-4 py-3 text-text hover:text-primary hover:bg-gray-50 rounded-lg transition-colors font-medium"
                  onClick={closeMobileMenu}
                >
                  {link.label}
                </a>
              ))}
              {(phone || address) && (
                <div className="pt-4 border-t border-gray-100 flex flex-col gap-3">
                  {phone && (
                    <a
                      href={telHref}
                      className="flex items-center gap-3 px-4 py-3 text-text hover:text-primary hover:bg-gray-50 rounded-lg transition-colors"
                      onClick={closeMobileMenu}
                    >
                      <Phone className="w-5 h-5 text-primary" aria-hidden="true" />
                      <span>{phone}</span>
                    </a>
                  )}
                  {address && (
                    <span className="flex items-center gap-3 px-4 py-3 text-text-muted">
                      <MapPin className="w-5 h-5 text-primary" aria-hidden="true" />
                      <span>{address}</span>
                    </span>
                  )}
                </div>
              )}
              <Button
                variant="primary"
                href={ctaHref}
                className="w-full mt-2"
                onClick={closeMobileMenu}
              >
                {ctaText}
              </Button>
            </div>
          </Container>
        </div>
      </nav>
    </header>
  );
};

export default Header;