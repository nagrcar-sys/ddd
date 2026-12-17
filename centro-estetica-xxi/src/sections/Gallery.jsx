import { useState, useMemo } from "react";
import { Expand, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Container, Section, SectionHeader } from "../components/ui/Container";
import Button from "../components/ui/Button";
import { isExternalHref } from "../lib/utils";

export function GallerySection({ config }) {
  const { title, subtitle, items = [], className = "", sectionId = "galeria", cta, layout = "grid" } = config || {};
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState("Todos");

  const categories = useMemo(() => [...new Set(items.map((img) => img.category).filter(Boolean))], [items]);
  const visibleItems = activeCategory === "Todos" ? items : items.filter((img) => img.category === activeCategory);

  const openLightbox = (index) => {
    const image = visibleItems[index];
    if (!image) return;
    setCurrentIndex(index);
    setSelectedImage(image);
    document.body.style.overflow = "hidden";
  };
  const closeLightbox = () => { setSelectedImage(null); document.body.style.overflow = ""; };
  const showAt = (index) => { const item = visibleItems[index]; if (!item) return; setCurrentIndex(index); setSelectedImage(item); };
  const nextImage = () => visibleItems.length && showAt((currentIndex + 1) % visibleItems.length);
  const prevImage = () => visibleItems.length && showAt((currentIndex - 1 + visibleItems.length) % visibleItems.length);
  const changeCategory = (category) => { setActiveCategory(category); setCurrentIndex(0); closeLightbox(); };

  const isMasonry = layout === "masonry";

  return (
    <>
      <Section id={sectionId} className={`bg-background ${className}`} aria-labelledby={`${sectionId}-heading`}>
        <SectionHeader title={title} subtitle={subtitle} titleId={`${sectionId}-heading`} />

        {categories.length > 1 && (
          <div className="flex flex-wrap justify-center gap-2 mb-10" role="tablist" aria-label="Filtrar por categoría">
            {["Todos", ...categories].map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => changeCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === cat ? "bg-primary text-white" : "border border-gray-200 text-text-muted hover:border-primary hover:text-primary bg-white"}`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <div className={isMasonry ? "columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance]" : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"}>
          {visibleItems.map((image, index) => (
            <article
              key={image.id || index}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer bg-gray-100 border border-gray-100 ${isMasonry ? "mb-4 break-inside-avoid" : "aspect-[4/3]"}`}
              role="listitem"
              onClick={() => openLightbox(index)}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && openLightbox(index)}
              tabIndex={0}
              aria-label={`Ver ${image.title || "imagen"} en detalle`}
            >
              <img
                src={image.src}
                alt={image.alt || image.title || "Imagen de la galería"}
                className={`${isMasonry ? "w-full h-auto" : "w-full h-full object-cover"} transition-transform duration-500 group-hover:scale-[1.03]`}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                {image.category && <span className="text-xs font-medium text-accent-light mb-1 uppercase tracking-wide">{image.category}</span>}
                {image.title && <h3 className="text-white font-heading font-semibold text-lg leading-snug">{image.title}</h3>}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Expand className="w-5 h-5 text-white" aria-hidden="true" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {cta?.text && cta?.href && (
          <div className="mt-10 text-center">
            <Button variant="outline" size="lg" href={cta.href} {...(isExternalHref(cta.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {cta.text}
            </Button>
          </div>
        )}
      </Section>

      {selectedImage && (
        <div
          className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center bg-black/95 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title || "Imagen ampliada"}
          onClick={closeLightbox}
        >
          <button className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors" onClick={(e) => { e.stopPropagation(); closeLightbox(); }} aria-label="Cerrar">
            <X className="w-6 h-6" />
          </button>
          {visibleItems.length > 1 && (
            <button className="absolute left-4 w-12 h-12 rounded-full bg-white/10 items-center justify-center text-white hover:bg-white/20 transition-colors hidden sm:flex" onClick={(e) => { e.stopPropagation(); prevImage(); }} aria-label="Imagen anterior">
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}
          <div className="relative max-w-5xl max-h-[85vh] w-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage.src} alt={selectedImage.alt || selectedImage.title || "Imagen ampliada"} className="max-w-full max-h-[85vh] object-contain rounded-lg" />
          </div>
          {visibleItems.length > 1 && (
            <button className="absolute right-4 w-12 h-12 rounded-full bg-white/10 items-center justify-center text-white hover:bg-white/20 transition-colors hidden sm:flex" onClick={(e) => { e.stopPropagation(); nextImage(); }} aria-label="Imagen siguiente">
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center text-white max-w-2xl px-4">
            {selectedImage.category && <span className="text-xs text-accent-light font-medium uppercase tracking-wide">{selectedImage.category}</span>}
            {selectedImage.title && <h3 className="text-xl font-heading font-semibold mt-1">{selectedImage.title}</h3>}
            {visibleItems.length > 1 && <p className="text-white/60 text-sm mt-1">{currentIndex + 1} / {visibleItems.length}</p>}
          </div>
        </div>
      )}
    </>
  );
}
