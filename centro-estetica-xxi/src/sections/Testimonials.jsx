import { useState, useCallback, useEffect, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { Section, SectionHeader } from '../components/ui/Container';
import Button from '../components/ui/Button';

export function TestimonialsSection({ config }) {
  const {
    title = 'Lo que dicen nuestras clientas',
    subtitle = 'La confianza de nuestras clientas avala nuestro trabajo.',
    items = [],
    className = '',
    autoPlay = true,
    autoPlayInterval = 5000,
  } = config || {};

  const testimonials = items;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [itemsPerView, setItemsPerView] = useState(1);

  useEffect(() => {
    const updateItemsPerView = () => {
      setItemsPerView(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1);
    };
    updateItemsPerView();
    window.addEventListener('resize', updateItemsPerView);
    return () => window.removeEventListener('resize', updateItemsPerView);
  }, []);

  const maxIndex = Math.max(0, testimonials.length - itemsPerView);

  useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  const goTo = useCallback((index) => {
    setCurrentIndex(Math.max(0, Math.min(index, maxIndex)));
  }, [maxIndex]);

  useEffect(() => {
    if (!autoPlay || testimonials.length <= itemsPerView) return;
    const interval = setInterval(next, autoPlayInterval);
    return () => clearInterval(interval);
  }, [autoPlay, autoPlayInterval, next, testimonials.length, itemsPerView]);

  const handleTouchStart = (e) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStart === null) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    if (Math.abs(diff) > 50) {
      if (diff > 0) next();
      else prev();
    }
    setTouchStart(null);
  };

  const visibleDots = useMemo(() => Array.from({ length: maxIndex + 1 }, (_, i) => i), [maxIndex]);

  if (!testimonials.length) return null;

  return (
    <Section
      id="testimonios"
      className={className}
      aria-labelledby="testimonios-heading"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <SectionHeader title={title} subtitle={subtitle} titleId="testimonios-heading" />

      <div className="relative overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)` }}
        >
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id || testimonial.name}
              className="flex-shrink-0 px-3"
              style={{ width: `${100 / itemsPerView}%` }}
            >
              <article className="bg-white rounded-2xl border border-gray-100 p-6 h-full flex flex-col shadow-sm">
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.avatar}
                    alt={`Foto de ${testimonial.name}`}
                    className="w-12 h-12 rounded-full object-cover bg-primary/10"
                    loading="lazy"
                  />
                  <div>
                    <h4 className="font-heading font-semibold text-text">{testimonial.name}</h4>
                    <p className="text-sm text-text-muted">{testimonial.role}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 mb-4" aria-label={`Valoración: ${testimonial.rating} de 5 estrellas`}>
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={i < testimonial.rating ? 'w-5 h-5 text-accent fill-current' : 'w-5 h-5 text-gray-200'}
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="relative flex-1">
                  <Quote className="absolute -top-1 -left-1 w-7 h-7 text-primary/15" aria-hidden="true" />
                  <p className="relative text-text-muted leading-relaxed pl-4">"{testimonial.text}"</p>
                </blockquote>

                <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                  <div className="text-sm text-text-muted">
                    <span className="font-medium text-text block sm:inline">{testimonial.project}</span>
                    {testimonial.location && <span className="hidden sm:inline"> · </span>}
                    {testimonial.location && <span className="block sm:inline">{testimonial.location}</span>}
                  </div>
                  <span className="text-xs text-primary font-medium whitespace-nowrap">Reseña verificada</span>
                </div>
              </article>
            </div>
          ))}
        </div>

        {testimonials.length > itemsPerView && (
          <>
            <button
              className="absolute left-0 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white shadow-lg border border-gray-100 flex items-center justify-center text-text hover:text-primary transition-colors hidden sm:flex"
              onClick={prev}
              aria-label="Testimonios anteriores"
              type="button"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              className="absolute right-0 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white shadow-lg border border-gray-100 flex items-center justify-center text-text hover:text-primary transition-colors hidden sm:flex"
              onClick={next}
              aria-label="Siguientes testimonios"
              type="button"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {testimonials.length > itemsPerView && (
        <div className="flex justify-center gap-2 mt-8" aria-label="Navegación de testimonios">
          {visibleDots.map((i) => (
            <button
              key={i}
              aria-label={`Ir al grupo de testimonios ${i + 1}`}
              aria-current={i === currentIndex ? 'true' : undefined}
              onClick={() => goTo(i)}
              type="button"
              className={i === currentIndex ? 'w-8 h-2.5 rounded-full bg-primary transition-all' : 'w-2.5 h-2.5 rounded-full bg-gray-300 hover:bg-gray-400 transition-all'}
            />
          ))}
        </div>
      )}

      <div className="mt-12 text-center">
        <p className="text-text-muted mb-4">¿Quieres vivir tu propia experiencia en Centro de Estética XXI?</p>
        <Button variant="primary" size="lg" href="#contacto">
          Reservar mi cita
        </Button>
      </div>
    </Section>
  );
}
