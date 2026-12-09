import Breadcrumbs from './Breadcrumbs';

/** Simple text page header used by content pages. */
export default function PageHeader({
  crumb,
  eyebrow,
  title,
  intro,
}: {
  crumb: string;
  eyebrow?: string;
  title: string;
  intro?: string;
}) {
  return (
    <header className="container pb-12 pt-8 md:pb-16 md:pt-12">
      <Breadcrumbs items={[{ label: crumb }]} />
      <div className="mx-auto mt-12 max-w-3xl text-center md:mt-16">
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h1 className="font-serif text-5xl font-light leading-[1.05] md:text-7xl">{title}</h1>
        <div className="mx-auto mt-6 h-px w-12 bg-gold" />
        {intro && <p className="mx-auto mt-6 max-w-xl leading-relaxed text-charcoal-soft">{intro}</p>}
      </div>
    </header>
  );
}
