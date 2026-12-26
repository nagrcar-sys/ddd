import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { Logo } from "./Header";

function LegalModal({ type, onClose }) {
  const privacy = type === "privacidad";
  return <div className="legal-backdrop" role="presentation" onClick={onClose}>
    <article className="legal-modal" role="dialog" aria-modal="true" aria-labelledby="legal-title" onClick={(event) => event.stopPropagation()}>
      <button className="legal-close" onClick={onClose} aria-label="Cerrar"><X size={20} /></button>
      <p className="eyebrow"><span /> Información legal</p>
      <h2 id="legal-title">{privacy ? "Política de privacidad" : "Aviso Legal"}</h2>
      <p className="legal-pending">Documento preparado para completar con los datos fiscales y de contacto confirmados por el cliente.</p>
      <h3>{privacy ? "Responsable del tratamiento" : "Datos identificativos"}</h3>
      <p><strong>Pendiente de completar:</strong> razón social o titular, NIF/CIF, domicilio fiscal y correo electrónico de contacto.</p>
      <h3>{privacy ? "Finalidad y comunicación" : "Condiciones de uso"}</h3>
      <p>{privacy ? "Los datos enviados mediante WhatsApp se utilizarán únicamente para responder a la consulta del usuario. La base legal, los plazos de conservación y los destinatarios deberán ser confirmados por el responsable." : "El contenido, la titularidad, la propiedad intelectual y las condiciones definitivas de este sitio deberán ser revisados y completados por el responsable del centro."}</p>
      <h3>Contacto para ejercer derechos</h3>
      <p><strong>Pendiente de completar:</strong> correo electrónico y canal postal para solicitudes de acceso, rectificación, supresión u otros derechos.</p>
    </article>
  </div>;
}

export function Footer({ config }) {
  const [legal, setLegal] = useState(null);
  return <footer className="site-footer">
    <div className="section-shell footer-grid">
      <div><Logo config={config} compact /><p>{config.identity.tagline}</p></div>
      <div className="footer-contact"><strong>Contacto directo</strong>{config.contact.people.map((person) => <a key={person.digits} href={person.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={15} /> {person.name} · {person.phone}</a>)}</div>
      <div className="footer-links"><strong>Información</strong><button onClick={() => setLegal("aviso")}>Aviso Legal</button><button onClick={() => setLegal("privacidad")}>Privacidad</button></div>
      <div className="footer-location"><strong>Visítanos</strong><span>{config.contact.address}</span><span>{config.contact.hours}</span><a href="#ubicacion">Cómo llegar <span aria-hidden="true">↗</span></a></div>
    </div>
    <div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} Centro de Estudios ACEC</span><span>Bailén, Jaén</span></div>
    {legal && <LegalModal type={legal} onClose={() => setLegal(null)} />}
  </footer>;
}
