import { ArrowUpRight, BookOpen, FlaskConical, GraduationCap, Layers3 } from "lucide-react";

const iconMap = { book: BookOpen, layers: Layers3, flask: FlaskConical, graduation: GraduationCap };

export function ServicesSection({ config, onStageSelect }) {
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
            <a className="stage-card" href="#contacto" key={stage.name} onClick={() => onStageSelect(stage.name)}>
              <div className="stage-top"><span>{stage.number}</span><Icon size={22} strokeWidth={1.7} /></div>
              <div className="stage-card-copy"><h3>{stage.name}</h3><p>{stage.description}</p></div>
              <span className="stage-card-arrow" aria-hidden="true"><ArrowUpRight size={19} /></span>
            </a>
          );
        })}
      </div>
    </section>
  );
}

export function BenefitsSection({ config, gallery }) {
  return (
    <section id="centro" className="why-section">
      <div className="section-shell why-layout">
        <div className="why-heading"><p className="eyebrow light"><span /> El centro</p><h2>Estudiar mejor también es sentirse <em>acompañado.</em></h2></div>
        <div className="why-content">
          <p className="why-lead">En ACEC combinamos exigencia y cercanía para que cada alumno entienda, avance y gane confianza.</p>
          <div className="benefits-list">
            {config.benefits.map((benefit) => <div className="benefit" key={benefit.label}><span className="benefit-number">{benefit.label}</span><div><h3>{benefit.title}</h3><p>{benefit.description}</p></div><span className="benefit-check" aria-hidden="true">✓</span></div>)}
          </div>
        </div>
      </div>
      {gallery}
    </section>
  );
}
