export const Container = ({ children, className = '', size = '7xl' }) => {
  const sizes = {
    sm: 'max-w-3xl',
    md: 'max-w-5xl',
    lg: 'max-w-6xl',
    xl: 'max-w-7xl',
    '2xl': 'max-w-[90rem]',
    full: 'max-w-full',
  };

  return (
    <div className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${sizes[size] || sizes.xl} ${className}`}>
      {children}
    </div>
  );
};

export const Section = ({
  children,
  className = '',
  id,
  variant = 'default',
  containerSize = 'xl',
}) => {
  const variants = {
    default: 'py-20 sm:py-24 lg:py-32',
    sm: 'py-14 sm:py-16 lg:py-20',
    lg: 'py-24 sm:py-32 lg:py-40',
    none: '',
  };

  return (
    <section
      id={id}
      className={`${variants[variant] || variants.default} ${className}`}
      aria-labelledby={id ? `${id}-heading` : undefined}
    >
      <Container size={containerSize}>{children}</Container>
    </section>
  );
};

export const SectionHeader = ({
  title,
  subtitle,
  className = '',
  align = 'center',
  titleId,
  eyebrow,
}) => {
  const alignClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center mx-auto',
    right: 'text-right items-end ml-auto',
  };

  return (
    <div className={`flex max-w-3xl flex-col gap-4 mb-12 sm:mb-16 ${alignClasses[align] || alignClasses.center} ${className}`}>
      {eyebrow && (
        <p className="text-[11px] sm:text-xs md:text-[13px] font-semibold tracking-[0.22em] uppercase text-accent-dark">{eyebrow}</p>
      )}
      {title && (
        <h2
          id={titleId}
          className="text-3xl sm:text-4xl md:text-[2.5rem] lg:text-[3.25rem] font-heading font-bold text-text tracking-tight leading-[1.06] text-balance"
        >
          {title}
        </h2>
      )}
      {subtitle && (
        <p className="text-lg sm:text-xl md:text-[21px] lg:text-[22px] text-text-muted max-w-[62ch] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};