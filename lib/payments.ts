/**
 * Payment abstraction.
 * ------------------------------------------------------------------
 * Checkout calls `processPayment()` only. Today it runs a mock that
 * resolves after a short delay. To go live with Razorpay:
 *
 *   1. Create an API route (app/api/razorpay/order/route.ts) that calls
 *      Razorpay's Orders API server-side with your key secret and returns
 *      { id, amount, currency }.
 *   2. Load https://checkout.razorpay.com/v1/checkout.js on the checkout page.
 *   3. Replace `mockProvider` below with `razorpayProvider` (sketched below),
 *      and verify the payment signature in a second API route before
 *      marking the order as paid.
 *
 * Keep secrets in environment variables (.env.local), never in client code.
 */

export type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'cod';

export interface OrderPayload {
  orderId: string;
  amount: number; // in rupees
  currency: 'INR';
  method: PaymentMethod;
  customer: { name: string; email: string; phone: string };
}

export interface PaymentResult {
  ok: boolean;
  orderId: string;
  paymentId?: string;
  message?: string;
}

interface PaymentProvider {
  pay(order: OrderPayload): Promise<PaymentResult>;
}

/** Mock provider — always succeeds after a short delay. */
const mockProvider: PaymentProvider = {
  async pay(order) {
    await new Promise((r) => setTimeout(r, 1200));
    return {
      ok: true,
      orderId: order.orderId,
      paymentId: order.method === 'cod' ? undefined : `mock_pay_${Date.now()}`,
    };
  },
};

/*
 * Razorpay provider sketch (uncomment and complete when ready):
 *
 * declare global { interface Window { Razorpay: any } }
 *
 * const razorpayProvider: PaymentProvider = {
 *   async pay(order) {
 *     if (order.method === 'cod') return { ok: true, orderId: order.orderId };
 *     const res = await fetch('/api/razorpay/order', {
 *       method: 'POST',
 *       headers: { 'Content-Type': 'application/json' },
 *       body: JSON.stringify({ amount: order.amount * 100, receipt: order.orderId }),
 *     });
 *     const rzpOrder = await res.json();
 *     return new Promise((resolve) => {
 *       const rzp = new window.Razorpay({
 *         key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
 *         amount: rzpOrder.amount,
 *         currency: 'INR',
 *         name: 'Vaelora',
 *         order_id: rzpOrder.id,
 *         prefill: { name: order.customer.name, email: order.customer.email, contact: order.customer.phone },
 *         theme: { color: '#0F2E2A' },
 *         handler: (resp: any) => resolve({ ok: true, orderId: order.orderId, paymentId: resp.razorpay_payment_id }),
 *         modal: { ondismiss: () => resolve({ ok: false, orderId: order.orderId, message: 'Payment cancelled' }) },
 *       });
 *       rzp.open();
 *     });
 *   },
 * };
 */

const provider: PaymentProvider = mockProvider;

export const processPayment = (order: OrderPayload) => provider.pay(order);

export const generateOrderId = () => `VL${Date.now().toString().slice(-8)}`;
