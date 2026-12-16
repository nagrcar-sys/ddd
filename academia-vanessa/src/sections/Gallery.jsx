import { useState } from "react";
import { Expand, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Container, Section, SectionHeader } from "../components/ui/Container";
import Button from "../components/ui/Button";

export function GallerySection({ config }) {
  const {
    title,
    subtitle,
    items,
    className = "",
    sectionId = "galeria",
    cta = { text: "Consultar disponibilidad", href: "#contacto" },
  } = config;
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState("Todos");

  const categories = [...new Set(items.map((img) => img.category))];
  const visibleItems = activeCategory === "Todos"
    ? items
    : items.filter((img) => img.category === activeCategory);

  const changeCategory = (category) => {
    setActiveCategory(category);
    setCurrentIndex(0);
    setSelectedImage(null);
    document.body.style.overflow = "";
  };

  const openLightbox = (index) => {
    const image = visibleItems[index];
    if (!image) return;
    setCurrentIndex(index);
    setSelectedImage(image);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = "";
  };

  const nextImage = () => {
    if (!visibleItems.length) return;
    const next = (currentIndex + 1) % visibleItems.length;
    setCurrentIndex(next);
    setSelectedImage(visibleItems[next]);
  };

  const prevImage = () => {
    if (!visibleItems.length) return;
    const prev = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    setCurrentIndex(prev);
    setSelectedImage(visibleItems[prev]);
  };

  return (
    <>
      <Section id={sectionId} className={className} aria-labelledby={`${sectionId}-heading`}>
        <SectionHeader title={title} subtitle={subtitle} titleId={`${sectionId}-heading`} />

        {categories.length > 1 && (
          <div className="flex flex-wrap justify-center gap-2 mb-8" role="tablist" aria-label="Filtrar por categoría">
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "Todos"}
              onClick={() => changeCategory("Todos")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === "Todos" ? "bg-primary text-white" : "border border-gray-300 text-text-muted hover:border-primary hover:text-primary"}`}
            >
              Todos
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => changeCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === cat ? "bg-primary text-white" : "border border-gray-300 text-text-muted hover:border-primary hover:text-primary"}`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" role="list">
          {visibleItems.map((image, index) => (
            <article
              key={image.id}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer bg-gray-100"
              role="listitem"
              onClick={() => openLightbox(index)}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && openLightbox(index)}
              tabIndex={0}
              aria-label={"Ver " + image.title + " en detalle"}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <span className="text-xs font-medium text-accent mb-1">{image.category}</span>
                <h3 className="text-white font-heading font-semibold">{image.title}</h3>
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Expand className="w-5 h-5 text-white" aria-hidden="true" />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button variant="outline" size="lg" href={cta.href} className="px-8 py-3">
            {cta.text}
          </Button>
        </div>
      </Section>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title + " - " + selectedImage.category}
          onClick={closeLightbox}
        >
          <button
            className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            onClick={(e) => { e.stopPropagation(); closeLightbox(); }}
            aria-label="Cerrar"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            className="absolute left-4 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors hidden sm:flex"
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
            aria-label="Imagen anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="relative max-w-5xl max-h-[85vh] w-full">
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-w-full max-h-[85vh] object-contain"
            />
          </div>

          <button
            className="absolute right-4 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors hidden sm:flex"
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
            aria-label="Imagen siguiente"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center text-white max-w-2xl px-4">
            <span className="text-xs text-accent font-medium">{selectedImage.category}</span>
            <h3 className="text-xl font-heading font-semibold mt-1">{selectedImage.title}</h3>
          </div>
        </div>
      )}
    </>
  );
}