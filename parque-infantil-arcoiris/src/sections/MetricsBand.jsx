import { Container } from '../components/ui/Container';

export function MetricsBand({ config }) {
  const { eyebrow, items = [] } = config || {};
  if (!items.length) return null;

  return (
    <section aria-label={eyebrow || 'Datos destacados'} className="border-b border-border bg-surface/70">
      <Container>
        {eyebrow && (
          <p className="editorial-eyebrow pt-6 text-text-muted">{eyebrow}</p>
        )}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {items.map((item, index) => (
            <div
              key={`${item.value}-${index}`}
              className={`min-w-0 border-border px-4 py-6 sm:px-5 sm:py-7 lg:px-6 ${
                index % 2 === 1 ? 'border-l' : ''
              } sm:border-l sm:first:border-l-0 sm:[&:nth-child(4)]:border-l-0 lg:[&:nth-child(4)]:border-l ${
                index > 1 ? 'border-t sm:border-t-0' : ''
              } ${index === items.length - 1 && items.length % 2 === 1 ? 'col-span-2 sm:col-span-1' : ''}`}
            >
              <p className="font-heading text-2xl sm:text-[1.75rem] font-semibold tracking-tight tabular-nums text-primary leading-none">
                {item.value}
              </p>
              <p className="mt-2.5 text-xs sm:text-sm leading-snug text-text-muted max-w-[18ch]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
