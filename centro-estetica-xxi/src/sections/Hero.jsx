import { ArrowRight, Shield, ShieldCheck, Truck, Clock, Star, Heart, UserCheck, Award, Sparkles, MessageCircle, CheckCircle } from 'lucide-react';
import Button from '../components/ui/Button';
import { Container } from '../components/ui/Container';

const trustIndicatorIcons = {
  Shield,
  ShieldCheck,
  Truck,
  Clock,
  Star,
  Heart,
  UserCheck,
  Award,
  Sparkles,
  MessageCircle,
  CheckCircle,
};

export function HeroSection({ config }) {
  const {
    title = 'Tu belleza, en manos expertas',
    subtitle = 'Centro de estética avanzada en Cáceres liderado por Marisa.',
    primaryCTA = { text: 'Reservar por WhatsApp', href: '#contacto' },
    secondaryCTA = { text: 'Llamar ahora', href: 'tel:+34667681623' },
    stats = [],
    trustIndicators = [],
    backgroundImage,
    badgeText = 'Cita previa · Atención personalizada',
    className = '',
  } = config;

  return (
    <section
      id="inicio"
      className={`relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-r from-primary via-primary-dark to-primary-dark ${className}`}
      aria-labelledby="hero-title"
    >
      {backgroundImage && (
        <div className="absolute inset-0 z-0">
          <img
            src={backgroundImage}
            alt=""
            className="w-full h-full object-cover"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary-dark/90" />
        </div>
      )}

      <div className="relative z-10 w-full pt-24 pb-16 lg:pt-32 lg:pb-24">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="text-center lg:text-left animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-sm font-medium mb-6 animate-slide-up border border-white/10" style={{ animationDelay: '100ms' }}>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                </span>
                {badgeText}
              </div>

              <h1
                id="hero-title"
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold text-white leading-tight mb-6 animate-slide-up"
                style={{ animationDelay: '200ms' }}
              >
                {title}
              </h1>

              <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto lg:mx-0 mb-10 animate-slide-up leading-relaxed" style={{ animationDelay: '300ms' }}>
                {subtitle}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-slide-up" style={{ animationDelay: '400ms' }}>
                <Button
                  asChild
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <a href={primaryCTA.href} target={primaryCTA.href?.startsWith('http') ? '_blank' : undefined} rel={primaryCTA.href?.startsWith('http') ? 'noopener noreferrer' : undefined}>
                    {primaryCTA.text} <ArrowRight className="w-5 h-5" aria-hidden="true" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-primary"
                >
                  <a href={secondaryCTA.href}>{secondaryCTA.text}</a>
                </Button>
              </div>
            </div>

            <div className="relative animate-slide-in-right" style={{ animationDelay: '300ms' }}>
              <div className="grid grid-cols-2 gap-4">
                {trustIndicators.map((item) => {
                  const Icon = trustIndicatorIcons[item.icon] || Star;
                  return (
                    <div
                      key={item.label}
                      className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20 hover:bg-white/15 transition-all duration-300"
                    >
                      <div className="w-14 h-14 mx-auto mb-4 bg-white/15 rounded-xl flex items-center justify-center">
                        <Icon className="w-7 h-7 text-accent-light" aria-hidden="true" />
                      </div>
                      <p className="text-white font-medium leading-snug">{item.label}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {stats.length > 0 && (
            <div className="mt-16 lg:mt-24 pt-12 border-t border-white/20 animate-fade-in" style={{ animationDelay: '500ms' }}>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                {stats.map((stat, index) => (
                  <div key={stat.label} className="text-center relative">
                    <div className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white mb-2">
                      {stat.value}
                    </div>
                    <div className="text-white/80 text-sm sm:text-base">{stat.label}</div>
                    {index < stats.length - 1 && (
                      <div className="hidden lg:block absolute left-full top-1/2 -translate-y-1/2 w-px h-1/2 bg-white/20" aria-hidden="true" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </Container>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
