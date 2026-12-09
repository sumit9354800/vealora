'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/format';

/**
 * Newsletter sign-up (UI only). Wire `onSubmit` to Klaviyo / Mailchimp /
 * your backend later.
 */
export default function NewsletterForm({ light = false, id = 'newsletter' }: { light?: boolean; id?: string }) {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setDone(true);
  };

  if (done) {
    return (
      <p className={cn('font-serif text-xl', light ? 'text-ivory' : 'text-charcoal')} role="status">
        Thank you. You will hear from us soon.
      </p>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="w-full">
      <label htmlFor={id} className="sr-only">
        Email address
      </label>
      <div className={cn('flex items-center border-b', light ? 'border-gold/70' : 'border-charcoal/30')}>
        <input
          id={id}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          className={cn(
            'w-full bg-transparent py-3 text-sm focus:outline-none',
            light ? 'text-ivory placeholder:text-ivory/60' : 'text-charcoal placeholder:text-charcoal-soft/70',
          )}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        <button
          type="submit"
          aria-label="Subscribe"
          className={cn('p-2 transition-colors duration-400', light ? 'text-gold hover:text-ivory' : 'text-gold-dark hover:text-charcoal')}
        >
          <ArrowRight size={18} strokeWidth={1.25} />
        </button>
      </div>
      {error && (
        <p id={`${id}-error`} className={cn('mt-2 text-xs', light ? 'text-gold' : 'text-red-800')}>
          {error}
        </p>
      )}
    </form>
  );
}
