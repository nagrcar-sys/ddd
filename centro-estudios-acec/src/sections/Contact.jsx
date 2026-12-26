import { useEffect, useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";

export function ContactSection({ config, selectedStage }) {
  const [recipient, setRecipient] = useState(config.contact.people[0].digits);
  const [sent, setSent] = useState(false);
  const [stageValue, setStageValue] = useState(selectedStage || "Bachillerato");
  useEffect(() => {
    if (selectedStage) setStageValue(selectedStage);
  }, [selectedStage]);

  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const selected = config.contact.people.find((person) => person.digits === recipient) || config.contact.people[0];
    const name = String(form.get("name") || "").trim();
    const stage = String(form.get("stage") || "").trim();
    const question = String(form.get("question") || "").trim();
    const text = [`Hola, soy ${name}.`, `Etapa educativa: ${stage}.`, `Consulta: ${question}`].join("\n");
    window.open(`https://wa.me/${selected.digits}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <section id="contacto" className="contact-section section-shell">
      <div className="contact-heading"><p className="eyebrow"><span /> Hablemos</p><h2>Tu próximo paso empieza con una <em>pregunta.</em></h2><p>Cuéntanos qué necesitas y elige con quién quieres hablar directamente.</p></div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label htmlFor="contact-name">Tu nombre<input id="contact-name" name="name" required placeholder="Nombre y apellidos" /></label>
          <label htmlFor="contact-stage">Etapa educativa
            <span className="select-wrap"><select id="contact-stage" name="stage" value={stageValue} onChange={(event) => setStageValue(event.target.value)} required>{config.stages.map((stage) => <option key={stage.name} value={stage.name}>{stage.name}</option>)}</select><ChevronDown className="select-icon" size={17} aria-hidden="true" /></span>
          </label>
        </div>
        <label htmlFor="contact-question">¿En qué podemos ayudarte?<textarea id="contact-question" name="question" required rows="3" placeholder="Escribe aquí tu duda..." /></label>
        <div className="form-bottom">
          <fieldset><legend>Enviar a</legend><div className="people-options">
            {config.contact.people.map((person) => <label className={`person-option ${recipient === person.digits ? "selected" : ""}`} key={person.digits}><input type="radio" name="recipient" value={person.digits} checked={recipient === person.digits} onChange={(event) => setRecipient(event.target.value)} /><span className="radio-mark" aria-hidden="true" /><span>{person.name}</span><small>{person.phone}</small></label>)}
          </div></fieldset>
          <button className="button button-whatsapp submit-button" type="submit"><MessageCircle size={18} /> Abrir WhatsApp</button>
        </div>
        {sent && <p className="sent-message" role="status">Se ha preparado tu mensaje en WhatsApp.</p>}
      </form>
    </section>
  );
}
