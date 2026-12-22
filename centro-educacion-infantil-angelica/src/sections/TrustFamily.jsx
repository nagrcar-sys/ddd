import { Star, ExternalLink, ArrowRight, Quote, MessageCircle } from 'lucide-react';
import { Container, Section } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';

function Stars({ rating = 5 }) {
  const safe = Math.max(0, Math.min(5, Number(rating) || 0));
  return (
    <div className="flex items-center gap-0.5" aria-label={`Valoración: ${safe} de 5 estrellas`}>
      {[...Array(5)].map((_, i) => (
        <Star key={i} className={`h-4 w-4 ${i < safe ? 'fill-accent text-accent' : 'text-border'}`} aria-hidden="true" />
      ))}
    </div>
  );
}

function FeaturedReview({ review }) {
  return (
    <article className="relative flex h-full min-w-0 flex-col justify-between rounded-2xl border border-border bg-white p-7 sm:p-9">
      <div className="hairline-top absolute inset-x-7 top-0" aria-hidden="true" />
      <div>
        <div className="flex items-center justify-between gap-4">
          <Stars rating={review.rating} />
          <Quote className="h-7 w-7 text-accent/35" aria-hidden="true" />
        </div>
        <blockquote className="mt-6">
          <p className="text-base sm:text-[1.1rem] leading-relaxed text-text-light">“{review.text}”</p>
        </blockquote>
        {review.response && (
          <div className="mt-5 rounded-lg bg-surface px-4 py-3 border border-border-light">
            <p className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed text-text-muted">
              <MessageCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
              <span>{review.response}</span>
            </p>
          </div>
        )}
      </div>
      <footer className="mt-8 border-t border-border-light pt-5 flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="font-semibold text-primary">{review.name}</p>
          <p className="text-xs text-text-muted">{review.date} · {review.sourceLabel}</p>
        </div>
        <span className="text-xs text-text-muted tabular-nums">{review.rating},0 ★</span>
      </footer>
    </article>
  );
}

function CompactReview({ review }) {
  return (
    <article className="min-w-0 py-6 first:pt-0 last:pb-0">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="font-semibold text-primary">{review.name}</p>
          <p className="text-xs text-text-muted">{review.date} · {review.sourceLabel}</p>
        </div>
        <Stars rating={review.rating} />
      </div>
      <blockquote className="mt-3.5">
        <p className="text-[15px] leading-relaxed text-text-light">“{review.text}”</p>
      </blockquote>
      {review.response && (
        <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-text-muted">
          <MessageCircle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-primary" aria-hidden="true" />
          <span>{review.response}</span>
        </p>
      )}
    </article>
  );
}

export function TrustFamilySection({ config }) {
  const {
    sectionId = 'familias',
    eyebrow,
    title,
    subtitle,
    summary = {},
    reviews = [],
    excerpts = [],
    googleReviewsLabel,
    googleReviewsUrl,
    cta,
  } = config || {};

  const [featured, ...rest] = reviews;

  return (
    <Section id={sectionId} className="bg-surface/75 border-y border-border" containerSize="xl">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
          titleId={`${sectionId}-heading`}
          className="mb-0 max-w-[58ch]"
        />
        <div className="inline-flex flex-col gap-1 rounded-xl border border-border bg-white px-5 py-4 self-start lg:self-auto lg:mb-12">
          <div className="flex items-center gap-2">
            <Star className="h-4 w-4 fill-accent text-accent" aria-hidden="true" />
            <span className="font-heading text-xl font-semibold text-primary tabular-nums">{summary.rating}</span>
            <span className="text-sm text-text-muted tabular-nums">· {summary.count}</span>
          </div>
          {summary.note && <p className="text-xs text-text-muted">{summary.note}</p>}
        </div>
      </div>

      {reviews.length > 0 && (
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {featured && (
            <div className="min-w-0 lg:col-span-5">
              <FeaturedReview review={featured} />
            </div>
          )}
          {rest.length > 0 && (
            <div className="min-w-0 divide-y divide-border lg:col-span-7 lg:rounded-2xl lg:border lg:border-border lg:bg-white/70 lg:px-8 lg:py-7">
              {rest.map((review) => (
                <CompactReview key={review.id} review={review} />
              ))}
            </div>
          )}
        </div>
      )}

      {excerpts.length > 0 && (
        <div className="mt-10 rounded-2xl bg-primary px-6 py-8 sm:px-9 sm:py-10 text-white">
          <p className="editorial-eyebrow text-accent-light">Frases que se repiten en sus reseñas</p>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/15">
            {excerpts.map((quote, index) => (
              <figure key={quote} className={`min-w-0 ${index > 0 ? 'md:pl-7' : ''} ${index < excerpts.length - 1 ? 'md:pr-7' : ''}`}>
                <span
                  className={`mb-4 block h-px w-8 ${['bg-warm-sand', 'bg-warm-sage', 'bg-accent-light'][index % 3]}`}
                  aria-hidden="true"
                />
                <blockquote className="font-heading text-lg sm:text-xl leading-snug tracking-tight text-white">
                  “{quote}”
                </blockquote>
                <figcaption className="mt-3 text-xs text-white/55">Extracto de reseña en Google</figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}

      {(googleReviewsUrl || cta?.href) && (
        <div className="mt-9 flex flex-col gap-4 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
          {cta?.text && cta?.href && (
            <div>
              {cta.label && <p className="text-sm text-text-muted">{cta.label}</p>}
              <a
                href={cta.href}
                className="inline-flex items-center gap-2 text-base font-semibold text-primary hover:text-primary-light transition-colors"
              >
                {cta.text}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          )}
          {googleReviewsUrl && (
            <a
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 self-start rounded-lg border border-primary/25 bg-white px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:border-primary/45 hover:bg-surface sm:self-auto"
            >
              {googleReviewsLabel}
              <ExternalLink className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
            </a>
          )}
        </div>
      )}
    </Section>
  );
}
