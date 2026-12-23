import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star, Quote, UserRound, ExternalLink, MapPin } from "lucide-react";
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
    return <img src={item.avatar} alt="" className="w-11 h-11 rounded-full object-cover bg-gray-100" loading="lazy" />;
  }
  const initial = (item?.name || "C").trim().charAt(0).toUpperCase();
  return (
    <div className="w-11 h-11 rounded-full bg-primary/[0.07] text-primary flex items-center justify-center font-semibold border border-primary/10">
      {initial || <UserRound className="w-5 h-5" aria-hidden="true" />}
    </div>
  );
}

function TestimonialCard({ t }) {
  return (
    <article className="bg-white rounded-2xl border border-primary/[0.08] p-6 sm:p-7 h-full min-w-0 flex flex-col shadow-[0_1px_2px_rgba(16,32,58,0.03)]">
      <div className="flex items-start justify-between gap-4 mb-5 min-w-0">
        <div className="flex items-center gap-3 min-w-0">
          <Avatar item={t} />
          <div className="min-w-0">
            <h4 className="font-semibold md:text-[17px] text-text leading-tight whitespace-normal break-words [overflow-wrap:anywhere]">{t.name}</h4>
            {(t.role || t.location || t.date) && (
              <p className="text-sm sm:text-base md:text-[17px] text-text-muted mt-0.5 whitespace-normal break-words [overflow-wrap:anywhere]">{[t.role, t.location, t.date].filter(Boolean).join(" · ")}</p>
            )}
          </div>
        </div>
        <Quote className="w-7 h-7 text-accent/40 flex-shrink-0" aria-hidden="true" />
      </div>
      <Stars rating={t.rating ?? 5} />
      <blockquote className="mt-4 flex-1 min-w-0">
        <p className="text-text-muted leading-relaxed text-[17px] md:text-[19px] whitespace-normal break-words [overflow-wrap:anywhere]">“{t.text}”</p>
      </blockquote>
      <div className="pt-4 mt-5 border-t border-primary/[0.07] flex items-center justify-between gap-3 text-sm sm:text-base md:text-[17px] min-w-0">
        <span className="text-text-muted whitespace-normal break-words [overflow-wrap:anywhere]">{t.project || "Alumno/Familia"}</span>
        <span className="inline-flex items-center gap-1.5 text-primary font-medium whitespace-nowrap">
          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
          {t.sourceLabel || "Reseña en Google"}
        </span>
      </div>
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
    const gap = 20;
    const step = card ? card.getBoundingClientRect().width + gap : el.clientWidth * 0.85;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  }, []);

  const ctaExternal = isExternalHref(cta?.href || "");
  const googleExternal = isExternalHref(googleReviewsUrl || "");

  return (
    <Section id={sectionId} className={`bg-surface overflow-x-clip ${className}`} aria-labelledby={`${sectionId}-heading`}>
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-10">
        <SectionHeader
          eyebrow="Confianza real"
          title={title}
          subtitle={subtitle}
          titleId={`${sectionId}-heading`}
          align="left"
          className="mb-0 max-w-2xl"
        />
        {summary && (
          <div className="lg:pb-2">
            <div className="inline-flex flex-col items-start gap-2 rounded-2xl bg-white border border-primary/[0.08] px-5 py-4 shadow-[0_1px_2px_rgba(16,32,58,0.03)]">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-0.5" aria-hidden="true">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-accent fill-current" />
                  ))}
                </div>
                <p className="text-base md:text-lg font-semibold text-primary tabular-nums">
                  {summary.ratingLabel || "5,0"} <span className="text-text-muted font-medium text-base md:text-[17px]">· {summary.countLabel || "41 reseñas en Google Maps"}</span>
                </p>
              </div>
              {summary.note && <p className="text-sm md:text-[15px] text-text-muted max-w-[28rem]">{summary.note}</p>}
            </div>
          </div>
        )}
      </div>

      <Container size="2xl">
        {safeList.length > 0 && (
          <div>
            <div className="mb-5 flex items-center justify-between gap-4">
              <p className="text-base md:text-[17px] text-text-muted">Desliza para leer más experiencias.</p>
              <div className="hidden md:flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Ver reseñas anteriores"
                  aria-controls="reviews-carousel"
                  onClick={() => scrollByCard(-1)}
                  disabled={!canScrollLeft}
                  className="w-10 h-10 rounded-full border border-primary/15 bg-white text-primary flex items-center justify-center transition-colors hover:bg-primary hover:text-white disabled:opacity-35 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Ver siguientes reseñas"
                  aria-controls="reviews-carousel"
                  onClick={() => scrollByCard(1)}
                  disabled={!canScrollRight}
                  className="w-10 h-10 rounded-full border border-primary/15 bg-white text-primary flex items-center justify-center transition-colors hover:bg-primary hover:text-white disabled:opacity-35 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              id="reviews-carousel"
              ref={scrollRef}
              onScroll={updateScrollState}
              className="reviews-scroll flex items-stretch snap-x snap-mandatory gap-4 sm:gap-5 overflow-x-auto scroll-smooth pb-4 -mx-4 px-4 sm:mx-0 sm:px-0"
              role="region"
              aria-label="Reseñas de Google Maps de Centro de Estudios Fuenteamarga"
              tabIndex={0}
            >
              {safeList.map((t, i) => (
                <div
                  key={t.id || i}
                  data-review-card
                  className="w-[86%] max-w-[86%] shrink-0 snap-start sm:w-[calc(50%-0.625rem)] sm:max-w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.875rem)] lg:max-w-[calc(33.333%-0.875rem)]"
                >
                  <TestimonialCard t={t} />
                </div>
              ))}
            </div>
          </div>
        )}

        {(googleReviewsUrl || (cta?.text && cta?.href)) && (
          <div className="mt-10 pt-8 border-t border-primary/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div>
              {cta?.label && <p className="text-text-muted text-base md:text-[18px] mb-1">{cta.label}</p>}
              {cta?.text && cta?.href && (
                <a href={cta.href} {...(ctaExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="inline-flex items-center gap-2 text-primary text-base md:text-[18px] font-semibold hover:text-primary-light transition-colors">
                  {cta.text}
                  <ArrowRightMini />
                </a>
              )}
            </div>
            {googleReviewsUrl && (
              <Button asChild variant="outline" size="md">
                <a href={googleReviewsUrl} {...(googleExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {googleReviewsLabel}
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </Button>
            )}
          </div>
        )}
      </Container>
    </Section>
  );
}

function ArrowRightMini() {
  return <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>;
}
