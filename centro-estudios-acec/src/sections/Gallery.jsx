import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";

/**
 * Galería editorial sin placeholders.
 * La primera imagen es la del hero; cuando hay imágenes nuevas, se excluye
 * automáticamente para no repetirla y se muestran primero las nuevas.
 */
export function GallerySection({ images = [], embedded = false }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const galleryImages = images.length > 1 ? images.slice(1) : images;

  if (!galleryImages.length) return null;

  const activeImage = activeIndex === null ? null : galleryImages[activeIndex];
  const showPrevious = () => setActiveIndex((current) => current === 0 ? galleryImages.length - 1 : current - 1);
  const showNext = () => setActiveIndex((current) => current === galleryImages.length - 1 ? 0 : current + 1);

  return (
    <section id="galeria" className={`gallery-section ${embedded ? "gallery-embedded" : ""} section-shell`} aria-labelledby="gallery-title">
      <div className="gallery-heading">
        <div>
          <p className="eyebrow"><span /> El espacio</p>
          <h2 id="gallery-title">Así se estudia en <em>ACEC.</em></h2>
        </div>
        <p>Un vistazo al centro y a los espacios donde cada alumno encuentra su ritmo.</p>
      </div>

      <div className={`gallery-grid gallery-count-${Math.min(galleryImages.length, 3)}`}>
        {galleryImages.map((image, index) => (
          <button
            className="gallery-card"
            type="button"
            key={image.src}
            onClick={() => setActiveIndex(index)}
            aria-label={`Ampliar: ${image.caption}`}
          >
            <img src={image.src} alt={image.alt} />
            <span className="gallery-caption">{image.caption}<ArrowUpRight size={17} /></span>
          </button>
        ))}
      </div>
      {galleryImages.length === 1 && (
        <div className="gallery-coming-soon">
          <span className="caption-dot" />
          <span><strong>Próximamente más fotografías del centro</strong><small>La fachada, las aulas y las zonas comunes se incorporarán aquí.</small></span>
        </div>
      )}

      {activeImage && (
        <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label="Vista ampliada de la galería" onClick={() => setActiveIndex(null)}>
          <button className="lightbox-close" type="button" onClick={() => setActiveIndex(null)} aria-label="Cerrar imagen"><X size={23} /></button>
          {galleryImages.length > 1 && <button className="lightbox-arrow lightbox-prev" type="button" onClick={(event) => { event.stopPropagation(); showPrevious(); }} aria-label="Imagen anterior"><ChevronLeft size={25} /></button>}
          <figure onClick={(event) => event.stopPropagation()}>
            <img src={activeImage.src} alt={activeImage.alt} />
            <figcaption>{activeImage.caption}</figcaption>
          </figure>
          {galleryImages.length > 1 && <button className="lightbox-arrow lightbox-next" type="button" onClick={(event) => { event.stopPropagation(); showNext(); }} aria-label="Imagen siguiente"><ChevronRight size={25} /></button>}
        </div>
      )}
    </section>
  );
}
