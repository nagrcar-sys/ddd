import { ArrowRight, Star } from 'lucide-react';
import Button from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { getIcon, getTelLink, isExternalHref } from '../lib/utils';

function StatBar({ stats }) {
  if (!stats?.length) return null;
  return (
    <div className="mt-10 pt-8 border-t border-white/15">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {stats.map((stat, index) => (
          <div key={`${stat.label}-${index}`} className="text-center lg:text-left">
            <div className="text-3xl sm:text-4xl font-heading font-bold text-white mb-1">{stat.value}</div>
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
    <div className={`flex flex-col sm:flex-row items-center ${alignClass} gap-4`}>
      <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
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
    <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-200/80 p-6 sm:p-8 text-text max-w-md w-full">
      <p className="text-sm font-semibold tracking-wide uppercase text-primary mb-2">{contactCard.eyebrow || 'Atención personalizada'}</p>
      <h3 className="text-2xl font-heading font-bold text-text mb-3">{contactCard.title || 'Solicita información'}</h3>
      <p className="text-text-muted mb-6 leading-relaxed">{contactCard.text || 'Cuéntanos qué necesitas y te responderemos con la mejor opción.'}</p>
      <div className="flex flex-col gap-3">
        {whatsapp && (
          <Button asChild variant="primary" size="md">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer">{contactCard.whatsappText || 'Hablar por WhatsApp'}</a>
          </Button>
        )}
        {telHref && (
          <Button asChild variant="outline" size="md">
            <a href={telHref}>{contactCard.phoneText || `Llamar al ${phone}`}</a>
          </Button>
        )}
        {contactCard.href && (
          <a href={contactCard.href} className="text-sm text-primary font-medium hover:underline text-center mt-1">
            {contactCard.linkText || 'O escríbenos desde el formulario'}
          </a>
        )}
      </div>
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
              {badge && <p className="text-accent-light font-medium tracking-[0.18em] uppercase text-sm mb-5 animate-slide-up">{badge}</p>}
              <h1 id="hero-title" className="text-4xl sm:text-5xl lg:text-7xl font-heading font-bold text-white leading-[1.05] mb-6 animate-slide-up" style={{ animationDelay: '100ms' }}>
                {title}
              </h1>
              <p className="text-lg sm:text-xl text-white/85 max-w-2xl mb-10 leading-relaxed animate-slide-up" style={{ animationDelay: '200ms' }}>
                {subtitle}
              </p>
              <div className="animate-slide-up" style={{ animationDelay: '300ms' }}>
                <Ctas primaryCTA={primaryCTA} secondaryCTA={secondaryCTA} inverted />
              </div>
            </div>
            <StatBar stats={stats} />
          </Container>
        </div>
      </section>
    );
  }

  /* CENTERED: clean clinical/trust centered */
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
              <h1 id="hero-title" className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-text leading-tight mb-6">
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
                  <div key={`${stat.label}-${index}`} className="text-center p-5 rounded-2xl bg-white border border-gray-100 shadow-sm">
                    <div className="text-3xl sm:text-4xl font-heading font-bold text-primary mb-1">{stat.value}</div>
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

  /* MINIMAL: clean corporate with metrics bar and optional contact card */
  if (layout === 'minimal') {
    return (
      <section id="inicio" className={`relative overflow-hidden bg-[#F8FAFC] ${className}`} aria-labelledby="hero-title">
        {/* Fondo minimalista: foto real + overlay legible en tonos de marca + textura sutil */}
        <img
          src="/images/hero-estudio.jpg"
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-90"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/92 via-white/62 to-[#F8FAFC]/20" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B2D71]/[0.05] via-transparent to-transparent" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{ backgroundImage: 'radial-gradient(circle, #CBD5E1 0.85px, transparent 0.85px)', backgroundSize: '22px 22px' }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-[#0B2D71]/[0.08] blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-20 top-1/4 h-[380px] w-[380px] rounded-full bg-[#F5821F]/[0.08] blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent via-[#F8FAFC]/35 to-[#0B2D71]/[0.08]" aria-hidden="true" />

        <div className="relative pt-28 pb-8 sm:pt-36 sm:pb-10">
          <Container>
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-end">
              <div className="lg:col-span-7">
                {badge && (
                  <p className="inline-flex items-center rounded-full bg-accent/15 px-4 py-2 text-sm font-semibold tracking-wide text-primary mb-5 border border-accent/30">
                    <span className="mr-2 inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                    {badge}
                  </p>
                )}
                <h1 id="hero-title" className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-text leading-[1.08] mb-6">
                  {title}
                </h1>
                <p className="text-lg sm:text-xl text-text-muted max-w-2xl mb-8 leading-relaxed">{subtitle}</p>
                <Ctas primaryCTA={primaryCTA} secondaryCTA={secondaryCTA} inverted={false} />
              </div>
              <div className="lg:col-span-5">
                {contactCard ? (
                  <ContactCard contactCard={contactCard} contactInfo={contactInfo} />
                ) : (
                  <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xl shadow-slate-200/60">
                    <p className="text-sm font-semibold text-primary uppercase tracking-wide mb-4">Por qué elegirnos</p>
                    <ul className="space-y-4">
                      {(trustIndicators.length ? trustIndicators : [{ icon: 'Star', label: 'Atención profesional y cercana' }]).slice(0, 4).map((item, index) => {
                        const Icon = getIcon(item.icon, Star);
                        return (
                          <li key={`${item.label}-${index}`} className="flex items-start gap-3">
                            <span className="mt-0.5 w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                              <Icon className="w-5 h-5" aria-hidden="true" />
                            </span>
                            <span className="text-text leading-snug pt-1.5">{item.label}</span>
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
            <div className="absolute inset-x-0 top-0 h-px bg-white/15" aria-hidden="true" />
            <Container>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-8 sm:py-10">
                {stats.map((stat, index) => (
                  <div key={`${stat.label}-${index}`} className="text-center lg:text-left">
                    <div className="text-3xl sm:text-4xl font-heading font-bold mb-1">{stat.value}</div>
                    <div className="text-white/75 text-sm sm:text-base">{stat.label}</div>
                  </div>
                ))}
              </div>
            </Container>
          </div>
        )}
        {!stats?.length && <div className="relative border-b border-slate-200/70" />}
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
              <h1 id="hero-title" className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6">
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
