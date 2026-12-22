import { ImagePlus } from 'lucide-react';
import { Container, Section } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';

export function GallerySection({ config }) {
  const { sectionId = 'galeria', eyebrow, title, subtitle, note, items = [] } = config || {};

  return (
    <Section id={sectionId} className="bg-background" containerSize="xl">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
          titleId={`${sectionId}-heading`}
          className="mb-0 max-w-[56ch]"
        />
        <p className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-text-muted lg:mb-12 lg:self-auto">
          <ImagePlus className="h-4 w-4 text-primary" aria-hidden="true" />
          Preparado para fotografía real
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {items.map((item) => (
          <figure key={item.id || item.photoSlot} className="min-w-0" data-photo-slot={item.photoSlot}>
            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-surface-dark">
              <img
                src={item.src}
                alt={item.alt || item.title || ''}
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="mt-3.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <div className="min-w-0">
                <p className="editorial-eyebrow text-accent-dark">{item.category}</p>
                <h3 className="mt-1 font-heading text-xl font-semibold text-primary">{item.title}</h3>
              </div>
              <span className="text-xs text-text-muted">Hueco: {item.photoSlot}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      {note && (
        <p className="mt-8 border-t border-border pt-6 text-sm leading-relaxed text-text-muted max-w-[70ch]">
          {note}
        </p>
      )}
    </Section>
  );
}
