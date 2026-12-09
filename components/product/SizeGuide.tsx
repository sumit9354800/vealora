'use client';

import Modal from '@/components/ui/Modal';

/** Indian ring sizes with inner diameter and circumference. */
export const ringSizes = [
  { in: '6', dia: 14.6, circ: 45.9 },
  { in: '8', dia: 15.3, circ: 48.0 },
  { in: '10', dia: 15.9, circ: 50.0 },
  { in: '12', dia: 16.5, circ: 51.9 },
  { in: '14', dia: 17.2, circ: 54.0 },
  { in: '16', dia: 17.8, circ: 55.9 },
  { in: '18', dia: 18.5, circ: 58.1 },
  { in: '20', dia: 19.1, circ: 60.0 },
  { in: '22', dia: 19.8, circ: 62.2 },
];

export default function SizeGuide({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} title="Ring size guide" className="sm:max-w-xl">
      <div className="p-6 md:p-10">
        <p className="eyebrow">Size Guide</p>
        <h2 className="mt-3 font-serif text-3xl">Finding your ring size</h2>
        <p className="mt-4 text-sm leading-relaxed text-charcoal-soft">
          Measure the inner diameter of a ring that fits you well, or wrap a strip of paper around the base of your
          finger and measure its length for circumference. Fingers are slightly larger in the evening and in warm
          weather.
        </p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Indian ring sizes with diameter and circumference in millimetres</caption>
            <thead>
              <tr className="border-b border-gold/60">
                <th scope="col" className="label py-3 font-normal">Indian size</th>
                <th scope="col" className="label py-3 font-normal">Diameter (mm)</th>
                <th scope="col" className="label py-3 font-normal">Circumference (mm)</th>
              </tr>
            </thead>
            <tbody>
              {ringSizes.map((s) => (
                <tr key={s.in} className="border-b border-gold/20">
                  <td className="py-2.5">{s.in}</td>
                  <td className="py-2.5 text-charcoal-soft">{s.dia.toFixed(1)}</td>
                  <td className="py-2.5 text-charcoal-soft">{s.circ.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-xs text-charcoal-soft">
          Unsure? Request a complimentary ring sizer with your order, or book a video consultation and we will guide you.
          First resizing is complimentary.
        </p>
      </div>
    </Modal>
  );
}
