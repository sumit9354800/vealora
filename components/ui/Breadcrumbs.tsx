import Link from 'next/link';

export type Crumb = { label: string; href?: string };

/** Breadcrumb trail with JSON-LD BreadcrumbList for search engines. */
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ label: 'Home', href: '/' }, ...items];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: c.href } : {}),
    })),
  };
  return (
    <nav aria-label="Breadcrumb" className="label text-charcoal-soft">
      <ol className="flex flex-wrap items-center gap-2">
        {all.map((c, i) => (
          <li key={c.label} className="flex items-center gap-2">
            {c.href && i < all.length - 1 ? (
              <Link href={c.href} className="link-underline hover:text-charcoal">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-charcoal">
                {c.label}
              </span>
            )}
            {i < all.length - 1 && <span className="text-gold">/</span>}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </nav>
  );
}
