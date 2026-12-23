import React, { forwardRef, useMemo } from 'react';

const Button = forwardRef((
  {
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    isLoading = false,
    leftIcon,
    rightIcon,
    asChild = false,
    href,
    ...props
  },
  ref
) => {
  const baseClasses = useMemo(() =>
    'inline-flex items-center justify-center gap-2 font-medium rounded-[var(--radius-default)] transition-all duration-200 ' +
    'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary ' +
    'disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap', []);

  const variants = useMemo(() => ({
    primary: 'bg-primary text-white hover:bg-primary-light shadow-sm hover:shadow-md',
    secondary: 'bg-accent text-primary-dark hover:bg-accent-light shadow-sm hover:shadow-md',
    outline: 'border border-primary/30 text-primary bg-transparent hover:bg-primary hover:text-white',
    ghost: 'text-primary hover:bg-primary/10',
    light: 'bg-white text-primary hover:bg-white/90 shadow-sm',
    'outline-light': 'border border-white/50 text-white hover:bg-white hover:text-primary',
  }), []);

  const sizes = useMemo(() => ({
    sm: 'px-4 py-2 text-sm md:text-[15px]',
    md: 'px-6 py-3 text-base md:text-[17px]',
    lg: 'px-7 py-3.5 text-base sm:text-lg',
  }), []);

  const classNameStr = `${baseClasses} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`.trim();

  if (asChild && React.isValidElement(children)) {
    const child = children;
    const mergedProps = {
      ...child.props,
      className: `${classNameStr} ${child.props.className || ''}`.trim(),
      ref,
      ...props,
    };
    if (href && !child.props.href) mergedProps.href = href;
    return React.cloneElement(child, mergedProps);
  }

  const Component = href ? 'a' : 'button';
  const isExternal = typeof href === 'string' && /^https?:\/\//.test(href);
  const buttonProps = {
    ref,
    className: classNameStr,
    disabled: isLoading || props.disabled,
    ...(href && { href }),
    ...(href && isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {}),
    ...props,
  };

  return (
    <Component {...buttonProps}>
      {isLoading ? (
        <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      ) : leftIcon ? (
        <span className="flex-shrink-0">{leftIcon}</span>
      ) : null}
      {children}
      {!isLoading && rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
    </Component>
  );
});

Button.displayName = 'Button';
export default Button;
