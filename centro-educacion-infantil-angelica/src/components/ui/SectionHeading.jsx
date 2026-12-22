export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  titleId,
  align = 'left',
  className = '',
}) {
  const alignClass = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left';

  return (
    <div className={`flex flex-col gap-4 mb-10 sm:mb-12 max-w-[62ch] ${alignClass} ${className}`}>
      {eyebrow && (
        <p className="editorial-eyebrow inline-flex items-center gap-3 text-accent-dark">
          <span className="hairline-accent inline-block h-px w-7 flex-shrink-0" aria-hidden="true" />
          <span>{eyebrow}</span>
        </p>
      )}
      {title && (
        <h2
          id={titleId}
          className="text-3xl sm:text-4xl lg:text-[2.9rem] font-heading font-semibold leading-[1.08] text-primary text-balance"
        >
          {title}
        </h2>
      )}
      {subtitle && (
        <p className="text-base sm:text-lg leading-relaxed text-text-muted max-w-[62ch]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
