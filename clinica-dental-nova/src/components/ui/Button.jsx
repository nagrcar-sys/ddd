import React, { forwardRef, useMemo } from "react";
import { Link as RouterLink } from "react-router-dom";

const Button = forwardRef((
  {
    children,
    variant = "primary",
    size = "md",
    className = "",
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
    "inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-200 " +
    "focus:outline-none focus:ring-2 focus:ring-offset-2 " +
    "disabled:opacity-50 disabled:cursor-not-allowed", []);

  const variants = useMemo(() => ({
    primary: "bg-primary text-white hover:bg-primary-light focus:ring-primary",
    secondary: "bg-accent text-primary-dark hover:bg-accent-light focus:ring-accent",
    outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary",
    ghost: "text-primary hover:bg-primary/10 focus:ring-primary",
  }), []);

  const sizes = useMemo(() => ({
    sm: "px-3 py-1.5 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  }), []);

  const classNameStr = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

  // If asChild is true and children is a single element, render that element with merged props
  // This is a simplified asChild pattern - in production you'd use Radix Slot
  if (asChild && typeof children === "object" && children !== null && children.props) {
    const child = children;
    const mergedProps = {
      ...child.props,
      className: `${classNameStr} ${child.props.className || ""}`,
      ref,
      ...props,
    };
    // If href is provided on Button and child is a Link, ensure href is passed
    if (href && !child.props.href) {
      mergedProps.href = href;
    }
    return React.cloneElement(child, mergedProps);
  }

  // Determine component: if href is provided, render <a>, otherwise <button>
  const Component = href ? "a" : "button";

  const buttonProps = {
    ref,
    className: classNameStr,
    disabled: isLoading || props.disabled,
    ...(href && { href }),
    ...props,
  };

  return (
    <Component {...buttonProps}>
      {isLoading ? (
        <svg
          className="animate-spin h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      ) : leftIcon ? (
        <span className="flex-shrink-0">{leftIcon}</span>
      ) : null}
      {children}
      {!isLoading && rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
    </Component>
  );
});

Button.displayName = "Button";

export default Button;
