import { useState, useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, Quote, UserRound, ExternalLink } from "lucide-react";
import { Container, Section, SectionHeader } from "../components/ui/Container";
import Button from "../components/ui/Button";
import { isExternalHref } from "../lib/utils";

function Stars({ rating = 5 }) {
  const safe = Math.max(0, Math.min(5, Number(rating) || 0));
  return (
    <div className="flex items-center gap-1" aria-label={`Valoración: ${safe} de 5`}>
      {[...Array(5)].map((_, i) => (
        <Star key={i} className={i < safe ? "w-4 h-4 text-accent fill-current" : "w-4 h-4 text-gray-200"} aria-hidden="true" />
      ))}
    </div>
  );
}

function Avatar({ item }) {
  if (item?.avatar) {
    return <img src={item.avatar} alt="" className="w-12 h-12 rounded-full object-cover bg-gray-100" loading="lazy" />;
  }
  const initial = (item?.name || "C").trim().charAt(0).toUpperCase();
  return (
    <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold">
      {initial || <UserRound className="w-5 h-5" aria-hidden="true" />}
    </div>
  );
}

function TestimonialCard({ t }) {
  return (
    <article className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-7 h-full flex flex-col shadow-sm">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <Avatar item={t} />
          <div className="min-w-0">
            <h4 className="font-heading font-semibold text-text leading-tight">{t.name}</h4>
            {(t.role || t.location || t.date) && (
              <p className="text-sm text-text-muted">{[t.role, t.location, t.date].filter(Boolean).join(" · ")}</p>
            )}
          </div>
        </div>
        <Quote className="w-8 h-8 text-primary/15 flex-shrink-0" aria-hidden="true" />
      </div>
      <Stars rating={t.rating ?? 5} />
      <blockquote className="mt-4 flex-1">
        <p className="text-text-muted leading-relaxed">"{t.text}"</p>
      </blockquote>
      {(t.project || t.sourceLabel) && (
        <div className="pt-4 mt-5 border-t border-gray-100 flex items-center justify-between gap-3 text-sm">
          <span className="text-text-muted">{t.project || ""}</span>
          <span className="text-primary font-medium">{t.sourceLabel || "Reseña en Google"}</span>
        </div>
      )}
    </article>
  );
}

export function TestimonialsSection({ config }) {
  const {
    title = "Lo que dicen nuestros clientes",
    subtitle = "La confianza de quienes ya nos eligieron es nuestra mejor carta de presentación.",
    testimonials = [],
    items = [],
    className = "",
    autoPlay = true,
    autoPlayInterval = 6000,
    layout = "carousel",
    sectionId = "testimonios",
    cta,
    summary,
    googleReviewsUrl,
    googleReviewsLabel = "Ver todas las reseñas en Google",
  } = config || {};

  const list = Array.isArray(items) && items.length ? items : testimonials;
  const safeList = Array.isArray(list) ? list.filter(Boolean) : [];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [itemsPerView, setItemsPerView] = useState(1);

  useEffect(() => {
    const update = () => setItemsPerView(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => { setCurrentIndex(0); }, [itemsPerView, safeList.length]);

  const maxIndex = Math.max(0, safeList.length - itemsPerView);
  const next = useCallback(() => setCurrentIndex((p) => (p >= maxIndex ? 0 : p + 1)), [maxIndex]);
  const prev = useCallback(() => setCurrentIndex((p) => (p <= 0 ? maxIndex : p - 1)), [maxIndex]);
  const goTo = useCallback((i) => setCurrentIndex(Math.max(0, Math.min(i, maxIndex))), [maxIndex]);

  useEffect(() => {
    if (!autoPlay || layout !== "carousel" || safeList.length <= itemsPerView) return;
    const id = setInterval(next, autoPlayInterval);
    return () => clearInterval(id);
  }, [autoPlay, autoPlayInterval, next, layout, safeList.length, itemsPerView]);

  const onTouchStart = (e) => setTouchStart(e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touchStart === null) return;
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) (diff > 0 ? next() : prev());
    setTouchStart(null);
  };

  const showNav = layout === "carousel" && safeList.length > itemsPerView;
  const ctaExternal = isExternalHref(cta?.href || "");
  const googleExternal = isExternalHref(googleReviewsUrl || "");

  return (
    <Section id={sectionId} className={`bg-surface ${className}`} aria-labelledby={`${sectionId}-heading`}>
      <SectionHeader title={title} subtitle={subtitle} titleId={`${sectionId}-heading`} />
      <Container>
        {summary && (
          <div className="mb-10 flex flex-col items-center justify-center gap-3 text-center">
            <div className="inline-flex items-center gap-3 rounded-full border border-accent/30 bg-white px-5 py-3 shadow-sm">
              <div className="flex items-center gap-1" aria-hidden="true">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-accent fill-current" />
                ))}
              </div>
              <p className="text-sm sm:text-base font-semibold text-primary">
                {summary.ratingLabel || "5,0"} <span className="text-text-muted font-medium">· {summary.countLabel || "41 reseñas en Google Maps"}</span>
              </p>
            </div>
            {summary.note && <p className="text-sm text-text-muted">{summary.note}</p>}
          </div>
        )}

        {layout === "cards" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {safeList.map((t, i) => <TestimonialCard key={t.id || i} t={t} />)}
          </div>
        ) : (
          <div className="relative" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)` }}
              >
                {safeList.map((t, i) => (
                  <div key={t.id || i} className="flex-shrink-0 px-2 sm:px-3" style={{ width: `${100 / itemsPerView}%` }}>
                    <TestimonialCard t={t} />
                  </div>
                ))}
              </div>
            </div>

            {showNav && (
              <>
                <button className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 sm:-translate-x-4 w-11 h-11 rounded-full bg-white shadow-lg border border-gray-100 flex items-center justify-center text-text hover:text-primary transition-colors z-10" onClick={prev} aria-label="Testimonios anteriores" type="button">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 sm:translate-x-4 w-11 h-11 rounded-full bg-white shadow-lg border border-gray-100 flex items-center justify-center text-text hover:text-primary transition-colors z-10" onClick={next} aria-label="Siguientes testimonios" type="button">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            {showNav && (
              <div className="flex justify-center gap-2 mt-8" role="tablist" aria-label="Navegación de testimonios">
                {Array.from({ length: maxIndex + 1 }, (_, i) => (
                  <button key={i} type="button" role="tab" aria-selected={i === currentIndex} aria-label={`Ir al grupo ${i + 1}`} onClick={() => goTo(i)} className={i === currentIndex ? "w-8 h-2.5 rounded-full bg-primary transition-all" : "w-2.5 h-2.5 rounded-full bg-gray-300 hover:bg-gray-400 transition-all"} />
                ))}
              </div>
            )}
          </div>
        )}

        {(googleReviewsUrl || (cta?.text && cta?.href)) && (
          <div className="mt-12 flex flex-col items-center justify-center gap-4 text-center">
            {googleReviewsUrl && (
              <Button asChild variant="outline" size="lg">
                <a href={googleReviewsUrl} {...(googleExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {googleReviewsLabel}
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </Button>
            )}
            {cta?.text && cta?.href && (
              <div className="text-center">
                {cta.label && <p className="text-text-muted mb-3">{cta.label}</p>}
                <Button asChild variant="primary" size="lg">
                  <a href={cta.href} {...(ctaExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{cta.text}</a>
                </Button>
              </div>
            )}
          </div>
        )}
      </Container>
    </Section>
  );
}
