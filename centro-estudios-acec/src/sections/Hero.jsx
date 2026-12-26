import { MessageCircle, MoveRight } from "lucide-react";

export function HeroSection({ config }) {
  return (
    <section id="inicio" className="hero section-shell">
      <div className="hero-copy">
        <p className="eyebrow"><span /> {config.hero.eyebrow}</p>
        <h1>{config.hero.title}<span className="accent-dot">.</span></h1>
        <p className="hero-description">{config.hero.description}</p>
        <p className="hero-stages">{config.hero.stages}</p>
        <div className="hero-actions">
          <a className="button button-whatsapp" href={config.contact.people[0].whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Consultar por WhatsApp</a>
          <a className="button button-outline" href="#etapas">Ver etapas <MoveRight size={17} /></a>
        </div>
        <div className="hero-note"><span className="note-line" /><em>“{config.identity.tagline}”</em></div>
        <div className="hero-highlights" aria-label="Puntos destacados">
          {config.hero.highlights.map((highlight) => <span key={highlight}><i />{highlight}</span>)}
        </div>
      </div>
      <div className="hero-media">
        <div className="media-label">Aula ACEC</div>
        <img src="/images/1.jpg" alt="Aula del Centro de Estudios ACEC con pizarra y pupitres" />
        <div className="media-caption"><span className="caption-dot" /> Un espacio para concentrarte</div>
      </div>
    </section>
  );
}
