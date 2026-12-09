import Link from 'next/link';
import SafeImage from '@/components/ui/SafeImage';
import { images } from '@/data/images';

export default function NotFound() {
  return (
    <section className="grid min-h-[75vh] md:grid-cols-2">
      <div className="relative hidden md:block">
        <SafeImage src={images.notFound.src} alt={images.notFound.alt} fill sizes="50vw" className="object-cover" />
      </div>
      <div className="flex items-center justify-center px-6 py-20 text-center md:text-left">
        <div className="max-w-md">
          <p className="font-serif text-[120px] font-light leading-none text-gold md:text-[160px]">404</p>
          <h1 className="mt-2 font-serif text-4xl font-light md:text-5xl">This page has slipped away.</h1>
          <div className="mx-auto mt-6 h-px w-12 bg-gold md:mx-0" />
          <p className="mt-6 leading-relaxed text-charcoal-soft">
            Like a lost earring, it may turn up again. In the meantime, these are a good place to begin.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
            <Link href="/" className="btn btn-primary">
              Return Home
            </Link>
            <Link href="/collections" className="btn btn-outline">
              Shop Collections
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
