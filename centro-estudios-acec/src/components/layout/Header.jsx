import { useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";

export function Logo({ config, compact = false }) {
  return (
    <a className="brand" href="#inicio" aria-label="Centro de Estudios ACEC, inicio">
      <span className="brand-mark"><img className="brand-logo h-11 md:h-12" src={config.identity.logo} alt="" /></span>
      {!compact && <span className="brand-copy"><strong>Centro de Estudios</strong><b>ACEC</b></span>}
    </a>
  );
}

export function Header({ config }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Logo config={config} />
        <nav className={`main-nav ${open ? "is-open" : ""}`} aria-label="Navegación principal">
          {config.navigation.map((link) => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
          <a className="nav-cta" href={config.contact.people[0].whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={16} aria-hidden="true" /> WhatsApp</a>
        </nav>
        <button className="menu-toggle" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? "Cerrar menú" : "Abrir menú"}>
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
    </header>
  );
}
