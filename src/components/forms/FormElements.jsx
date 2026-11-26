import React from 'react';

export const FormInput = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = 'text',
  required = false,
  error,
  helpText,
  className = '',
  disabled = false,
  rightIcon: RightIcon,
  ...props
}) => {
  return (
    <div className={`flex flex-col space-y-1.5 ${className}`}>
      {label && (
        <label htmlFor={name} className="block text-xs font-semibold text-slate-700">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="relative rounded-md shadow-sm">
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          className={`block w-full rounded-md border text-sm transition-colors px-3 py-2
            ${error ? 'border-red-400 text-red-900 placeholder-red-300 focus:border-red-500 focus:ring-red-500' : 'border-slate-300 text-slate-800 placeholder-slate-400 focus:border-forest focus:ring-1 focus:ring-forest'}
            ${disabled ? 'bg-slate-100 cursor-not-allowed' : 'bg-white'}
            ${RightIcon ? 'pr-9' : ''}
          `}
          {...props}
        />
        {RightIcon && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
            <RightIcon className="w-4 h-4" />
          </div>
        )}
      </div>
      {error && <p className="text-xs text-red-600">{error}</p>}
      {helpText && !error && <p className="text-xs text-slate-500">{helpText}</p>}
    </div>
  );
};

export const FormSelect = ({
  label,
  name,
  value,
  onChange,
  options = [],
  placeholder = "Select an option",
  required = false,
  error,
  className = '',
  disabled = false,
  ...props
}) => {
  return (
    <div className={`flex flex-col space-y-1.5 ${className}`}>
      {label && (
        <label htmlFor={name} className="block text-xs font-semibold text-slate-700">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
        className={`block w-full rounded-md border text-sm transition-colors px-3 py-2 bg-white
          ${error ? 'border-red-400 text-red-900 focus:border-red-500 focus:ring-red-500' : 'border-slate-300 text-slate-800 focus:border-forest focus:ring-1 focus:ring-forest'}
          ${disabled ? 'bg-slate-100 cursor-not-allowed' : ''}
        `}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value ?? opt} value={opt.value ?? opt}>
            {opt.label ?? opt}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
};

export const FormTextarea = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  rows = 3,
  required = false,
  error,
  className = '',
  disabled = false,
  ...props
}) => {
  return (
    <div className={`flex flex-col space-y-1.5 ${className}`}>
      {label && (
        <label htmlFor={name} className="block text-xs font-semibold text-slate-700">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <textarea
        id={name}
        name={name}
        rows={rows}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        className={`block w-full rounded-md border text-sm transition-colors px-3 py-2
          ${error ? 'border-red-400 text-red-900 focus:border-red-500 focus:ring-red-500' : 'border-slate-300 text-slate-800 placeholder-slate-400 focus:border-forest focus:ring-1 focus:ring-forest'}
          ${disabled ? 'bg-slate-100 cursor-not-allowed' : 'bg-white'}
        `}
        {...props}
      />
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
};
