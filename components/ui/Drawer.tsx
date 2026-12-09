'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect, useRef, type ReactNode } from 'react';
import { useEscape, useLockBody } from '@/lib/hooks';
import { cn } from '@/lib/format';

/**
 * Accessible slide-in panel used for the cart, mobile menu and filters.
 * Traps nothing heavy-handed, but moves focus in on open and closes on Esc.
 */
export default function Drawer({
  open,
  onClose,
  side = 'right',
  title,
  children,
  footer,
  className,
}: {
  open: boolean;
  onClose: () => void;
  side?: 'left' | 'right';
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}) {
  useLockBody(open);
  useEscape(open, onClose);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) panelRef.current?.focus();
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70]">
          <motion.div
            className="absolute inset-0 bg-charcoal/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className={cn(
              'absolute top-0 flex h-full w-full max-w-[420px] flex-col bg-ivory outline-none',
              side === 'right' ? 'right-0' : 'left-0',
              className,
            )}
            initial={{ x: side === 'right' ? '100%' : '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: side === 'right' ? '100%' : '-100%' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-gold/40 px-6 py-5">
              <h2 className="label text-charcoal">{title}</h2>
              <button onClick={onClose} aria-label={`Close ${title}`} className="p-1 text-charcoal hover:text-gold-dark">
                <X size={20} strokeWidth={1.25} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">{children}</div>
            {footer && <div className="border-t border-gold/40 px-6 py-5">{footer}</div>}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
