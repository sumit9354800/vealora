'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Banknote, Building2, Check, CreditCard, Lock, Smartphone } from 'lucide-react';
import { useCart, selectSubtotal } from '@/store/cart';
import { useHydrated } from '@/lib/hooks';
import { cn, estimatedDelivery, formatPrice, metalLabels } from '@/lib/format';
import { generateOrderId, processPayment, type PaymentMethod } from '@/lib/payments';
import { TextField, SelectField } from '@/components/forms/Field';
import SafeImage from '@/components/ui/SafeImage';

const states = [
  'Andhra Pradesh', 'Assam', 'Bihar', 'Chandigarh', 'Chhattisgarh', 'Delhi', 'Goa', 'Gujarat', 'Haryana',
  'Himachal Pradesh', 'Jammu and Kashmir', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra',
  'Odisha', 'Puducherry', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
];

const paymentOptions: { id: PaymentMethod; label: string; note: string; Icon: typeof CreditCard }[] = [
  { id: 'upi', label: 'UPI', note: 'Google Pay, PhonePe, Paytm or any UPI app', Icon: Smartphone },
  { id: 'card', label: 'Credit / Debit Card', note: 'Visa, Mastercard, RuPay, Amex. EMI available.', Icon: CreditCard },
  { id: 'netbanking', label: 'Net Banking', note: 'All major Indian banks', Icon: Building2 },
  { id: 'cod', label: 'Cash on Delivery', note: 'Available on orders up to ₹50,000', Icon: Banknote },
];

const shippingOptions = [
  { id: 'standard', label: 'Insured Standard', note: '4 to 7 working days', price: 0 },
  { id: 'express', label: 'Insured Express', note: '1 to 3 working days, metro cities', price: 750 },
];

type Errors = Partial<Record<string, string>>;

/**
 * Checkout UI with client validation and a mock payment submit.
 * Payment goes through lib/payments.ts → swap in Razorpay there.
 */
export default function CheckoutView() {
  const hydrated = useHydrated();
  const items = useCart((s) => s.items);
  const subtotal = useCart(selectSubtotal);
  const clear = useCart((s) => s.clear);

  const [method, setMethod] = useState<PaymentMethod>('upi');
  const [shipping, setShipping] = useState('standard');
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<{ orderId: string; total: number; email: string } | null>(null);

  const shipCost = shippingOptions.find((s) => s.id === shipping)?.price ?? 0;
  const total = subtotal + shipCost;
  const codAllowed = total <= 50000;

  const validate = (data: FormData) => {
    const e: Errors = {};
    const get = (k: string) => String(data.get(k) ?? '').trim();
    if (!/^\S+@\S+\.\S+$/.test(get('email'))) e.email = 'Enter a valid email address.';
    if (!/^[6-9]\d{9}$/.test(get('phone').replace(/\D/g, '').slice(-10))) e.phone = 'Enter a valid 10-digit mobile number.';
    if (!get('firstName')) e.firstName = 'Required.';
    if (!get('lastName')) e.lastName = 'Required.';
    if (!get('address1')) e.address1 = 'Required.';
    if (!get('city')) e.city = 'Required.';
    if (!get('state')) e.state = 'Select a state.';
    if (!/^[1-9]\d{5}$/.test(get('pincode'))) e.pincode = 'Enter a valid 6-digit pincode.';
    if (method === 'cod' && !codAllowed) e.payment = 'Cash on Delivery is available for orders up to ₹50,000.';
    return e;
  };

  const onSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const data = new FormData(ev.currentTarget);
    const e = validate(data);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(first === 'payment' ? 'payment-heading' : first)?.focus();
      return;
    }
    setSubmitting(true);
    const orderId = generateOrderId();
    const res = await processPayment({
      orderId,
      amount: total,
      currency: 'INR',
      method,
      customer: {
        name: `${data.get('firstName')} ${data.get('lastName')}`,
        email: String(data.get('email')),
        phone: String(data.get('phone')),
      },
    });
    setSubmitting(false);
    if (res.ok) {
      setConfirmed({ orderId, total, email: String(data.get('email')) });
      clear();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setErrors({ payment: res.message ?? 'Payment could not be completed. Please try again.' });
    }
  };

  if (!hydrated) return <div className="min-h-[60vh]" aria-busy="true" />;

  /* ---------- Order confirmation ---------- */
  if (confirmed) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-xl py-16 text-center"
        role="status"
      >
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold">
          <Check size={26} strokeWidth={1} className="text-gold-dark" />
        </span>
        <p className="eyebrow mt-8">Order Confirmed</p>
        <h2 className="mt-4 font-serif text-5xl font-light">Thank you.</h2>
        <p className="mt-6 leading-relaxed text-charcoal-soft">
          Your order <strong className="font-normal text-charcoal">{confirmed.orderId}</strong> of{' '}
          {formatPrice(confirmed.total)} has been received. A confirmation has been sent to {confirmed.email}. Your piece
          will be inspected, certified and dispatched in insured packaging, arriving around {estimatedDelivery()}.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/collections" className="btn btn-primary">
            Continue Shopping
          </Link>
          <Link href="/contact" className="btn btn-outline">
            Contact Concierge
          </Link>
        </div>
      </motion.div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="py-24 text-center">
        <p className="font-serif text-4xl font-light">Your bag is empty</p>
        <Link href="/collections" className="btn btn-primary mt-10">
          Explore Collections
        </Link>
      </div>
    );
  }

  /* ---------- Checkout form ---------- */
  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16">
      <div className="space-y-12">
        {/* Contact */}
        <fieldset>
          <legend className="font-serif text-2xl">1. Contact</legend>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <TextField label="Email" name="email" type="email" autoComplete="email" required error={errors.email} />
            <TextField
              label="Mobile number"
              name="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="+91"
              required
              error={errors.phone}
              hint="For delivery updates on WhatsApp and SMS"
            />
          </div>
        </fieldset>

        {/* Address */}
        <fieldset>
          <legend className="font-serif text-2xl">2. Delivery address</legend>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <TextField label="First name" name="firstName" autoComplete="given-name" required error={errors.firstName} />
            <TextField label="Last name" name="lastName" autoComplete="family-name" required error={errors.lastName} />
            <TextField
              label="Flat, house no., building"
              name="address1"
              autoComplete="address-line1"
              required
              error={errors.address1}
              className="sm:col-span-2"
            />
            <TextField label="Area, street, landmark" name="address2" autoComplete="address-line2" className="sm:col-span-2" />
            <TextField label="City" name="city" autoComplete="address-level2" required error={errors.city} />
            <SelectField label="State" name="state" options={states} required error={errors.state} />
            <TextField
              label="Pincode"
              name="pincode"
              inputMode="numeric"
              maxLength={6}
              autoComplete="postal-code"
              required
              error={errors.pincode}
            />
            <TextField label="GSTIN (optional)" name="gstin" />
          </div>
          <label className="mt-5 flex items-center gap-3 text-sm text-charcoal-soft">
            <input type="checkbox" name="gift" className="h-4 w-4 accent-emerald" /> This is a gift — include a
            handwritten note and hide prices
          </label>
        </fieldset>

        {/* Shipping */}
        <fieldset>
          <legend className="font-serif text-2xl">3. Shipping</legend>
          <div className="mt-6 grid gap-3">
            {shippingOptions.map((s) => (
              <label
                key={s.id}
                className={cn(
                  'flex cursor-pointer items-center justify-between border p-4 transition-colors duration-400',
                  shipping === s.id ? 'border-emerald' : 'border-charcoal/20 hover:border-gold',
                )}
              >
                <span className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="shipping"
                    value={s.id}
                    checked={shipping === s.id}
                    onChange={() => setShipping(s.id)}
                    className="accent-emerald"
                  />
                  <span>
                    <span className="block text-sm">{s.label}</span>
                    <span className="block text-xs text-charcoal-soft">{s.note}</span>
                  </span>
                </span>
                <span className="text-sm">{s.price ? formatPrice(s.price) : 'Complimentary'}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Payment */}
        <fieldset aria-describedby={errors.payment ? 'payment-error' : undefined}>
          <legend id="payment-heading" tabIndex={-1} className="font-serif text-2xl outline-none">
            4. Payment
          </legend>
          <div className="mt-6 grid gap-3">
            {paymentOptions.map(({ id, label, note, Icon }) => {
              const disabled = id === 'cod' && !codAllowed;
              return (
                <div key={id}>
                  <label
                    className={cn(
                      'flex items-center gap-4 border p-4 transition-colors duration-400',
                      method === id ? 'border-emerald' : 'border-charcoal/20 hover:border-gold',
                      disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
                    )}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={id}
                      checked={method === id}
                      disabled={disabled}
                      onChange={() => setMethod(id)}
                      className="accent-emerald"
                    />
                    <Icon size={20} strokeWidth={1.25} className="text-gold-dark" aria-hidden />
                    <span>
                      <span className="block text-sm">{label}</span>
                      <span className="block text-xs text-charcoal-soft">{note}</span>
                    </span>
                  </label>
                  <AnimatePresence initial={false}>
                    {method === id && id === 'upi' && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="border border-t-0 border-emerald p-4">
                          <TextField label="UPI ID (optional)" name="upiId" placeholder="name@bank" hint="Or pay by scanning a QR on the next step" />
                        </div>
                      </motion.div>
                    )}
                    {method === id && id === 'card' && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="border border-t-0 border-emerald p-4 text-xs text-charcoal-soft">
                          You will enter card details securely in the payment window. Vaelora never stores card numbers.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
          {errors.payment && (
            <p id="payment-error" className="mt-3 text-sm text-red-800" role="alert">
              {errors.payment}
            </p>
          )}
        </fieldset>
      </div>

      {/* Summary */}
      <aside className="h-fit bg-ivory-dark/60 p-6 md:p-8 lg:sticky lg:top-28" aria-label="Order summary">
        <h2 className="font-serif text-2xl">Your Order</h2>
        <ul className="mt-6 divide-y divide-gold/30">
          {items.map((i) => (
            <li key={i.key} className="flex gap-4 py-4">
              <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-ivory">
                <SafeImage src={i.image.src} alt={i.image.alt} fill sizes="64px" className="object-cover" />
                <span className="absolute right-0 top-0 bg-emerald px-1.5 text-[10px] text-ivory">{i.quantity}</span>
              </div>
              <div className="flex-1 text-sm">
                <p className="font-serif text-lg leading-tight">{i.name}</p>
                <p className="text-xs text-charcoal-soft">
                  {metalLabels[i.metal]}
                  {i.size ? ` · Size ${i.size}` : ''}
                </p>
              </div>
              <p className="text-sm">{formatPrice(i.unitPrice * i.quantity)}</p>
            </li>
          ))}
        </ul>
        <dl className="mt-4 space-y-3 border-t border-gold/50 pt-5 text-sm">
          <div className="flex justify-between">
            <dt className="text-charcoal-soft">Subtotal</dt>
            <dd>{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-charcoal-soft">Shipping</dt>
            <dd>{shipCost ? formatPrice(shipCost) : 'Complimentary'}</dd>
          </div>
        </dl>
        <div className="mt-5 flex items-baseline justify-between border-t border-gold/50 pt-5">
          <span className="label">Total</span>
          <span className="font-serif text-3xl">{formatPrice(total)}</span>
        </div>
        <p className="mt-1 text-right text-xs text-charcoal-soft">Inclusive of GST</p>
        <button type="submit" disabled={submitting} className="btn btn-primary mt-8 w-full">
          <Lock size={13} strokeWidth={1.5} />
          {submitting ? 'Processing…' : method === 'cod' ? 'Place Order' : `Pay ${formatPrice(total)}`}
        </button>
        <p className="mt-4 text-center text-[11px] leading-relaxed text-charcoal-soft">
          By placing this order you agree to our{' '}
          <Link href="/policies/terms" className="underline">
            Terms
          </Link>{' '}
          and{' '}
          <Link href="/policies/privacy" className="underline">
            Privacy Policy
          </Link>
          .
        </p>
      </aside>
    </form>
  );
}
