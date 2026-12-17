import { forwardRef } from "react";

const Card = forwardRef(({ children, className = "", hover = true, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={`bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden 
        ${hover ? "transition-all duration-300 hover:shadow-lg hover:-translate-y-1" : ""} 
        ${className}`}
      {...props}
    >
      {children}
    </div>
  );
});

Card.displayName = "Card";

export const CardHeader = forwardRef(({ children, className = "", ...props }, ref) => (
  <div ref={ref} className={`px-6 py-4 border-b border-gray-100 ${className}`} {...props}>
    {children}
  </div>
));

CardHeader.displayName = "CardHeader";

export const CardBody = forwardRef(({ children, className = "", ...props }, ref) => (
  <div ref={ref} className={`px-6 py-4 ${className}`} {...props}>
    {children}
  </div>
));

CardBody.displayName = "CardBody";

export const CardFooter = forwardRef(({ children, className = "", ...props }, ref) => (
  <div ref={ref} className={`px-6 py-4 border-t border-gray-100 bg-gray-50 ${className}`} {...props}>
    {children}
  </div>
));

CardFooter.displayName = "CardFooter";

export default Card;