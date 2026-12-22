export const Container = ({ children, className = '', size = 'xl' }) => {
  const sizes = {
    sm: 'max-w-3xl',
    md: 'max-w-5xl',
    lg: 'max-w-6xl',
    xl: 'max-w-7xl',
    '2xl': 'max-w-[1400px]',
    full: 'max-w-full',
  };

  return (
    <div className={`mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-8 ${sizes[size] || sizes.xl} ${className}`}>
      {children}
    </div>
  );
};

export const Section = ({ children, className = '', id, variant = 'default', containerSize = 'xl' }) => {
  const variants = {
    default: 'py-16 sm:py-20 lg:py-28',
    sm: 'py-12 sm:py-16 lg:py-20',
    lg: 'py-24 sm:py-32',
    none: '',
  };

  return (
    <section id={id} className={`${variants[variant]} ${className}`} aria-labelledby={id ? `${id}-heading` : undefined}>
      <Container size={containerSize}>{children}</Container>
    </section>
  );
};
