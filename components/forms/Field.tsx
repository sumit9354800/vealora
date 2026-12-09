import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/format';

/** Labelled form controls with error messaging, shared by every form. */

type Base = { label: string; name: string; error?: string; className?: string; hint?: string };

export function TextField({ label, name, error, className, hint, ...rest }: Base & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <label htmlFor={name} className="field-label">
        {label}
        {rest.required && <span className="text-gold-dark"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        className={cn('field', error && 'border-red-800')}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : hint ? `${name}-hint` : undefined}
        {...rest}
      />
      {hint && !error && (
        <p id={`${name}-hint`} className="mt-1.5 text-xs text-charcoal-soft">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-xs text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}

export function SelectField({
  label,
  name,
  error,
  className,
  options,
  ...rest
}: Base & SelectHTMLAttributes<HTMLSelectElement> & { options: string[] }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="field-label">
        {label}
        {rest.required && <span className="text-gold-dark"> *</span>}
      </label>
      <select
        id={name}
        name={name}
        className={cn('field appearance-none bg-[length:12px] bg-[right_1rem_center] bg-no-repeat', error && 'border-red-800')}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8' fill='none' stroke='%238A6B38'%3E%3Cpath d='M1 1l5 5 5-5'/%3E%3C/svg%3E\")",
        }}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        {...rest}
      >
        <option value="">Select</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-xs text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextArea({ label, name, error, className, ...rest }: Base & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div className={className}>
      <label htmlFor={name} className="field-label">
        {label}
        {rest.required && <span className="text-gold-dark"> *</span>}
      </label>
      <textarea
        id={name}
        name={name}
        rows={5}
        className={cn('field resize-y', error && 'border-red-800')}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        {...rest}
      />
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-xs text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}
