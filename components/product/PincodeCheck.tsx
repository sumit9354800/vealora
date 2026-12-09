'use client';

import { useState } from 'react';
import { Truck } from 'lucide-react';
import { estimatedDelivery } from '@/lib/format';

/**
 * Pincode serviceability check (UI only). Replace the mock logic with a
 * call to your logistics partner (Shiprocket, BlueDart, Sequel) later.
 */
export default function PincodeCheck() {
  const [pin, setPin] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState('');

  const check = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[1-9][0-9]{5}$/.test(pin)) {
      setResult(null);
      setError('Please enter a valid 6-digit pincode.');
      return;
    }
    setError('');
    // Metro pincodes (starting 11, 40, 56, 60, 70, 50) get faster delivery in this mock
    const metro = ['11', '40', '56', '60', '70', '50'].includes(pin.slice(0, 2));
    setResult(`Delivers to ${pin} by ${estimatedDelivery(metro ? 2 : 4, metro ? 4 : 7)}. Insured and complimentary.`);
  };

  return (
    <form onSubmit={check} className="border border-gold/40 p-4" noValidate>
      <label htmlFor="pincode" className="flex items-center gap-2 text-[11px] uppercase tracking-label text-charcoal-soft">
        <Truck size={14} strokeWidth={1.25} className="text-gold-dark" /> Check delivery
      </label>
      <div className="mt-3 flex">
        <input
          id="pincode"
          inputMode="numeric"
          maxLength={6}
          value={pin}
          onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
          placeholder="Enter pincode"
          className="field rounded-r-none"
          aria-describedby="pincode-result"
        />
        <button type="submit" className="btn btn-outline rounded-l-none border-l-0 px-5">
          Check
        </button>
      </div>
      <p id="pincode-result" className="mt-2 text-xs" aria-live="polite">
        {error ? <span className="text-red-800">{error}</span> : result && <span className="text-charcoal-soft">{result}</span>}
      </p>
    </form>
  );
}
