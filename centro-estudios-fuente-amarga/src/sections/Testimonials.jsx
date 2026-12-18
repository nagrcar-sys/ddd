import { useCallback, useEffect, useRef, useState } from "react";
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
    <article className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-7 h-auto min-h-[220px] min-w-0 flex flex-col justify-between shadow-sm opacity-100">
      <div className="flex items-start justify-between gap-4 mb-4 min-w-0">
        <div className="flex items-center gap-3 min-w-0">
          <Avatar item={t} />
          <div className="min-w-0">
            <h4 className="font-heading font-semibold text-text leading-tight whitespace-normal break-words [overflow-wrap:anywhere]">{t.name}</h4>
            {(t.role || t.location || t.date) && (
              <p className="text-sm text-text-muted whitespace-normal break-words [overflow-wrap:anywhere]">{[t.role, t.location, t.date].filter(Boolean).join(" · ")}</p>
            )}
          </div>
        </div>
        <Quote className="w-8 h-8 text-primary/15 flex-shrink-0" aria-hidden="true" />
      </div>
      <Stars rating={t.rating ?? 5} />
      <blockquote className="mt-4 flex-1 min-w-0">
        <p className="text-text-muted leading-relaxed whitespace-normal break-words [overflow-wrap:anywhere]">"{t.text}"</p>
      </blockquote>
      {(t.project || t.sourceLabel) && (
        <div className="pt-4 mt-5 border-t border-gray-100 flex items-center justify-between gap-3 text-sm min-w-0">
          <span className="text-text-muted whitespace-normal break-words [overflow-wrap:anywhere]">{t.project || ""}</span>
          <span className="text-primary font-medium whitespace-normal break-words [overflow-wrap:anywhere]">{t.sourceLabel || "Reseña en Google"}</span>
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
    sectionId = "testimonios",
    cta,
    summary,
    googleReviewsUrl,
    googleReviewsLabel = "Ver todas las reseñas en Google",
  } = config || {};

  const list = Array.isArray(items) && items.length ? items : testimonials;
  const safeList = Array.isArray(list) ? list.filter(Boolean) : [];

  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [safeList.length, updateScrollState]);

  const scrollByCard = useCallback((direction) => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector("[data-review-card]");
    const gap = 16;
    const step = card ? card.getBoundingClientRect().width + gap : el.clientWidth * 0.85;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  }, []);

  const ctaExternal = isExternalHref(cta?.href || "");
  const googleExternal = isExternalHref(googleReviewsUrl || "");

  return (
    <Section id={sectionId} className={`bg-surface overflow-x-clip ${className}`} aria-labelledby={`${sectionId}-heading`}>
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

        {safeList.length > 0 && (
          <div>
            <div className="mb-4 hidden items-center justify-end gap-2 md:flex">
              <button
                type="button"
                aria-label="Ver reseñas anteriores"
                aria-controls="reviews-carousel"
                onClick={() => scrollByCard(-1)}
                disabled={!canScrollLeft}
                className="w-10 h-10 rounded-full border border-primary/20 bg-white text-primary flex items-center justify-center shadow-sm transition-colors hover:bg-primary hover:text-white disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Ver siguientes reseñas"
                aria-controls="reviews-carousel"
                onClick={() => scrollByCard(1)}
                disabled={!canScrollRight}
                className="w-10 h-10 rounded-full border border-primary/20 bg-white text-primary flex items-center justify-center shadow-sm transition-colors hover:bg-primary hover:text-white disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div
              id="reviews-carousel"
              ref={scrollRef}
              onScroll={updateScrollState}
              className="reviews-scroll flex items-start snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-4"
              role="region"
              aria-label="Reseñas de Google Maps de Academia Fuenteamarga"
              tabIndex={0}
            >
              {safeList.map((t, i) => (
                <div
                  key={t.id || i}
                  data-review-card
                  className="w-full max-w-full shrink-0 snap-center opacity-100 sm:w-[48%] sm:max-w-[48%] lg:w-[calc(33.333%_-_0.75rem)] lg:max-w-[calc(33.333%_-_0.75rem)]"
                >
                  <TestimonialCard t={t} />
                </div>
              ))}
            </div>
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
