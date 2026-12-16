import { useState, useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { Container, Section, SectionHeader } from "../components/ui/Container";
import Button from "../components/ui/Button";
import { getInitials } from "../lib/utils";

export function TestimonialsSection({ config }) {
  const {
    title = "Lo que dicen nuestros alumnos y familias",
    subtitle = "Opiniones reales que generan confianza.",
    testimonials = [],
    className = "",
    autoPlay = true,
    autoPlayInterval = 5000,
    cta = { text: "Solicitar información", href: "#contacto" },
  } = config;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [itemsPerView, setItemsPerView] = useState(1);

  useEffect(() => {
    const updateItemsPerView = () => {
      setItemsPerView(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1);
    };
    updateItemsPerView();
    window.addEventListener("resize", updateItemsPerView);
    return () => window.removeEventListener("resize", updateItemsPerView);
  }, []);

  const maxIndex = Math.max(0, testimonials.length - itemsPerView);

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  const goTo = useCallback((index) => {
    setCurrentIndex(Math.max(0, Math.min(index, maxIndex)));
  }, [maxIndex]);

  // Auto-play
  useEffect(() => {
    if (!autoPlay) return;
    const interval = setInterval(next, autoPlayInterval);
    return () => clearInterval(interval);
  }, [autoPlay, autoPlayInterval, next]);

  const handleTouchStart = (e) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStart === null) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    if (Math.abs(diff) > 50) {
      diff > 0 ? next() : prev();
    }
    setTouchStart(null);
  };

  return (
    <Section id="testimonios" className={className} aria-labelledby="testimonios-heading"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <SectionHeader title={title} subtitle={subtitle} titleId="testimonios-heading" />
      
      <div className="relative">
        <div 
          className="flex gap-6 overflow-hidden"
          style={{ transform: "translateX(-" + (currentIndex * (100 / itemsPerView)) + "%)" }}
        >
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id} 
              className="flex-1 min-w-0"
              style={{ width: "calc(100% / " + itemsPerView + " - 24px)" }}
            >
              <article className="bg-white rounded-2xl border border-gray-100 p-6 h-full flex flex-col">
                <div className="flex items-center gap-4 mb-4">
                  {testimonial.avatar ? (
                    <img
                      src={testimonial.avatar}
                      alt=""
                      className="w-12 h-12 rounded-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <span
                      className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-heading font-semibold text-sm"
                      aria-hidden="true"
                    >
                      {getInitials(testimonial.name)}
                    </span>
                  )}
                  <div>
                    <h4 className="font-heading font-semibold text-text">{testimonial.name}</h4>
                    <p className="text-sm text-text-muted">{testimonial.role}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-1 mb-4" aria-label={"Valoración: " + testimonial.rating + " de 5 estrellas"}>
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={i < testimonial.rating ? "w-5 h-5 text-accent fill-current" : "w-5 h-5 text-gray-200"} 
                      aria-hidden="true" 
                    />
                  ))}
                </div>

                <blockquote className="relative flex-1">
                  <Quote className="absolute top-0 left-0 w-8 h-8 text-primary/20" aria-hidden="true" />
                  <p className="relative text-text-muted leading-relaxed">"{testimonial.text}"</p>
                </blockquote>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-text-muted">
                    <span className="font-medium text-text">{testimonial.project}</span>
                    <span>·</span>
                    <span>{testimonial.location}</span>
                  </div>
                  <span className="text-xs text-primary font-medium">Verificado</span>
                </div>
              </article>
            </div>
          ))}
        </div>

        {testimonials.length > itemsPerView && (
          <>
            <button
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white shadow-lg border border-gray-100 flex items-center justify-center text-text hover:text-primary transition-colors hidden sm:flex"
              onClick={prev}
              aria-label="Testimonios anteriores"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-12 h-12 rounded-full bg-white shadow-lg border border-gray-100 flex items-center justify-center text-text hover:text-primary transition-colors hidden sm:flex"
              onClick={next}
              aria-label="Siguientes testimonios"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}

        {testimonials.length > itemsPerView && (
          <div className="flex justify-center gap-2 mt-8" role="tablist" aria-label="Navegación testimonios">
            {Array.from({ length: maxIndex + 1 }, (_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === currentIndex}
                aria-label={"Ir al grupo de testimonios " + (i + 1)}
                onClick={() => goTo(i)}
                className={i === currentIndex ? "w-8 h-2.5 rounded-full bg-primary" : "w-2.5 h-2.5 rounded-full bg-gray-300 hover:bg-gray-400 transition-all"}
              />
            ))}
          </div>
        )}
      </div>

      <div className="mt-12 text-center">
        <p className="text-text-muted mb-4">¿Quieres que hablemos de tus objetivos?</p>
        <Button variant="primary" size="lg" href={cta.href}>
          {cta.text}
        </Button>
      </div>
    </Section>
  );
}