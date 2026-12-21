import { useState, useMemo, useEffect } from "react";
import { Expand, ChevronLeft, ChevronRight, X, ImagePlus } from "lucide-react";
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

  useEffect(() => {
    if (!selectedImage) return undefined;
    const onKeyDown = (event) => { if (event.key === "Escape") closeLightbox(); };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selectedImage]);

  return (
    <>
      <Section id={sectionId} className={`bg-[#FBF9F6] ${className}`} aria-labelledby={`${sectionId}-heading`}>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 sm:mb-12">
          <SectionHeader
            eyebrow="El centro y su método"
            title={title}
            subtitle={subtitle}
            titleId={`${sectionId}-heading`}
            align="left"
            className="mb-0 max-w-2xl"
          />
          <div className="flex items-center gap-3 text-sm text-text-muted lg:pb-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-white border border-primary/[0.08] px-3 py-1.5">
              <ImagePlus className="w-4 h-4 text-primary" aria-hidden="true" />
              Preparado para fotos reales del centro
            </span>
          </div>
        </div>

        {categories.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Filtrar por categoría">
            {["Todos", ...categories].map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => changeCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${activeCategory === cat ? "bg-primary text-white shadow-sm" : "border border-primary/10 text-text-muted hover:border-primary/25 hover:text-primary bg-white"}`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-5">
          {visibleItems.map((image, index) => {
            const featured = index === 0 && activeCategory === "Todos";
            const span = featured ? "lg:col-span-7 lg:row-span-2" : index < 3 ? "lg:col-span-5" : "lg:col-span-4";
            return (
              <article
                key={image.id || index}
                className={`group relative overflow-hidden rounded-2xl cursor-pointer bg-[#F0EBE4] border border-primary/[0.08] shadow-[0_1px_2px_rgba(16,32,58,0.03)] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${span}`}
                role="button"
                data-photo-slot={image.photoSlot || undefined}
                onClick={() => openLightbox(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openLightbox(index);
                  }
                }}
                tabIndex={0}
                aria-label={`Ver ${image.title || "imagen"} en detalle`}
              >
                <div className={`relative ${featured ? "aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[34rem]" : "aspect-[4/3]"}`}>
                  <img
                    src={image.src}
                    alt={image.alt || image.title || "Imagen de la galería"}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A234F]/85 via-[#0A234F]/20 to-transparent" aria-hidden="true" />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    {image.category && (
                      <span className="inline-flex items-center text-[11px] font-semibold text-white/90 mb-2 uppercase tracking-[0.16em]">
                        {image.category}
                      </span>
                    )}
                    {image.title && <h3 className="text-white font-heading font-semibold text-xl sm:text-2xl leading-tight tracking-tight max-w-[18ch]">{image.title}</h3>}
                  </div>
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#0A234F]/75 border border-white/35 flex items-center justify-center text-white shadow-sm transition-colors duration-200 group-hover:bg-[#0A234F] group-focus-visible:bg-[#0A234F] group-focus-visible:ring-2 group-focus-visible:ring-white" aria-hidden="true">
                    <Expand className="w-5 h-5" aria-hidden="true" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-primary/[0.08] pt-6">
          <p className="text-sm text-text-muted max-w-xl leading-relaxed">
            Mostramos ilustraciones de apoyo mientras incorporamos fotografía real de aulas y sesiones. La estructura ya está lista para sustituirlas sin tocar el diseño.
          </p>
          {cta?.text && cta?.href && (
            <Button asChild variant="outline" size="md" className="self-start sm:self-auto">
              <a href={cta.href} {...(isExternalHref(cta.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {cta.text}
              </a>
            </Button>
          )}
        </div>
      </Section>

      {selectedImage && (
        <div
          className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center bg-[#0E1A2B]/96 p-4"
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
            <img src={selectedImage.src} alt={selectedImage.alt || selectedImage.title || "Imagen ampliada"} className="max-w-full max-h-[80vh] object-contain rounded-lg" />
          </div>
          {visibleItems.length > 1 && (
            <button className="absolute right-4 w-12 h-12 rounded-full bg-white/10 items-center justify-center text-white hover:bg-white/20 transition-colors hidden sm:flex" onClick={(e) => { e.stopPropagation(); nextImage(); }} aria-label="Imagen siguiente">
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center text-white max-w-2xl px-4">
            {selectedImage.category && <span className="text-xs text-accent-light font-medium uppercase tracking-[0.16em]">{selectedImage.category}</span>}
            {selectedImage.title && <h3 className="text-xl font-heading font-semibold mt-1">{selectedImage.title}</h3>}
            {visibleItems.length > 1 && <p className="text-white/60 text-sm mt-1 tabular-nums">{currentIndex + 1} / {visibleItems.length}</p>}
          </div>
        </div>
      )}
    </>
  );
}
