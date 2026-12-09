import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import SafeImage from '@/components/ui/SafeImage';
import { getPost, posts, type Block } from '@/data/journal';
import { images } from '@/data/images';
import { site } from '@/data/site';

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/journal/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      images: [{ url: images.journal[post.slug].src }],
    },
  };
}

function renderBlock(b: Block, i: number) {
  switch (b.type) {
    case 'h2':
      return <h2 key={i}>{b.text}</h2>;
    case 'ul':
      return (
        <ul key={i}>
          {b.items.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      );
    case 'table':
      return (
        <div key={i} className="my-8 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gold/60">
                {b.head.map((h) => (
                  <th key={h} scope="col" className="label py-3 font-normal">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r) => (
                <tr key={r.join()} className="border-b border-gold/20">
                  {r.map((c, j) => (
                    <td key={j} className="py-2.5 text-charcoal-soft">
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return <p key={i}>{b.text}</p>;
  }
}

const fmt = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const cover = images.journal[post.slug];
  const others = posts.filter((p) => p.slug !== post.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    image: cover.src,
    author: { '@type': 'Organization', name: site.name },
    publisher: { '@type': 'Organization', name: site.name },
  };

  return (
    <article className="pb-24">
      <div className="container pt-8 md:pt-12">
        <Breadcrumbs items={[{ label: 'Journal', href: '/journal' }, { label: post.title }]} />
        <header className="mx-auto mt-12 max-w-3xl text-center md:mt-16">
          <p className="eyebrow">
            {post.category} · {post.readTime}
          </p>
          <h1 className="mt-4 font-serif text-4xl font-light leading-tight md:text-6xl">{post.title}</h1>
          <p className="mt-6 text-xs text-charcoal-soft">
            <time dateTime={post.date}>{fmt.format(new Date(post.date))}</time>
          </p>
        </header>
      </div>
      <div className="container mt-12">
        <div className="relative mx-auto aspect-[16/9] max-w-5xl overflow-hidden bg-ivory-dark">
          <SafeImage src={cover.src} alt={cover.alt} fill priority sizes="(max-width:1024px) 100vw, 1024px" className="object-cover" />
        </div>
      </div>
      <div className="container">
        <div className="prose-lux mx-auto mt-14 max-w-2xl text-[17px]">{post.body.map(renderBlock)}</div>

        <div className="mx-auto mt-16 max-w-2xl border-t border-gold/40 pt-10">
          <p className="eyebrow mb-6">Continue reading</p>
          <ul className="grid gap-6 sm:grid-cols-2">
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={`/journal/${p.slug}`} className="group block">
                  <span className="font-serif text-2xl transition-colors duration-400 group-hover:text-gold-dark">{p.title}</span>
                  <span className="mt-1 block text-sm text-charcoal-soft">{p.excerpt}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </article>
  );
}
