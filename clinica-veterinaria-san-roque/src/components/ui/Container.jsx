export const Container = ({ children, className = '', size = '7xl' }) => {
  const sizes = {
    sm: 'max-w-3xl',
    md: 'max-w-5xl',
    lg: 'max-w-6xl',
    xl: 'max-w-7xl',
    full: 'max-w-full',
  };

  return (
    <div className={`mx-auto px-4 sm:px-6 lg:px-8 ${sizes[size]} ${className}`}>
      {children}
    </div>
  );
};

export const Section = ({ 
  children, 
  className = '', 
  id, 
  variant = 'default',
  containerSize = 'xl'
}) => {
  const variants = {
    default: 'py-16 sm:py-24 lg:py-32',
    sm: 'py-12 sm:py-16 lg:py-20',
    lg: 'py-24 sm:py-32 lg:py-40',
    none: '',
  };

  return (
    <section 
      id={id} 
      className={`${variants[variant]} ${className}`}
      aria-labelledby={id ? id + "-heading" : undefined}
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
  titleId 
}) => {
  const alignClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  return (
    <div className={`flex flex-col gap-4 mb-12 ${alignClasses[align]} ${className}`}>
      {title && (
        <h2 
          id={titleId}
          className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-text"
        >
          {title}
        </h2>
      )}
      {subtitle && (
        <p className="text-lg sm:text-xl text-text-muted max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
};