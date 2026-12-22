import { ArrowRight, MessageCircle, Phone, MapPin, Star, Clock } from 'lucide-react';
import { Container } from '../components/ui/Container';

function QuickCard({ card, contact }) {
  return (
    <aside
      aria-label="Información práctica del centro"
      className="relative w-full min-w-0 rounded-2xl border border-border bg-white/95 p-6 sm:p-7 shadow-[0_24px_60px_-32px_rgba(15,61,76,0.28)]"
    >
      <div className="rainbow-hairline absolute inset-x-6 top-0" aria-hidden="true" />
      <p className="editorial-eyebrow text-accent-dark">{card.eyebrow}</p>

      <div className="mt-5 flex items-center gap-2.5">
        <span className="relative flex h-2.5 w-2.5 flex-shrink-0" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full rounded-full bg-success/40" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
        </span>
        <p className="text-base font-semibold text-primary tabular-nums">{card.status}</p>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-text-muted">{card.hoursNote}</p>

      <div className="mt-6 border-t border-border-light pt-5 flex items-start gap-3">
        <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" aria-hidden="true" />
        <div className="min-w-0">
          <p className="text-sm font-semibold text-text leading-snug">{card.address}</p>
          <p className="text-sm text-text-muted leading-snug">{card.city}</p>
          <p className="mt-1 text-xs text-text-muted tabular-nums">Plus Code: {card.plusCode}</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
        <a
          href={contact.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-light focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <MessageCircle className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
          {card.whatsappText}
        </a>
        <a
          href={contact.telHref}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-primary/20 px-3 py-2 text-sm font-semibold text-primary transition-colors hover:bg-surface focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 tabular-nums"
        >
          <Phone className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
          {card.phoneText}
        </a>
        <a
          href={contact.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium text-text-light transition-colors hover:border-primary/30 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <MapPin className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
          {card.mapText}
        </a>
      </div>
    </aside>
  );
}

export function HeroSection({ config, contact }) {
  const { badge, title, subtitle, primaryCTA, secondaryCTA, highlights = [], quickCard } = config || {};

  return (
    <section id="inicio" className="relative overflow-hidden bg-background" aria-labelledby="hero-title">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_12%_18%,rgba(223,180,106,0.14),transparent_62%),radial-gradient(ellipse_45%_50%_at_88%_12%,rgba(134,191,174,0.12),transparent_60%)]"
        aria-hidden="true"
      />
      <Container className="relative pt-12 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              {badge && (
                <p className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3.5 py-1.5 text-xs sm:text-sm font-medium text-primary shadow-sm tabular-nums">
                  <Star className="h-3.5 w-3.5 fill-accent text-accent" aria-hidden="true" />
                  {badge}
                </p>
              )}
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-text-muted">
                <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                Cierre a las 17:00
              </span>
            </div>

            <h1
              id="hero-title"
              className="mt-7 max-w-[15ch] font-heading text-[2.65rem] sm:text-5xl lg:text-[4.15rem] font-semibold leading-[1.03] tracking-tight text-primary text-balance"
            >
              {title}
            </h1>

            <p className="mt-6 max-w-[56ch] text-base sm:text-lg leading-relaxed text-text-light">
              {subtitle}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              {primaryCTA && (
                <a
                  href={primaryCTA.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-lg bg-primary px-6 py-3 text-base font-semibold text-white shadow-[0_10px_24px_-14px_rgba(15,61,76,0.55)] transition-colors hover:bg-primary-light focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <MessageCircle className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                  {primaryCTA.text}
                  <ArrowRight className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                </a>
              )}
              {secondaryCTA && (
                <a
                  href={secondaryCTA.href}
                  className="inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-primary/25 bg-white/70 px-6 py-3 text-base font-semibold text-primary transition-colors hover:border-primary/45 hover:bg-white focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  {secondaryCTA.text}
                  <ArrowRight className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                </a>
              )}
            </div>

            {highlights.length > 0 && (
              <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-text-muted">
                {highlights.map((item, index) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <span
                      className={`h-1.5 w-1.5 rounded-full flex-shrink-0 ${
                        ['bg-rainbow-amber', 'bg-rainbow-mint', 'bg-rainbow-coral'][index % 3]
                      }`}
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="min-w-0 lg:col-span-5 lg:pl-4">
            {quickCard && <QuickCard card={quickCard} contact={contact} />}
          </div>
        </div>
      </Container>
      <div className="rainbow-hairline" aria-hidden="true" />
    </section>
  );
}
