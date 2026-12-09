import { cn } from '@/lib/format';

/** Eyebrow + serif title + optional intro, with a short gold hairline. */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'center',
  light = false,
  as: Tag = 'h2',
  className,
  id,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: 'center' | 'left';
  light?: boolean;
  as?: 'h1' | 'h2';
  className?: string;
  id?: string;
}) {
  return (
    <div className={cn(align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-xl', className)}>
      {eyebrow && <p className={cn('label mb-4', light ? 'text-gold' : 'text-gold-dark')}>{eyebrow}</p>}
      <Tag
        id={id}
        className={cn(
          'font-serif text-[34px] font-light leading-[1.1] md:text-5xl',
          light ? 'text-ivory' : 'text-charcoal',
        )}
      >
        {title}
      </Tag>
      <div className={cn('mt-6 h-px w-12 bg-gold', align === 'center' && 'mx-auto')} />
      {intro && (
        <p className={cn('mt-6 text-[15px] leading-relaxed', light ? 'text-ivory/80' : 'text-charcoal-soft')}>{intro}</p>
      )}
    </div>
  );
}
