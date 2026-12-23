import { ArrowRight, Star, Phone, MessageCircle } from 'lucide-react';
import Button from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { getIcon, getTelLink, isExternalHref } from '../lib/utils';

function metricValueClass(value) {
  const length = String(value || '').length;
  if (length > 10) return 'text-lg sm:text-xl lg:text-[1.35rem]';
  if (length > 6) return 'text-xl sm:text-2xl lg:text-[1.7rem]';
  return 'text-2xl sm:text-3xl lg:text-[2rem]';
}

function StatBar({ stats }) {
  if (!stats?.length) return null;
  return (
    <div className="mt-10 pt-8 border-t border-white/12">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {stats.map((stat, index) => (
          <div key={`${stat.label}-${index}`} className="text-center lg:text-left min-w-0">
            <div className="text-3xl sm:text-4xl font-heading font-bold text-white mb-1 tabular-nums tracking-tight">{stat.value}</div>
            <div className="text-white/75 text-sm sm:text-base leading-snug">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TrustCards({ trustIndicators, light = false }) {
  if (!trustIndicators?.length) return null;
  return (
    <div className="grid grid-cols-2 gap-4">
      {trustIndicators.map((item, index) => {
        const Icon = getIcon(item.icon, Star);
        return (
          <div
            key={`${item.label}-${index}`}
            className={`rounded-2xl p-5 sm:p-6 border transition-all duration-300 ${light ? 'bg-white shadow-sm border-gray-100 hover:shadow-md' : 'bg-white/10 backdrop-blur-sm border-white/15 hover:bg-white/15'}`}
          >
            <div className={`w-12 h-12 mb-4 rounded-xl flex items-center justify-center ${light ? 'bg-primary/10 text-primary' : 'bg-white/15 text-white'}`}>
              <Icon className="w-6 h-6" aria-hidden="true" />
            </div>
            <p className={`font-medium leading-snug ${light ? 'text-text' : 'text-white'}`}>{item.label}</p>
          </div>
        );
      })}
    </div>
  );
}

function Ctas({ primaryCTA, secondaryCTA, align = 'left', inverted = true }) {
  const primaryExternal = isExternalHref(primaryCTA?.href);
  const secondaryExternal = isExternalHref(secondaryCTA?.href);
  const alignClass = align === 'center' ? 'justify-center' : 'justify-center lg:justify-start';
  return (
    <div className={`flex flex-col sm:flex-row items-center ${alignClass} gap-3 sm:gap-4`}>
      <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto shadow-sm">
        <a href={primaryCTA.href} {...(primaryExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {primaryCTA.text} <ArrowRight className="w-5 h-5" aria-hidden="true" />
        </a>
      </Button>
      <Button asChild variant={inverted ? 'outline-light' : 'outline'} size="lg" className="w-full sm:w-auto">
        <a href={secondaryCTA.href} {...(secondaryExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {secondaryCTA.text}
        </a>
      </Button>
    </div>
  );
}

function ContactCard({ contactCard, contactInfo }) {
  if (!contactCard) return null;
  const phone = contactInfo?.phone;
  const telHref = phone ? getTelLink(phone) : null;
  const whatsapp = contactInfo?.whatsappUrl;
  return (
    <div className="relative bg-white/95 backdrop-blur-sm rounded-2xl shadow-[0_20px_50px_-20px_rgba(16,32,58,0.28)] border border-white/70 ring-1 ring-primary/5 p-6 sm:p-8 text-text max-w-[30rem] w-full ml-auto">
      <div className="absolute -top-3 left-6 sm:left-8">
        <span className="inline-flex items-center rounded-full bg-[#FFF3E6] text-primary px-3 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase border border-accent/25 shadow-sm">
          {contactCard.eyebrow || 'Atención personalizada'}
        </span>
      </div>
      <div className="pt-3">
        <p className="text-sm font-medium text-text-muted mb-2">Orientación sin compromiso</p>
        <h3 className="text-2xl sm:text-[1.7rem] font-heading font-bold text-primary mb-3 leading-tight tracking-tight">
          {contactCard.title || 'Solicita información'}
        </h3>
        <p className="text-text-muted mb-7 leading-relaxed text-[15px] sm:text-base">
          {contactCard.text || 'Cuéntanos qué necesitas y te responderemos con la mejor opción.'}
        </p>
        <div className="flex flex-col gap-3">
          {whatsapp && (
            <Button asChild variant="primary" size="md" className="justify-center">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                {contactCard.whatsappText || 'Hablar por WhatsApp'}
              </a>
            </Button>
          )}
          {telHref && (
            <a href={telHref} className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-[var(--radius-default)] border border-primary/15 text-primary font-medium hover:bg-primary/[0.04] transition-colors">
              <Phone className="w-4 h-4" aria-hidden="true" />
              {contactCard.phoneText || `Llamar al ${phone}`}
            </a>
          )}
        </div>
        <div className="mt-5 pt-5 border-t border-gray-100 flex items-center justify-between gap-4">
          {contactCard.href && (
            <a href={contactCard.href} className="text-sm text-text-muted hover:text-primary font-medium transition-colors underline decoration-primary/20 underline-offset-4">
              {contactCard.linkText || 'O escríbenos desde el formulario'}
            </a>
          )}
          <span className="text-xs text-text-muted/80 tabular-nums whitespace-nowrap">Respuesta cercana</span>
        </div>
      </div>
    </div>
  );
}

function RatingPill({ stats }) {
  const rating = stats?.find((s) => String(s.value).includes('5,0'));
  const reviews = stats?.find((s) => String(s.label).toLowerCase().includes('rese'));
  if (!rating || !reviews) return null;
  return (
    <div className="inline-flex items-center gap-3 rounded-full bg-white/70 backdrop-blur-sm border border-primary/10 px-4 py-2 shadow-sm">
      <div className="flex items-center gap-0.5 text-accent" aria-hidden="true">
        {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
      </div>
      <p className="text-sm text-text">
        <span className="font-semibold text-primary tabular-nums">{rating.value}</span>
        <span className="text-text-muted"> · {reviews.value} {String(reviews.label).toLowerCase()}</span>
      </p>
    </div>
  );
}

export function HeroSection({ config, layout = 'split', contactInfo }) {
  const {
    title = 'Un servicio profesional pensado para ti',
    subtitle = 'Atención cercana, soluciones claras y una experiencia cuidada de principio a fin.',
    primaryCTA = { text: 'Contactar', href: '#contacto' },
    secondaryCTA = { text: 'Ver servicios', href: '#servicios' },
    badge,
    stats = [],
    trustIndicators = [],
    backgroundImage,
    heroImage,
    contactCard,
    className = '',
  } = config || {};

  const hasImage = Boolean(backgroundImage);
  const overlay = hasImage
    ? 'bg-gradient-to-r from-primary-dark/90 via-primary/75 to-primary-dark/60'
    : 'bg-gradient-to-br from-primary via-primary-dark to-primary-dark';

  /* EDITORIAL: big centered typography over image */
  if (layout === 'editorial') {
    return (
      <section id="inicio" className={`relative min-h-[92vh] flex items-end overflow-hidden bg-primary-dark ${className}`} aria-labelledby="hero-title">
        {hasImage && (
          <div className="absolute inset-0 z-0">
            <img src={backgroundImage} alt="" className="w-full h-full object-cover" aria-hidden="true" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/95 via-primary-dark/45 to-primary-dark/20" />
          </div>
        )}
        {!hasImage && <div className={`absolute inset-0 ${overlay}`} />}
        <div className="relative z-10 w-full pt-32 pb-14 sm:pb-20">
          <Container>
            <div className="max-w-4xl">
              {badge && <p className="text-accent-light font-medium tracking-[0.18em] uppercase text-sm mb-5">{badge}</p>}
              <h1 id="hero-title" className="text-4xl sm:text-5xl lg:text-7xl font-heading font-bold text-white leading-[1.03] tracking-tight mb-6">
                {title}
              </h1>
              <p className="text-lg sm:text-xl text-white/85 max-w-2xl mb-10 leading-relaxed">
                {subtitle}
              </p>
              <div>
                <Ctas primaryCTA={primaryCTA} secondaryCTA={secondaryCTA} inverted />
              </div>
            </div>
            <StatBar stats={stats} />
          </Container>
        </div>
      </section>
    );
  }

  /* CENTERED */
  if (layout === 'centered') {
    return (
      <section id="inicio" className={`relative overflow-hidden bg-surface ${className}`} aria-labelledby="hero-title">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/8 via-surface to-surface" aria-hidden="true" />
        <div className="relative z-10 pt-28 pb-16 sm:pt-36 sm:pb-24">
          <Container>
            <div className="max-w-4xl mx-auto text-center">
              {badge && (
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
                  <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
                  {badge}
                </span>
              )}
              <h1 id="hero-title" className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-text leading-[1.05] tracking-tight mb-6">
                {title}
              </h1>
              <p className="text-lg sm:text-xl text-text-muted max-w-2xl mx-auto mb-10 leading-relaxed">{subtitle}</p>
              <div className="flex justify-center mb-12">
                <Ctas primaryCTA={primaryCTA} secondaryCTA={secondaryCTA} align="center" inverted={false} />
              </div>
            </div>
            {trustIndicators?.length > 0 && (
              <div className="max-w-4xl mx-auto">
                <TrustCards trustIndicators={trustIndicators} light />
              </div>
            )}
            {stats?.length > 0 && (
              <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                {stats.map((stat, index) => (
                  <div key={`${stat.label}-${index}`} className="text-center p-5 rounded-2xl bg-white border border-gray-100 shadow-sm min-w-0">
                    <div className="text-3xl sm:text-4xl font-heading font-bold text-primary mb-1 tabular-nums tracking-tight">{stat.value}</div>
                    <div className="text-text-muted text-sm sm:text-base">{stat.label}</div>
                  </div>
                ))}
              </div>
            )}
          </Container>
        </div>
      </section>
    );
  }

  /* MINIMAL: editorial conversion hero for academies */
  if (layout === 'minimal') {
    const statGridClass = stats.length > 4
      ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7'
      : 'grid-cols-2 lg:grid-cols-4';
    return (
      <section id="inicio" className={`relative overflow-hidden bg-[#FBF6F1] ${className}`} aria-labelledby="hero-title">
        {/* Warm editorial backdrop with subtle depth */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_15%_20%,rgba(245,130,31,0.14),transparent_60%),radial-gradient(ellipse_50%_50%_at_85%_15%,rgba(11,45,113,0.08),transparent_60%)]" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/70 via-transparent to-[#F6F1EA]" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-primary/10" aria-hidden="true" />

        <div className="relative pt-28 pb-10 sm:pt-32 lg:pt-36 xl:pt-40 sm:pb-14">
          <Container size="2xl">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-start">
              <div className="lg:col-span-7 xl:col-span-7">
                <div className="flex flex-wrap items-center gap-3 mb-7">
                  {badge && (
                    <p className="inline-flex items-center rounded-full bg-primary/[0.06] px-4 py-2 text-[11px] sm:text-xs font-semibold tracking-[0.16em] uppercase text-primary border border-primary/10">
                      <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                      {badge}
                    </p>
                  )}
                  <RatingPill stats={stats} />
                </div>

                <h1 id="hero-title" className="text-[2.5rem] sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-heading font-bold text-primary leading-[1.02] tracking-tight mb-6 max-w-[12ch] sm:max-w-[14ch] lg:max-w-none text-balance">
                  {title}
                </h1>
                <p className="text-base sm:text-lg lg:text-xl text-text-light max-w-[40rem] mb-9 leading-relaxed">
                  {subtitle}
                </p>
                <Ctas primaryCTA={primaryCTA} secondaryCTA={secondaryCTA} inverted={false} />

                <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-text-muted">
                  <span className="inline-flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent" aria-hidden="true" />Chiclana de la Frontera</span>
                  <span className="inline-flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent" aria-hidden="true" />Presencial y online</span>
                  <span className="inline-flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent" aria-hidden="true" />De Primaria a Universidad</span>
                </div>
              </div>

              <div className="lg:col-span-5 xl:col-span-5 flex flex-col gap-5 lg:justify-end min-w-0">
                {heroImage?.src && (
                  <figure className="relative overflow-hidden rounded-2xl border border-white/80 bg-white shadow-[0_24px_60px_-28px_rgba(16,32,58,0.35)] w-full max-w-[30rem] lg:ml-auto">
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <img
                        src={heroImage.src}
                        alt={heroImage.alt || 'Atención personalizada en Centro de Estudios Fuenteamarga'}
                        className="w-full h-full object-cover"
                        decoding="async"
                      />
                    </div>
                    {heroImage.caption && (
                      <figcaption className="flex items-center justify-between gap-3 px-4 py-3 text-xs sm:text-sm text-text-muted bg-white">
                        <span className="inline-flex items-center gap-2 font-medium text-primary">
                          <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
                          {heroImage.caption}
                        </span>
                        <span className="hidden sm:inline text-text-muted/80 whitespace-nowrap">Chiclana</span>
                      </figcaption>
                    )}
                  </figure>
                )}
                {contactCard ? (
                  <ContactCard contactCard={contactCard} contactInfo={contactInfo} />
                ) : (
                  <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-primary/8 shadow-[0_20px_50px_-20px_rgba(16,32,58,0.2)] max-w-[30rem] w-full ml-auto">
                    <p className="text-[11px] font-semibold text-accent-dark uppercase tracking-[0.18em] mb-5">Por qué elegirnos</p>
                    <ul className="space-y-4">
                      {(trustIndicators.length ? trustIndicators : [{ icon: 'Star', label: 'Atención profesional y cercana' }]).slice(0, 4).map((item, index) => {
                        const Icon = getIcon(item.icon, Star);
                        return (
                          <li key={`${item.label}-${index}`} className="flex items-start gap-3">
                            <span className="mt-0.5 w-9 h-9 rounded-lg bg-primary/[0.06] text-primary flex items-center justify-center flex-shrink-0 border border-primary/8">
                              <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                            </span>
                            <span className="text-text leading-snug pt-1.5 text-[15px]">{item.label}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </Container>
        </div>

        {stats?.length > 0 && (
          <div className="relative bg-primary text-white">
            <div className="absolute inset-x-0 top-0 h-px bg-white/10" aria-hidden="true" />
            <Container size="2xl">
              <div className={`grid ${statGridClass} gap-x-5 gap-y-6 sm:gap-x-6 lg:gap-x-8 py-7 sm:py-9`}>
                {stats.map((stat, index) => (
                  <div key={`${stat.label}-${index}`} className="min-w-0 lg:pr-2">
                    <div className={`${metricValueClass(stat.value)} font-heading font-bold mb-1.5 tracking-tight tabular-nums leading-none text-white`}>
                      {stat.value}
                    </div>
                    <div className="text-white/72 text-[13px] sm:text-sm leading-snug max-w-[14rem]">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </Container>
          </div>
        )}
        {!stats?.length && <div className="border-b border-primary/10" />}
      </section>
    );
  }

  /* SPLIT (default): image-backed with trust cards */
  return (
    <section id="inicio" className={`relative min-h-[90vh] flex items-center overflow-hidden ${hasImage ? 'bg-primary-dark' : ''} ${className}`} aria-labelledby="hero-title">
      <div className={`absolute inset-0 z-0 ${overlay}`} aria-hidden="true" />
      {hasImage && (
        <div className="absolute inset-0 z-0">
          <img src={backgroundImage} alt="" className="w-full h-full object-cover" aria-hidden="true" />
          <div className={`absolute inset-0 ${overlay}`} />
        </div>
      )}
      <div className="relative z-10 w-full pt-28 pb-16 lg:pt-36 lg:pb-24">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="text-center lg:text-left">
              {badge && (
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-sm font-medium mb-6">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                  </span>
                  {badge}
                </div>
              )}
              <h1 id="hero-title" className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white leading-[1.05] tracking-tight mb-6">
                {title}
              </h1>
              <p className="text-lg sm:text-xl text-white/88 max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed">{subtitle}</p>
              <Ctas primaryCTA={primaryCTA} secondaryCTA={secondaryCTA} inverted />
            </div>
            <div className="relative">
              {contactCard ? <ContactCard contactCard={contactCard} contactInfo={contactInfo} /> : <TrustCards trustIndicators={trustIndicators} />}
            </div>
          </div>
          <StatBar stats={stats} />
        </Container>
      </div>
    </section>
  );
}
