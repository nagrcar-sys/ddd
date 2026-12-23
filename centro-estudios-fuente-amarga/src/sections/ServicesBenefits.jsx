import { ArrowRight, Check, Sparkles, Star, UserRound, HelpCircle, Clock, GraduationCap, BookOpen, Users, Target, MapPin } from "lucide-react";
import { Container, Section, SectionHeader } from "../components/ui/Container";
import Card, { CardBody } from "../components/ui/Card";
import Button from "../components/ui/Button";
import { getIcon, isExternalHref } from "../lib/utils";

const FALLBACK_SERVICES = [
  {
    id: "servicio-1",
    icon: "Users",
    eyebrow: "Atención cercana",
    title: "Grupos reducidos e individuales",
    description:
      "El objetivo es conseguir que el alumno aproveche al máximo la clase con una atención individualizada según sus necesidades.",
    features: ["Grupos reducidos", "Atención individualizada", "Ambiente de estudio cercano", "Seguimiento personal"],
    cta: { label: "Reservar plaza", value: "grupos-individual" },
  },
  {
    id: "servicio-2",
    icon: "BookOpen",
    eyebrow: "Apoyo integral",
    title: "Todas las asignaturas",
    description:
      "Contamos con un equipo de profesionales titulados y especializados en las distintas áreas de conocimiento capacitados para resolver las dudas de los alumnos y ofrecerles apoyo en todas las materias y niveles educativos.",
    features: ["Todas las asignaturas", "Adaptado al ritmo del alumno", "Pruebas de acceso y Escuela de Adultos", "Seguimiento continuo"],
    cta: { label: "Pedir información", value: "pruebas-acceso-adultos" },
  },
  {
    id: "servicio-3",
    icon: "GraduationCap",
    eyebrow: "Etapas educativas",
    title: "Primaria, ESO y Bachillerato",
    description:
      "Nuestro equipo de maestros, graduados y licenciados especializados en las distintas etapas educativas ofrece acompañamiento académico personalizado desde primaria hasta bachillerato.",
    features: ["Primaria", "ESO", "Bachillerato", "Apoyo adaptado a cada etapa"],
    cta: { label: "Ver opciones", value: "primaria-eso-bachillerato" },
  },
  {
    id: "servicio-4",
    icon: "Target",
    eyebrow: "Objetivo nota",
    title: "Asignaturas específicas de la PAU",
    description:
      "Preparación de asignaturas específicas de la PAU (Selectividad) para reforzar lo importante y alcanzar la nota objetivo.",
    features: ["Asignaturas específicas de la PAU", "Refuerzo de contenidos clave", "Resolución de dudas", "Enfoque en la nota objetivo"],
    cta: { label: "Preparar la PAU", value: "pau" },
  },
  {
    id: "servicio-5",
    icon: "Clock",
    eyebrow: "Flexibilidad real",
    title: "Horarios de mañana y tarde",
    description:
      "Flexibilidad horaria para compatibilizar el estudio con el instituto, el trabajo u otras actividades. Consulta la disponibilidad.",
    features: ["Turnos de mañana y tarde", "Clases online", "Flexibilidad según disponibilidad", "Consulta por WhatsApp o teléfono"],
    cta: { label: "Consultar horarios", value: "horario" },
  },
];

function resolveService(service, index) {
  const fallback = FALLBACK_SERVICES[index] || FALLBACK_SERVICES[0];
  const hasText = (value) => typeof value === "string" && value.trim().length > 0;
  return {
    id: service?.id || fallback.id,
    icon: service?.icon || fallback.icon,
    eyebrow: service?.eyebrow || fallback.eyebrow,
    title: hasText(service?.title) ? service.title : fallback.title,
    description: hasText(service?.description) ? service.description : fallback.description,
    features: Array.isArray(service?.features) && service.features.length ? service.features : fallback.features,
    cta: service?.cta || fallback.cta,
  };
}

function selectService(value) {
  if (!value) return;
  try {
    window.dispatchEvent(new CustomEvent('select-service', { detail: { value } }));
  } catch {
    // no-op
  }
  const select = document.querySelector('#contacto select[name="service"]');
  if (select) {
    select.value = value;
    select.dispatchEvent(new Event('change', { bubbles: true }));
  }
  const form = document.querySelector('#contacto form');
  if (form) requestAnimationFrame(() => form.focus({ preventScroll: true }));
}

export function ServicesSection({ config }) {
  const { eyebrow = "Servicios", title, subtitle, variant = "grid", items = [], sectionId = "servicios", note } = config || {};
  const rawItems = Array.isArray(items) ? items : [];
  const safeItems = rawItems.length
    ? rawItems.map((item, index) => resolveService(item, index))
    : FALLBACK_SERVICES.map((item, index) => resolveService(item, index));
  const NoteIcon = note?.icon ? getIcon(note.icon, Clock) : null;

  return (
    <Section id={sectionId} aria-labelledby={`${sectionId}-heading`} className="bg-background">
      <SectionHeader
        eyebrow={eyebrow}
        title={title}
        subtitle={subtitle}
        titleId={`${sectionId}-heading`}
        align="left"
        className="max-w-3xl"
      />
      <Container>
        {note && (
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl border border-accent/25 bg-[#FFF7EE] px-5 py-4 sm:px-6 sm:py-5">
            {NoteIcon && (
              <span className="w-11 h-11 rounded-xl bg-white border border-accent/20 flex items-center justify-center text-accent-dark flex-shrink-0">
                <NoteIcon className="w-5 h-5" aria-hidden="true" />
              </span>
            )}
            <div className="min-w-0">
              {note.title && <p className="font-heading font-semibold text-primary text-lg leading-snug">{note.title}</p>}
              {note.text && <p className="text-text-muted text-sm sm:text-[15px] leading-relaxed mt-0.5">{note.text}</p>}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {safeItems.map((service, index) => {
            const Icon = getIcon(service.icon, Sparkles);
            const features = Array.isArray(service.features) ? service.features : [];
            const tone = index % 2 === 0 ? 'bg-white' : 'bg-[#FBF8F4]';
            return (
              <article
                key={service.id || index}
                data-testid="service-card"
                className={`group relative flex flex-col rounded-2xl border border-primary/[0.08] ${tone} p-6 sm:p-7 lg:p-8 shadow-[0_1px_2px_rgba(16,32,58,0.03)] hover:shadow-[0_18px_40px_-24px_rgba(16,32,58,0.22)] hover:border-primary/15 transition-all duration-300`}
              >
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-primary/[0.06] border border-primary/8 flex items-center justify-center text-primary flex-shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-accent-dark">{service.eyebrow}</p>
                  </div>
                  <span className="text-xs font-medium tabular-nums text-text-muted/60 pt-1">{String(index + 1).padStart(2, "0")}</span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-[1.7rem] font-heading font-bold text-primary mb-3 leading-tight tracking-tight text-balance">
                    {service.title}
                  </h3>
                  <p className="text-text-muted leading-relaxed text-[15px] sm:text-base max-w-[58ch]">
                    {service.description}
                  </p>
                </div>

                {features.length > 0 && (
                  <ul className="mt-6 grid gap-2.5 grid-cols-1 sm:grid-cols-2">
                    {features.map((feature, featureIndex) => (
                      <li key={`${service.id || index}-f-${featureIndex}`} className="flex items-start gap-2.5 text-sm text-text-light">
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto pt-7">
                  <div className="pt-5 border-t border-primary/[0.07] flex items-center justify-between gap-4">
                    <a
                      href="#contacto"
                      onClick={(e) => {
                        if (!service.cta?.value) return;
                        e.preventDefault();
                        selectService(service.cta.value);
                        const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
                        document.getElementById('contacto')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
                      }}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-light transition-colors group/link"
                    >
                      {service.cta?.label || 'Solicitar información'}
                      <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5" aria-hidden="true" />
                    </a>
                    <span className="text-xs text-text-muted whitespace-nowrap">Presencial / online</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}


export function EditorialSection({ config }) {
  const {
    sectionId = "lo-que-nos-hace-diferentes",
    eyebrow = "Quiénes somos",
    title = "Un proyecto educativo liderado por Lorena",
    lead = "",
    image,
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
    <Section id={sectionId} aria-labelledby={`${sectionId}-heading`} className="bg-[#F7F4EF] overflow-x-clip">
      <Container size="2xl">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32 xl:top-36">
            <p className="inline-flex items-center gap-3 text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-accent-dark mb-5">
              <span className="w-8 h-px bg-accent" aria-hidden="true" />
              {eyebrow}
            </p>
            <h2 id={`${sectionId}-heading`} className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-primary leading-[1.06] tracking-tight mb-6 text-balance">
              {title}
            </h2>
            <p className="text-base sm:text-lg text-text-muted leading-relaxed max-w-[38rem] mb-8">{lead}</p>

            <div className="space-y-5">
              {pillars.map((pillar, index) => {
                const Icon = getIcon(pillar.icon, Sparkles);
                const bullets = Array.isArray(pillar.bullets) ? pillar.bullets : [];
                return (
                  <div key={`${pillar.title}-${index}`} className="border-t border-primary/10 pt-5">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-white border border-primary/8 flex items-center justify-center text-primary flex-shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-lg font-heading font-semibold text-text mb-2">{pillar.title}</h3>
                        <p className="text-text-muted leading-relaxed text-[15px]">{pillar.description}</p>
                        {bullets.length > 0 && (
                          <ul className="mt-4 space-y-2.5">
                            {bullets.map((bullet, bIndex) => (
                              <li key={`${pillar.title}-b-${bIndex}`} className="flex items-start gap-2.5 text-sm text-text-light">
                                <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
                                <span className="leading-relaxed">{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            {image?.src && (
              <figure className="overflow-hidden rounded-2xl border border-primary/[0.08] bg-white shadow-[0_1px_2px_rgba(16,32,58,0.03)]">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F0EBE4]">
                  <img
                    src={image.src}
                    alt={image.alt || "Centro de Estudios Fuenteamarga"}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                {image.caption && (
                  <figcaption className="flex items-center gap-2.5 px-5 py-3.5 text-sm text-text-muted bg-white">
                    <MapPin className="w-4 h-4 text-accent-dark flex-shrink-0" aria-hidden="true" />
                    <span>{image.caption}</span>
                  </figcaption>
                )}
              </figure>
            )}

            <article className="bg-white rounded-2xl border border-primary/[0.08] shadow-[0_1px_2px_rgba(16,32,58,0.03)] p-6 sm:p-8 lg:p-9">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-7">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-accent-dark mb-3">Formación</p>
                  <h3 className="text-2xl sm:text-3xl font-heading font-bold text-primary tracking-tight">{offerTitle}</h3>
                </div>
                {onlineNote && (
                  <span className="inline-flex items-center rounded-full bg-[#FFF3E6] text-primary px-3 py-1.5 text-xs font-semibold border border-accent/20">
                    {onlineNote}
                  </span>
                )}
              </div>

              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                {offerLevels.map((item, index) => (
                  <li key={`level-${index}`} className="flex items-start gap-3 text-text-light py-2 border-b border-primary/[0.06] last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
                    <span className="leading-relaxed text-[15px]">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-7 border-t border-primary/[0.08]">
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-accent-dark mb-4">{subjectsTitle}</p>
                <div className="flex flex-wrap gap-2">
                  {subjects.map((subject, index) => (
                    <span key={`subject-${index}`} className="inline-flex items-center rounded-full bg-surface text-text-light px-3.5 py-1.5 text-sm border border-primary/[0.07]">
                      {subject}
                    </span>
                  ))}
                </div>
              </div>
            </article>

            <article className="bg-primary text-white rounded-2xl p-6 sm:p-8 lg:p-9 relative overflow-hidden">
              <div className="pointer-events-none absolute -right-16 -top-16 w-56 h-56 rounded-full bg-accent/15 blur-2xl" aria-hidden="true" />
              <div className="pointer-events-none absolute left-0 bottom-0 w-40 h-40 rounded-full bg-white/5 blur-2xl" aria-hidden="true" />
              <div className="relative">
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-accent-light/90 mb-3">Objetivo PAU</p>
                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-4 tracking-tight">{pauTitle}</h3>
                <p className="text-white/82 text-base sm:text-lg leading-relaxed max-w-[46rem] mb-8">{pauText}</p>
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 pt-6 border-t border-white/12">
                  <p className="text-xl sm:text-2xl font-heading font-semibold text-white leading-snug max-w-[28rem]">
                    {pauClosing}
                  </p>
                  <a href="#contacto" className="inline-flex items-center gap-2 text-sm font-semibold text-accent-light hover:text-white transition-colors whitespace-nowrap">
                    Consultar preparación
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </Container>
    </Section>
  );
}


export function BenefitsSection({ config }) {
  const { eyebrow = "Por qué elegirnos", title, subtitle, items = [], differentiators = [], sectionId = "por-que-elegirnos", differentiatorsTitle = "Lo que nos hace diferentes", differentiatorsSubtitle } = config || {};
  return (
    <>
      <Section id={sectionId} aria-labelledby={`${sectionId}-heading`} className="bg-background">
        <SectionHeader eyebrow={eyebrow} title={title} subtitle={subtitle} titleId={`${sectionId}-heading`} align="left" />
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-10">
            {items.map((benefit, index) => {
              const Icon = getIcon(benefit.icon, Star);
              return (
                <div key={`${benefit.title}-${index}`} className="group relative pl-5 border-l border-primary/12 hover:border-accent transition-colors duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-surface border border-primary/[0.07] flex items-center justify-center text-primary">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-text-muted/70 tabular-nums">0{index + 1}</span>
                  </div>
                  <h3 className="text-xl font-heading font-bold text-text mb-2.5 tracking-tight">{benefit.title}</h3>
                  <p className="text-text-muted leading-relaxed text-[15px] max-w-[34ch]">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      {differentiators.length > 0 && (
        <Section variant="sm" className="bg-surface border-y border-primary/[0.06]" aria-labelledby="diferenciadores-heading">
          <Container>
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-start">
              <div className="lg:col-span-4">
                <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-accent-dark mb-4">Confianza local</p>
                <h2 id="diferenciadores-heading" className="text-2xl sm:text-3xl font-heading font-bold text-primary tracking-tight leading-tight mb-4">{differentiatorsTitle}</h2>
                {differentiatorsSubtitle && <p className="text-text-muted leading-relaxed">{differentiatorsSubtitle}</p>}
              </div>
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {differentiators.map((diff, index) => {
                  const Icon = getIcon(diff.icon, Star);
                  return (
                    <div key={`${diff.title}-${index}`} className="flex gap-4 p-5 rounded-xl bg-white/70 border border-primary/[0.06]">
                      <div className="w-11 h-11 rounded-xl bg-[#FFF3E6] border border-accent/15 flex items-center justify-center text-accent-dark flex-shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-base font-heading font-semibold text-text mb-1.5">{diff.title}</h3>
                        <p className="text-text-muted text-sm leading-relaxed">{diff.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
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
