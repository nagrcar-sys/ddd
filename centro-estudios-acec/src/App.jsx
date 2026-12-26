import { useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  FlaskConical,
  GraduationCap,
  Layers3,
  MapPin,
  Menu,
  MessageCircle,
  MoveRight,
  Phone,
  X,
} from "lucide-react";
import { businessConfig as config } from "./data/businessConfig";

const iconMap = {
  book: BookOpen,
  layers: Layers3,
  flask: FlaskConical,
  graduation: GraduationCap,
};

function Logo({ compact = false }) {
  return (
    <a className="brand" href="#inicio" aria-label="Centro de Estudios ACEC, inicio">
      <span className="brand-mark">
        <img src={config.identity.logo} alt="" />
      </span>
      {!compact && (
        <span className="brand-copy">
          <strong>Centro de Estudios</strong>
          <b>ACEC</b>
        </span>
      )}
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Logo />
        <nav className={`main-nav ${open ? "is-open" : ""}`} aria-label="Navegación principal">
          {config.navigation.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a className="nav-cta" href={config.contact.people[0].whatsapp} target="_blank" rel="noreferrer">
            <MessageCircle size={16} aria-hidden="true" /> WhatsApp
          </a>
        </nav>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Cerrar menú" : "Abrir menú"}>
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="hero section-shell">
      <div className="hero-copy">
        <p className="eyebrow"><span /> {config.hero.eyebrow}</p>
        <h1>{config.hero.title}<span className="accent-dot">.</span></h1>
        <p className="hero-description">{config.hero.description}</p>
        <p className="hero-stages">{config.hero.stages}</p>
        <div className="hero-actions">
          <a className="button button-whatsapp" href={config.contact.people[0].whatsapp} target="_blank" rel="noreferrer">
            <MessageCircle size={18} /> Consultar por WhatsApp
          </a>
          <a className="button button-outline" href="#etapas">Ver etapas <MoveRight size={17} /></a>
        </div>
        <div className="hero-note">
          <span className="note-line" />
          <em>“{config.identity.tagline}”</em>
        </div>
      </div>
      <div className="hero-media">
        <div className="media-label">Aula ACEC <span>01 / 01</span></div>
        <img src="/images/1.jpg" alt="Aula del Centro de Estudios ACEC con pizarra y pupitres" />
        <div className="media-caption"><span className="caption-dot" /> Un espacio para concentrarte</div>
      </div>
    </section>
  );
}

function Stages() {
  return (
    <section id="etapas" className="stages-section section-shell">
      <div className="section-intro">
        <p className="eyebrow"><span /> Qué hacemos</p>
        <h2>Cada etapa, <em>su propio ritmo.</em></h2>
        <p>Un acompañamiento ajustado a lo que necesitas hoy para llegar más lejos mañana.</p>
      </div>
      <div className="stages-grid">
        {config.stages.map((stage) => {
          const Icon = iconMap[stage.icon];
          return (
            <article className="stage-card" key={stage.name}>
              <div className="stage-top"><span>{stage.number}</span><Icon size={22} strokeWidth={1.7} /></div>
              <h3>{stage.name}</h3>
              <p>{stage.description}</p>
              <a href="#contacto" aria-label={`Consultar sobre ${stage.name}`}><ArrowUpRight size={19} /></a>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section id="centro" className="why-section">
      <div className="section-shell why-layout">
        <div className="why-heading">
          <p className="eyebrow light"><span /> El centro</p>
          <h2>Estudiar mejor también es sentirse <em>acompañado.</em></h2>
        </div>
        <div className="why-content">
          <p className="why-lead">En ACEC combinamos exigencia y cercanía para que cada alumno entienda, avance y gane confianza.</p>
          <div className="benefits-list">
            {config.benefits.map((benefit) => (
              <div className="benefit" key={benefit.label}>
                <span className="benefit-number">{benefit.label}</span>
                <div><h3>{benefit.title}</h3><p>{benefit.description}</p></div>
                <Check size={18} aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [recipient, setRecipient] = useState(config.contact.people[0].digits);
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const selected = config.contact.people.find((person) => person.digits === recipient);
    const text = `Hola, soy ${form.get("name")}. Me interesa ${form.get("stage")}. ${form.get("question")}`;
    window.open(`https://wa.me/${selected.digits}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <section id="contacto" className="contact-section section-shell">
      <div className="contact-heading">
        <p className="eyebrow"><span /> Hablemos</p>
        <h2>Tu próximo paso empieza con una <em>pregunta.</em></h2>
        <p>Cuéntanos qué necesitas y elige con quién quieres hablar directamente.</p>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>Tu nombre<input name="name" required placeholder="Nombre y apellidos" /></label>
          <label>Etapa educativa<select name="stage" defaultValue="Bachillerato" required>
            {config.stages.map((stage) => <option key={stage.name}>{stage.name}</option>)}
          </select><ChevronDown className="select-icon" size={17} /></label>
        </div>
        <label>¿En qué podemos ayudarte?<textarea name="question" required rows="3" placeholder="Escribe aquí tu duda..." /></label>
        <div className="form-bottom">
          <fieldset>
            <legend>Enviar a</legend>
            <div className="people-options">
              {config.contact.people.map((person) => (
                <label className={`person-option ${recipient === person.digits ? "selected" : ""}`} key={person.digits}>
                  <input type="radio" name="recipient" value={person.digits} checked={recipient === person.digits} onChange={(event) => setRecipient(event.target.value)} />
                  <span>{person.name}</span><small>{person.phone}</small>
                </label>
              ))}
            </div>
          </fieldset>
          <button className="button button-whatsapp submit-button" type="submit"><MessageCircle size={18} /> Abrir WhatsApp</button>
        </div>
        {sent && <p className="sent-message" role="status">Se ha preparado tu mensaje en WhatsApp.</p>}
      </form>
    </section>
  );
}

function Location() {
  return (
    <section id="ubicacion" className="location-section">
      <div className="section-shell location-layout">
        <div>
          <p className="eyebrow"><span /> Encuéntranos</p>
          <h2>En el centro de <em>Bailén.</em></h2>
          <div className="address-block">
            <MapPin size={20} /><div><strong>{config.contact.address}</strong><span>Plus Code: {config.contact.plusCode}</span></div>
          </div>
          <div id="horario" className="hours-block"><strong>Horario</strong><span>{config.contact.hours}</span></div>
          <a className="text-link" href={config.contact.mapUrl} target="_blank" rel="noreferrer">Abrir en Google Maps <ArrowUpRight size={17} /></a>
        </div>
        <div className="map-frame"><iframe title="Mapa de Centro de Estudios ACEC" src={config.contact.mapEmbedUrl} loading="lazy" /></div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-grid">
        <div><Logo compact /><p>{config.identity.tagline}</p></div>
        <div className="footer-contact"><strong>Contacto directo</strong>{config.contact.people.map((person) => <a key={person.digits} href={person.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={15} /> {person.name} · {person.phone}</a>)}</div>
        <div className="footer-links"><strong>Información</strong>{config.footerLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}</div>
      </div>
      <div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} Centro de Estudios ACEC</span><span>Bailén, Jaén</span></div>
    </footer>
  );
}

export default function App() {
  return <><Header /><main><Hero /><Stages /><WhyUs /><Contact /><Location /></main><Footer /><a className="floating-whatsapp" href={config.contact.people[0].whatsapp} target="_blank" rel="noreferrer" aria-label="Contactar por WhatsApp"><MessageCircle size={21} /></a></>;
}
