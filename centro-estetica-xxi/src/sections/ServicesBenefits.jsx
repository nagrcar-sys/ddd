import { ArrowRight, Check, Sparkles, Wrench, Home, Building, Truck, Leaf, Paintbrush, Hammer, Shield, Award, Users, Clock, Heart, TrendingUp, CheckCircle, MessageCircle, Star, UserRound, HelpCircle, Eye, Flower2, Hand, Gem, HeartHandshake, ShieldCheck, UserCheck } from 'lucide-react';
import { Container, Section, SectionHeader } from '../components/ui/Container';
import Card, { CardBody } from '../components/ui/Card';
import Button from '../components/ui/Button';

// Icon mapping for services
const serviceIcons = {
  sparkles: Sparkles,
  wrench: Wrench,
  home: Home,
  building: Building,
  truck: Truck,
  leaf: Leaf,
  paintbrush: Paintbrush,
  tool: Hammer,
  eye: Eye,
  'flower-2': Flower2,
  hand: Hand,
  gem: Gem,
  heart: Heart,
  star: Star,
};

const benefitIcons = {
  Shield,
  Award,
  Users,
  Clock,
  Heart,
  TrendingUp,
  CheckCircle,
  MessageCircle,
  Star,
  Sparkles,
  HeartHandshake,
  ShieldCheck,
  UserCheck,
  Eye,
  Flower2,
};

export function ServicesSection({ config }) {
  const { title, subtitle, variant = 'grid', items, sectionId = 'servicios' } = config;

  const IconComponent = (iconName) => {
    const Icon = serviceIcons[iconName] || Sparkles;
    return <Icon className="w-7 h-7" aria-hidden="true" />;
  };

  if (variant === 'list') {
    return (
      <Section id={sectionId} aria-labelledby={`${sectionId}-heading`}>
        <SectionHeader title={title} subtitle={subtitle} titleId={`${sectionId}-heading`} />
        <Container>
          <div className="space-y-6">
            {items.map((service) => (
              <Card key={service.id} className="flex flex-col sm:flex-row gap-6 p-6" hover={false}>
                <div className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  {IconComponent(service.icon)}
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <h3 className="text-xl font-heading font-bold text-text mb-2">{service.title}</h3>
                  <p className="text-text-muted mb-4">{service.description}</p>
                  <ul className="flex flex-wrap gap-2 sm:gap-3">
                    {service.features?.map((feature) => (
                      <li key={feature} className="flex items-center gap-1.5 text-sm text-text-muted">
                        <Check className="w-4 h-4 text-accent flex-shrink-0" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center justify-end sm:justify-start">
                  <Button variant="ghost" size="sm" href="#contacto">
                    Pedir cita <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <Section id={sectionId} aria-labelledby={`${sectionId}-heading`}>
      <SectionHeader title={title} subtitle={subtitle} titleId={`${sectionId}-heading`} />
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((service) => (
            <Card key={service.id} className="group h-full">
              <CardBody className="p-6 h-full flex flex-col">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-5 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  {IconComponent(service.icon)}
                </div>
                <h3 className="text-xl font-heading font-bold text-text mb-3">{service.title}</h3>
                <p className="text-text-muted mb-5">{service.description}</p>
                <ul className="space-y-2 mb-6 flex-1">
                  {service.features?.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-text-muted">
                      <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button variant="ghost" size="sm" href="#contacto" className="self-start mt-auto">
                  Reservar cita <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </CardBody>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function BenefitsSection({ config }) {
  const { title, subtitle, items, differentiators, sectionId = 'beneficios', differentiatorsTitle = 'Lo que nos hace diferentes', differentiatorsSubtitle = 'Detalles que marcan la diferencia en tu experiencia y en tus resultados.' } = config;

  return (
    <>
      <Section id={sectionId} aria-labelledby={`${sectionId}-heading`}>
        <SectionHeader title={title} subtitle={subtitle} titleId={`${sectionId}-heading`} />
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((benefit, index) => {
              const Icon = benefitIcons[benefit.icon] || Star;
              return (
                <div
                  key={benefit.title}
                  className="group p-6 rounded-2xl bg-white border border-gray-100 hover:border-primary/30 hover:shadow-lg transition-all duration-300 animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-5 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <Icon className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-text mb-3">{benefit.title}</h3>
                  <p className="text-text-muted leading-relaxed">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section variant="sm" className="bg-surface" aria-labelledby="diferenciadores-heading">
        <Container>
          <SectionHeader
            title={differentiatorsTitle}
            subtitle={differentiatorsSubtitle}
            titleId="diferenciadores-heading"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {differentiators.map((diff, index) => {
              const Icon = benefitIcons[diff.icon] || Star;
              return (
                <div
                  key={diff.title}
                  className="text-center p-6 rounded-2xl bg-white border border-gray-100 animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-accent/15 flex items-center justify-center text-primary">
                    <Icon className="w-8 h-8" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-heading font-semibold text-text mb-2">{diff.title}</h3>
                  <p className="text-text-muted text-sm leading-relaxed">{diff.description}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>
    </>
  );
}

export function TeamSection({ config }) {
  const { title, subtitle, members = [], sectionId = 'equipo' } = config;

  return (
    <Section id={sectionId} aria-labelledby={`${sectionId}-heading`} className="bg-surface">
      <SectionHeader title={title} subtitle={subtitle} titleId={`${sectionId}-heading`} />
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {members.map((member, index) => (
            <article
              key={member.name}
              className="text-center group p-6 rounded-2xl bg-white border border-gray-100 hover:shadow-lg transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                {member.image ? (
                  <img src={member.image} alt="" className="w-full h-full object-cover" loading="lazy" />
                ) : (
                  <UserRound className="w-16 h-16 text-primary" aria-hidden="true" />
                )}
              </div>
              <h3 className="text-lg font-heading font-bold text-text mb-1">{member.name}</h3>
              <p className="text-primary font-medium text-sm mb-2">{member.role}</p>
              <p className="text-text-muted text-sm">{member.specialty}</p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function FAQSection({ config }) {
  const { title, subtitle, faqs = [], sectionId = 'faq' } = config;

  return (
    <Section id={sectionId} aria-labelledby={`${sectionId}-heading`}>
      <SectionHeader title={title} subtitle={subtitle} titleId={`${sectionId}-heading`} />
      <Container>
        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              className="group bg-white border border-gray-100 rounded-xl overflow-hidden mb-4 animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2">
                <h3 className="text-lg font-heading font-semibold text-text pr-4">{faq.question}</h3>
                <HelpCircle className="w-5 h-5 text-text-muted group-open:rotate-180 transition-transform duration-200 flex-shrink-0" aria-hidden="true" />
              </summary>
              <div className="px-6 pb-6 text-text-muted">
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  );
}
