import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { getPolicy, policies } from '@/data/policies';
import { cn } from '@/lib/format';

export function generateStaticParams() {
  return policies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const policy = getPolicy(slug);
  return policy ? { title: policy.title, alternates: { canonical: `/policies/${slug}` } } : {};
}

const fmt = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const policy = getPolicy(slug);
  if (!policy) notFound();

  return (
    <div className="container pb-24 pt-8 md:pt-12">
      <Breadcrumbs items={[{ label: 'Policies' }, { label: policy.title }]} />
      <div className="mt-12 grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-20">
        <nav aria-label="Policies" className="lg:sticky lg:top-28 lg:self-start">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 border-b border-gold/40 pb-4 lg:flex-col lg:border-b-0 lg:border-r lg:pb-0">
            {policies.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/policies/${p.slug}`}
                  aria-current={p.slug === slug ? 'page' : undefined}
                  className={cn('label', p.slug === slug ? 'text-gold-dark' : 'text-charcoal-soft hover:text-charcoal')}
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <article className="max-w-2xl">
          <h1 className="font-serif text-5xl font-light">{policy.title}</h1>
          <p className="mt-3 text-xs text-charcoal-soft">Last updated {fmt.format(new Date(policy.updated))}</p>
          <div className="mt-4 h-px w-12 bg-gold" />
          <div className="prose-lux mt-10">
            {policy.body.map((b, i) =>
              b.type === 'h2' ? (
                <h2 key={i}>{b.text}</h2>
              ) : b.type === 'ul' ? (
                <ul key={i}>
                  {b.items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              ) : b.type === 'p' ? (
                <p key={i}>{b.text}</p>
              ) : null,
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
