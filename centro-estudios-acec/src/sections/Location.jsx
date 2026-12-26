import { ArrowUpRight, MapPin } from "lucide-react";

export function LocationSection({ config }) {
  return <section id="ubicacion" className="location-section">
    <div className="section-shell location-layout">
      <div><p className="eyebrow"><span /> Encuéntranos</p><h2>En el centro de <em>Bailén.</em></h2><div className="address-block"><MapPin size={20} /><div><strong>{config.contact.address}</strong><span>Plus Code: {config.contact.plusCode}</span></div></div><div id="horario" className="hours-block"><strong>Horario</strong><span>{config.contact.hours}</span></div><a className="text-link" href={config.contact.mapUrl} target="_blank" rel="noreferrer">Abrir en Google Maps <ArrowUpRight size={17} /></a></div>
      <div className="map-frame"><iframe title="Mapa de Centro de Estudios ACEC" src={config.contact.mapEmbedUrl} loading="lazy" /></div>
    </div>
  </section>;
}
