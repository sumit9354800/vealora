import Breadcrumbs, { type Crumb } from '@/components/ui/Breadcrumbs';

/** Breadcrumbs + title + short description for listing pages. */
export default function CollectionHeader({
  crumbs,
  eyebrow,
  title,
  description,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  description: string;
}) {
  return (
    <header className="pb-10 pt-8 md:pb-14 md:pt-12">
      <Breadcrumbs items={crumbs} />
      <div className="mt-10 max-w-2xl md:mt-14">
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h1 className="font-serif text-5xl font-light leading-none md:text-7xl">{title}</h1>
        <div className="mt-6 h-px w-12 bg-gold" />
        <p className="mt-6 max-w-xl leading-relaxed text-charcoal-soft">{description}</p>
      </div>
    </header>
  );
}
