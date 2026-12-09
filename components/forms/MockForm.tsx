'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Upload } from 'lucide-react';
import { TextField, SelectField, TextArea } from './Field';
import { cn } from '@/lib/format';

export type FieldConfig =
  | { kind: 'text' | 'email' | 'tel' | 'date' | 'time'; name: string; label: string; required?: boolean; placeholder?: string; full?: boolean; min?: string }
  | { kind: 'select'; name: string; label: string; options: string[]; required?: boolean; full?: boolean }
  | { kind: 'textarea'; name: string; label: string; required?: boolean; placeholder?: string }
  | { kind: 'file'; name: string; label: string; accept?: string; multiple?: boolean };

/**
 * Config-driven form with client validation and a mock submit.
 * Replace `onSubmit`'s body with a POST to your API route, Formspree,
 * a CRM, or a WhatsApp Business webhook.
 */
export default function MockForm({
  fields,
  submitLabel,
  successTitle,
  successText,
}: {
  fields: FieldConfig[];
  submitLabel: string;
  successTitle: string;
  successText: string;
}) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [files, setFiles] = useState<Record<string, string[]>>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const errs: Record<string, string> = {};
    for (const f of fields) {
      if (f.kind === 'file') continue;
      const v = String(data.get(f.name) ?? '').trim();
      if (f.required && !v) errs[f.name] = 'This field is required.';
      else if (v && f.kind === 'email' && !/^\S+@\S+\.\S+$/.test(v)) errs[f.name] = 'Enter a valid email address.';
      else if (v && f.kind === 'tel' && !/^[6-9]\d{9}$/.test(v.replace(/\D/g, '').slice(-10)))
        errs[f.name] = 'Enter a valid 10-digit mobile number.';
    }
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(Object.keys(errs)[0])?.focus();
      return;
    }
    setSending(true);
    await new Promise((r) => setTimeout(r, 900)); // mock network call
    setSending(false);
    setDone(true);
  };

  if (done) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="border border-gold/50 p-8 text-center md:p-12"
        role="status"
      >
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold">
          <Check size={22} strokeWidth={1} className="text-gold-dark" />
        </span>
        <h2 className="mt-6 font-serif text-3xl">{successTitle}</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-charcoal-soft">{successText}</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      {fields.map((f) => {
        if (f.kind === 'textarea')
          return (
            <TextArea
              key={f.name}
              name={f.name}
              label={f.label}
              required={f.required}
              placeholder={f.placeholder}
              error={errors[f.name]}
              className="sm:col-span-2"
            />
          );
        if (f.kind === 'select')
          return (
            <SelectField
              key={f.name}
              name={f.name}
              label={f.label}
              options={f.options}
              required={f.required}
              error={errors[f.name]}
              className={cn(f.full && 'sm:col-span-2')}
            />
          );
        if (f.kind === 'file')
          return (
            <div key={f.name} className="sm:col-span-2">
              <span className="field-label">{f.label}</span>
              <label
                htmlFor={f.name}
                className="flex cursor-pointer flex-col items-center justify-center gap-2 border border-dashed border-gold/70 px-4 py-8 text-center text-sm text-charcoal-soft transition-colors duration-400 hover:bg-gold/10 focus-within:ring-1 focus-within:ring-gold-dark"
              >
                <Upload size={20} strokeWidth={1.25} className="text-gold-dark" />
                <span>{files[f.name]?.length ? files[f.name].join(', ') : 'Upload reference images (JPG, PNG, up to 10 MB)'}</span>
                <input
                  id={f.name}
                  name={f.name}
                  type="file"
                  accept={f.accept}
                  multiple={f.multiple}
                  className="sr-only"
                  onChange={(e) =>
                    setFiles((s) => ({ ...s, [f.name]: Array.from(e.target.files ?? []).map((file) => file.name) }))
                  }
                />
              </label>
            </div>
          );
        return (
          <TextField
            key={f.name}
            name={f.name}
            label={f.label}
            type={f.kind}
            required={f.required}
            placeholder={f.placeholder}
            min={f.min}
            inputMode={f.kind === 'tel' ? 'numeric' : undefined}
            autoComplete={f.kind === 'email' ? 'email' : f.kind === 'tel' ? 'tel' : f.name === 'name' ? 'name' : undefined}
            error={errors[f.name]}
            className={cn(f.full && 'sm:col-span-2')}
          />
        );
      })}
      <div className="sm:col-span-2">
        <button type="submit" disabled={sending} className="btn btn-primary w-full sm:w-auto">
          {sending ? 'Sending…' : submitLabel}
        </button>
        <p className="mt-4 text-xs text-charcoal-soft">
          We respond within one working day. Your details are never shared.
        </p>
      </div>
    </form>
  );
}
