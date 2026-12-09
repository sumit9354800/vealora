'use client';

import { useId, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/format';

export type AccordionItem = { title: string; content: ReactNode };

/**
 * Hairline accordion. By default one panel is open at a time;
 * pass `multiple` to let panels open independently (used by filters).
 */
export default function Accordion({
  items,
  defaultOpen = 0,
  multiple = false,
}: {
  items: AccordionItem[];
  defaultOpen?: number | number[] | null;
  multiple?: boolean;
}) {
  const initial = defaultOpen === null ? [] : Array.isArray(defaultOpen) ? defaultOpen : [defaultOpen];
  const [open, setOpen] = useState<number[]>(initial);
  const toggle = (i: number) =>
    setOpen((cur) => (cur.includes(i) ? cur.filter((x) => x !== i) : multiple ? [...cur, i] : [i]));
  const baseId = useId();

  return (
    <div className="border-t border-gold/40">
      {items.map((item, i) => {
        const isOpen = open.includes(i);
        const btnId = `${baseId}-btn-${i}`;
        const panelId = `${baseId}-panel-${i}`;
        return (
          <div key={item.title} className="border-b border-gold/40">
            <h3>
              <button
                id={btnId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                className="flex w-full items-center justify-between py-5 text-left"
              >
                <span className="label text-charcoal">{item.title}</span>
                <Plus
                  size={16}
                  strokeWidth={1.25}
                  className={cn('text-gold-dark transition-transform duration-400', isOpen && 'rotate-45')}
                />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-6 text-sm leading-relaxed text-charcoal-soft">{item.content}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
