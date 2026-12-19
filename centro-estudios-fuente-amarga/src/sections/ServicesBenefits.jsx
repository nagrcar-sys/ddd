import { ArrowRight, Check, Sparkles, Star, UserRound, HelpCircle } from "lucide-react";
import { Container, Section, SectionHeader } from "../components/ui/Container";
import Card, { CardBody } from "../components/ui/Card";
import Button from "../components/ui/Button";
import { getIcon, isExternalHref } from "../lib/utils";

// Fallback literal garantizado: nunca se renderizan tarjetas vacías.
const FALLBACK_SERVICES = [
  {
    id: "servicio-1",
    icon: "Users",
    title: "Grupos reducidos e individuales",
    description: "El objetivo es conseguir que el alumno aproveche al máximo la clase con una atención individualizada según sus necesidades.",
    features: ["Grupos reducidos", "Atención individualizada", "Ambiente de estudio cercano", "Seguimiento personal"],
  },
  {
    id: "servicio-2",
    icon: "BookOpen",
    title: "Todas las asignaturas",
    description: "Contamos con un equipo de profesionales titulados y especializados en las distintas áreas de conocimiento capacitados para resolver las dudas de los alumnos y ofrecerles apoyo en todas las materias y niveles educativos.",
    features: ["Todas las asignaturas", "Adaptado al ritmo del alumno", "Pruebas de acceso y Escuela de Adultos", "Seguimiento continuo"],
  },
  {
    id: "servicio-3",
    icon: "GraduationCap",
    title: "Primaria · ESO · Bachillerato",
    description: "Nuestro equipo de maestros, graduados y licenciados especializados en las distintas etapas educativas, ofrecen un acompañamiento académico personalizado desde primaria hasta bachillerato. Nuestro objetivo es proporcionar explicaciones claras, resolver las dudas del alumnado y ofrecer un apoyo constante y adaptado a las necesidades de cada curso.",
    features: ["Primaria", "ESO", "Bachillerato", "Apoyo adaptado a cada etapa"],
  },
  {
    id: "servicio-4",
    icon: "Target",
    title: "Asignaturas específicas de la PAU",
    description: "Preparación de asignaturas específicas de la PAU (Selectividad) para reforzar lo importante y alcanzar la nota objetivo.",
    features: ["Asignaturas específicas de la PAU", "Refuerzo de contenidos clave", "Resolución de dudas", "Enfoque en la nota objetivo"],
  },
  {
    id: "servicio-5",
    icon: "Clock",
    title: "Horarios de mañana y tarde",
    description: "Flexibilidad horaria para compatibilizar el estudio con el instituto, el trabajo u otras actividades. Consulta la disponibilidad.",
    features: ["Turnos de mañana y tarde", "Clases online", "Flexibilidad según disponibilidad", "Compatibilidad con tu rutina", "Consulta tramos por WhatsApp o teléfono"],
  },
];

function resolveService(service, index) {
  const fallback = FALLBACK_SERVICES[index] || FALLBACK_SERVICES[0];
  const hasText = (value) => typeof value === "string" && value.trim().length > 0;
  return {
    id: service?.id || fallback.id,
    icon: service?.icon || fallback.icon,
    title: hasText(service?.title) ? service.title : fallback.title,
    description: hasText(service?.description) ? service.description : fallback.description,
    features: Array.isArray(service?.features) && service.features.length ? service.features : fallback.features,
  };
}

export function ServicesSection({ config }) {
  const { title, subtitle, variant = "grid", items = [], sectionId = "servicios" } = config || {};
  const rawItems = Array.isArray(items) ? items : [];
  const safeItems = Array.from({ length: 5 }, (_, index) => resolveService(rawItems[index], index));
  const isList = variant === "list";
  const isFeatured = variant === "featured";

  return (
    <Section id={sectionId} aria-labelledby={`${sectionId}-heading`} className="bg-background">
      <SectionHeader title={title} subtitle={subtitle} titleId={`${sectionId}-heading`} />
      <Container>
        {isList ? (
          <div className="space-y-5">
            {safeItems.map((service, index) => {
              const Icon = getIcon(service.icon, Sparkles);
              const features = Array.isArray(service.features) ? service.features : [];
              return (
                <article key={service.id || index} data-testid="service-card" className="flex flex-col md:flex-row gap-6 p-6 sm:p-7 rounded-2xl bg-white border border-gray-100 shadow-sm">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 flex-shrink-0 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <Icon className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-heading font-bold text-text mb-2">{service.title}</h3>
                    <p className="text-text-muted mb-4 leading-relaxed">{service.description}</p>
                    {features.length > 0 && (
                      <ul className="flex flex-wrap gap-x-5 gap-y-2">
                        {features.map((feature, featureIndex) => (
                          <li key={`${service.id || index}-f-${featureIndex}`} className="flex items-center gap-2 text-sm text-text-muted">
                            <Check className="w-4 h-4 text-accent flex-shrink-0" aria-hidden="true" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : isFeatured ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {safeItems.map((service, index) => {
              const Icon = getIcon(service.icon, Sparkles);
              const features = Array.isArray(service.features) ? service.features : [];
              const featured = index === 0;
              return (
                <Card key={service.id || index} data-testid="service-card" className={`group ${featured ? 'md:col-span-2' : ''}`} hover>
                  <CardBody className={`p-6 sm:p-8 ${featured ? 'md:flex md:items-start md:gap-8' : ''}`}>
                    <div className={`${featured ? 'md:max-w-xl' : ''}`}>
                      <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-5">
                        <Icon className="w-7 h-7" aria-hidden="true" />
                      </div>
                      <h3 className={`font-heading font-bold text-text mb-3 ${featured ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>{service.title}</h3>
                      <p className="text-text-muted mb-5 leading-relaxed">{service.description}</p>
                    </div>
                    {features.length > 0 && (
                      <ul className={`grid gap-2.5 ${featured ? 'sm:grid-cols-2 md:flex-1 md:mt-2' : 'grid-cols-1'}`}>
                        {features.map((feature, featureIndex) => (
                          <li key={`${service.id || index}-f-${featureIndex}`} className="flex items-start gap-2 text-sm text-text-muted">
                            <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </CardBody>
                </Card>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {safeItems.map((service, index) => {
              const Icon = getIcon(service.icon, Sparkles);
              const features = Array.isArray(service.features) ? service.features : [];
              return (
                <Card key={service.id || index} data-testid="service-card" className="h-full">
                  <CardBody className="p-6 h-full flex flex-col">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-5">
                      <Icon className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-text mb-3">{service.title}</h3>
                    <p className="text-text-muted mb-5 leading-relaxed">{service.description}</p>
                    {features.length > 0 && (
                      <ul className="space-y-2 mt-auto">
                        {features.map((feature, featureIndex) => (
                          <li key={`${service.id || index}-f-${featureIndex}`} className="flex items-start gap-2 text-sm text-text-muted">
                            <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </CardBody>
                </Card>
              );
            })}
          </div>
        )}
      </Container>
    </Section>
  );
}

export function EditorialSection({ config }) {
  const {
    sectionId = "lo-que-nos-hace-diferentes",
    eyebrow = "Lo que nos hace diferente",
    title = "Un proyecto educativo liderado por Lorena",
    lead = "",
    pillars = [],
    offerTitle = "Nuestra oferta educativa",
    onlineNote = "",
    offerLevels = [],
    subjectsTitle = "Asignaturas",
    subjects = [],
    pauTitle = "Preparación para la PAU",
    pauText = "",
    pauClosing = "",
  } = config || {};

  return (
    <Section id={sectionId} aria-labelledby={`${sectionId}-heading`} className="bg-[#FFF8F1]">
      <Container>
        <div className="max-w-4xl mx-auto text-center mb-12">
          <p className="inline-flex items-center rounded-full bg-primary/10 px-4 py-2 text-sm font-bold tracking-[0.04em] text-primary mb-5 border border-primary/15">
            {eyebrow}
          </p>
          <h2 id={`${sectionId}-heading`} className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-primary leading-tight mb-6">
            {title}
          </h2>
          <p className="text-lg sm:text-xl text-[#1D4ED8] leading-relaxed font-medium">{lead}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-10">
          {pillars.map((pillar, index) => {
            const Icon = getIcon(pillar.icon, Sparkles);
            const bullets = Array.isArray(pillar.bullets) ? pillar.bullets : [];
            return (
              <article key={`${pillar.title}-${index}`} className="bg-white rounded-2xl border border-orange-100 shadow-sm p-6 sm:p-8 h-full">
                <div className="w-14 h-14 rounded-2xl bg-accent/15 flex items-center justify-center text-primary mb-5">
                  <Icon className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-primary mb-3">{pillar.title}</h3>
                <p className="text-text-muted leading-relaxed text-base sm:text-lg">{pillar.description}</p>
                {bullets.length > 0 && (
                  <ul className="mt-5 space-y-3">
                    {bullets.map((bullet, bIndex) => (
                      <li key={`${pillar.title}-b-${bIndex}`} className="flex items-start gap-3 text-text">
                        <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="leading-relaxed font-medium">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <article className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8">
            <p className="text-sm font-bold tracking-[0.08em] uppercase text-accent-dark mb-3">Formación</p>
            <h3 className={`text-2xl sm:text-3xl font-heading font-bold text-primary ${onlineNote ? 'mb-3' : 'mb-5'}`}>{offerTitle}</h3>
            {onlineNote && (
              <p className="inline-flex items-center rounded-full bg-accent/15 text-primary px-3 py-1.5 text-sm font-bold mb-5 border border-accent/25">
                {onlineNote}
              </p>
            )}
            <ul className="space-y-3">
              {offerLevels.map((item, index) => (
                <li key={`level-${index}`} className="flex items-start gap-3 text-text">
                  <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 pt-6 border-t border-gray-100">
              <p className="text-sm font-bold tracking-[0.08em] uppercase text-accent-dark mb-3">{subjectsTitle}</p>
              <div className="flex flex-wrap gap-2">
                {subjects.map((subject, index) => (
                  <span key={`subject-${index}`} className="inline-flex items-center rounded-full bg-primary/8 text-primary px-3 py-1.5 text-sm font-semibold border border-primary/10">
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          </article>

          <article className="bg-primary text-white rounded-2xl shadow-sm p-6 sm:p-8 flex flex-col justify-between border border-primary-dark/20">
            <div>
              <p className="text-sm font-bold tracking-[0.08em] uppercase text-accent-light mb-3">Objetivo PAU</p>
              <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-5">{pauTitle}</h3>
              <p className="text-white/90 text-lg leading-relaxed mb-6">{pauText}</p>
            </div>
            <div className="rounded-xl bg-white/10 border border-white/15 p-5">
              <p className="text-xl sm:text-2xl font-heading font-bold text-white leading-snug">{pauClosing}</p>
            </div>
          </article>
        </div>
      </Container>
    </Section>
  );
}

export function BenefitsSection({ config }) {
  const { title, subtitle, items = [], differentiators = [], sectionId = "beneficios", differentiatorsTitle = "Lo que nos hace diferentes", differentiatorsSubtitle } = config || {};
  return (
    <>
      <Section id={sectionId} aria-labelledby={`${sectionId}-heading`} className="bg-surface">
        <SectionHeader title={title} subtitle={subtitle} titleId={`${sectionId}-heading`} />
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((benefit, index) => {
              const Icon = getIcon(benefit.icon, Star);
              return (
                <div key={`${benefit.title}-${index}`} className="group p-6 rounded-2xl bg-white border border-gray-100 hover:border-primary/20 hover:shadow-lg transition-all duration-300">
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

      {differentiators.length > 0 && (
        <Section variant="sm" className="bg-white" aria-labelledby="diferenciadores-heading">
          <Container>
            <SectionHeader title={differentiatorsTitle} subtitle={differentiatorsSubtitle} titleId="diferenciadores-heading" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {differentiators.map((diff, index) => {
                const Icon = getIcon(diff.icon, Star);
                return (
                  <div key={`${diff.title}-${index}`} className="text-center p-6 rounded-2xl bg-surface border border-gray-100">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-accent/15 flex items-center justify-center text-accent-dark">
                      <Icon className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-heading font-semibold text-text mb-2">{diff.title}</h3>
                    <p className="text-text-muted text-sm leading-relaxed">{diff.description}</p>
                  </div>
                );
              })}
            </div>
          </Container>
        </Section>
      )}
    </>
  );
}

export function TeamSection({ config }) {
  const { title, subtitle, members = [], sectionId = "equipo" } = config || {};
  if (!members.length) return null;
  return (
    <Section id={sectionId} aria-labelledby={`${sectionId}-heading`} className="bg-surface">
      <SectionHeader title={title} subtitle={subtitle} titleId={`${sectionId}-heading`} />
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {members.map((member, index) => (
            <article key={`${member.name}-${index}`} className="text-center p-6 rounded-2xl bg-white border border-gray-100">
              <div className="w-28 h-28 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                {member.image ? (
                  <img src={member.image} alt="" className="w-full h-full object-cover" loading="lazy" />
                ) : (
                  <UserRound className="w-14 h-14 text-primary" aria-hidden="true" />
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
  const { title, subtitle, faqs = [], sectionId = "faq" } = config || {};
  if (!faqs.length) return null;
  return (
    <Section id={sectionId} aria-labelledby={`${sectionId}-heading`}>
      <SectionHeader title={title} subtitle={subtitle} titleId={`${sectionId}-heading`} />
      <Container>
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <details key={`${faq.question}-${index}`} className="group bg-white border border-gray-100 rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between gap-4 p-6 cursor-pointer list-none">
                <h3 className="text-lg font-heading font-semibold text-text">{faq.question}</h3>
                <HelpCircle className="w-5 h-5 text-text-muted group-open:text-primary transition-colors flex-shrink-0" aria-hidden="true" />
              </summary>
              <div className="px-6 pb-6 text-text-muted leading-relaxed"><p>{faq.answer}</p></div>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  );
}
