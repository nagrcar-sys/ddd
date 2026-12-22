import { ArrowRight } from 'lucide-react';
import { Container, Section } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';

const LAYOUTS = [
  // Fila 1: bloque amplio + panel lateral más compacto
  'lg:col-span-7 bg-white border border-border rounded-2xl p-7 sm:p-9',
  'lg:col-span-5 bg-surface-dark/70 border border-border rounded-2xl p-7 sm:p-9',
  // Fila 2: desplazamiento editorial con aire a los lados
  'lg:col-span-5 lg:col-start-2 bg-white border border-border rounded-2xl p-7 sm:p-9',
  'lg:col-span-6 lg:col-start-7 bg-primary text-white rounded-2xl p-7 sm:p-9',
];

export function PillarsSection({ config }) {
  const { sectionId = 'pilares', eyebrow, title, subtitle, items = [] } = config || {};

  return (
    <Section id={sectionId} className="bg-background" containerSize="xl">
      <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} titleId={`${sectionId}-heading`} />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
        {items.map((item, index) => {
          const dark = index === 3;
          const accentClass = ['bg-rainbow-mint', 'bg-rainbow-amber', 'bg-rainbow-coral', 'bg-rainbow-mint'][index % 4];

          return (
            <article
              key={item.id || index}
              className={`group relative flex min-w-0 flex-col justify-between overflow-hidden ${LAYOUTS[index] || LAYOUTS[0]}`}
            >
              <div
                className={`rainbow-hairline absolute inset-x-7 top-0 ${dark ? 'opacity-40' : ''}`}
                aria-hidden="true"
              />

              <div className="min-w-0">
                <div className="flex items-baseline justify-between gap-4">
                  <p className={`editorial-eyebrow ${dark ? 'text-white/65' : 'text-accent-dark'}`}>
                    {item.eyebrow}
                  </p>
                  <span
                    className={`font-heading text-3xl sm:text-4xl font-semibold tracking-tight tabular-nums ${
                      dark ? 'text-white/25' : 'text-primary/12'
                    }`}
                    aria-hidden="true"
                  >
                    {item.number}
                  </span>
                </div>

                <h3
                  className={`mt-6 font-heading text-2xl sm:text-[1.85rem] font-semibold leading-[1.12] tracking-tight text-balance ${
                    dark ? 'text-white' : 'text-primary'
                  }`}
                >
                  {item.title}
                </h3>

                <p
                  className={`mt-4 max-w-[52ch] text-[15px] sm:text-base leading-relaxed ${
                    dark ? 'text-white/80' : 'text-text-muted'
                  }`}
                >
                  {item.description}
                </p>
              </div>

              <div
                className={`mt-7 border-t pt-5 ${
                  dark ? 'border-white/15' : 'border-border-light'
                }`}
              >
                <p className={`flex items-start gap-3 text-sm leading-relaxed ${dark ? 'text-white/75' : 'text-text-light'}`}>
                  <span className={`mt-2 h-1.5 w-5 flex-shrink-0 rounded-full ${accentClass}`} aria-hidden="true" />
                  <span className={index === 2 ? 'italic font-heading text-base' : ''}>{item.note}</span>
                </p>
                {dark && (
                  <a
                    href="#contacto"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent-light hover:text-white transition-colors"
                  >
                    Conoce las instalaciones en una visita
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
