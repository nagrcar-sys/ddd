import { forwardRef } from 'react';

export const Input = forwardRef(({ label, error, className = '', ...props }, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-base md:text-[17px] font-medium text-text mb-2">{label}</label>
      )}
      <input
        ref={ref}
        className={`
          w-full px-4 py-3 text-[17px] md:text-[18px] rounded-lg border transition-all duration-200 
          focus:ring-2 focus:outline-none 
          ${error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-primary focus:border-primary'}
          ${className}
        `}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? 'error-message' : undefined}
        {...props}
      />
      {error && (
        <p id="error-message" className="mt-1.5 text-base md:text-[17px] text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export const Textarea = forwardRef(({ label, error, className = '', ...props }, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-base md:text-[17px] font-medium text-text mb-2">{label}</label>
      )}
      <textarea
        ref={ref}
        className={`
          w-full px-4 py-3 text-[17px] md:text-[18px] rounded-lg border transition-all duration-200 resize-y min-h-[120px]
          focus:ring-2 focus:outline-none 
          ${error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-primary focus:border-primary'}
          ${className}
        `}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? 'error-message' : undefined}
        {...props}
      />
      {error && (
        <p id="error-message" className="mt-1.5 text-base md:text-[17px] text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});

Textarea.displayName = 'Textarea';

export const Select = forwardRef(({ label, error, options = [], className = '', ...props }, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-base md:text-[17px] font-medium text-text mb-2">{label}</label>
      )}
      <select
        ref={ref}
        className={`
          w-full px-4 py-3 text-[17px] md:text-[18px] rounded-lg border transition-all duration-200 appearance-none bg-white
          focus:ring-2 focus:outline-none 
          ${error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-primary focus:border-primary'}
          ${className}
        `}
        aria-invalid={error ? 'true' : 'false'}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="mt-1.5 text-base md:text-[17px] text-red-600" role="alert">{error}</p>
      )}
    </div>
  );
});

Select.displayName = 'Select';