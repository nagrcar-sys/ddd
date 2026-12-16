import { ArrowRight, Check, Sparkles, Wrench, Home, Building, Truck, Leaf, Paintbrush, Hammer, Shield, Award, Users, Clock, Heart, TrendingUp, CheckCircle, MessageCircle, Star, UserRound, HelpCircle } from "lucide-react";
import { Container, Section, SectionHeader } from "../components/ui/Container";
import Card, { CardBody } from "../components/ui/Card";
import Button from "../components/ui/Button";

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
};

export function ServicesSection({ config }) {
  const { title, subtitle, variant = "grid", items, sectionId = "tratamientos" } = config;
  
  const IconComponent = (iconName) => {
    const Icon = serviceIcons[iconName] || Sparkles;
    return <Icon className="w-7 h-7" aria-hidden="true" />;
  };

  if (variant === "list") {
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
                  <Button variant="ghost" size="sm" href={`#servicio-${service.id}`}>
                    Más detalles <ArrowRight className="w-4 h-4" aria-hidden="true" />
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
            <Card key={service.id} className="group">
              <CardBody className="p-6">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-5 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  {IconComponent(service.icon)}
                </div>
                <h3 className="text-xl font-heading font-bold text-text mb-3">{service.title}</h3>
                <p className="text-text-muted mb-5">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features?.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-text-muted">
                      <Check className="w-4 h-4 text-accent flex-shrink-0" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="ghost" size="sm" href={`#servicio-${service.id}`}>
                  Ver más <ArrowRight className="w-4 h-4" aria-hidden="true" />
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
  const { title, subtitle, items, differentiators, sectionId = "ventajas", differentiatorsTitle = "Nuestros diferenciadores", differentiatorsSubtitle = "Detalles que marcan la diferencia entre un trabajo bien hecho y una experiencia excepcional." } = config;
  
  return (
    <>
      <Section id={sectionId} aria-labelledby={`${sectionId}-heading`}>
        <SectionHeader title={title} subtitle={subtitle} titleId={`${sectionId}-heading`} />
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((benefit, index) => {
              const Icon = benefitIcons[benefit.icon];
              return (
                <div 
                  key={benefit.title} 
                  className="group p-6 rounded-2xl bg-white border border-gray-100 hover:border-primary/50 hover:shadow-lg transition-all duration-300 animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-5 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    {Icon && <Icon className="w-7 h-7" aria-hidden="true" />}
                  </div>
                  <h3 className="text-xl font-heading font-bold text-text mb-3">{benefit.title}</h3>
                  <p className="text-text-muted">{benefit.description}</p>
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
              const Icon = benefitIcons[diff.icon];
              return (
                <div 
                  key={diff.title} 
                  className="text-center p-6 rounded-2xl bg-white border border-gray-100 animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                    {Icon && <Icon className="w-8 h-8" aria-hidden="true" />}
                  </div>
                  <h3 className="text-lg font-heading font-semibold text-text mb-2">{diff.title}</h3>
                  <p className="text-text-muted text-sm">{diff.description}</p>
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
  const { title, subtitle, members = [], sectionId = "equipo" } = config;
  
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
              {member.social && (
                <div className="flex items-center justify-center gap-3 mt-3">
                  {member.social.linkedin && (
                    <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-primary transition-colors" aria-label={`LinkedIn de ${member.name}`}>
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function FAQSection({ config }) {
  const { title, subtitle, faqs = [], sectionId = "faq" } = config;
  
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
