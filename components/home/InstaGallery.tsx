import SafeImage from '@/components/ui/SafeImage';
import Reveal from '@/components/ui/Reveal';
import { images } from '@/data/images';
import { site } from '@/data/site';
import { InstagramIcon } from '@/components/ui/Icons';

/** Instagram-style 6-image gallery. */
export default function InstaGallery() {
  return (
    <section className="pb-16 md:pb-24" aria-labelledby="insta-heading">
      <div className="container mb-10 flex flex-col items-center text-center">
        <p className="eyebrow">@vaelora</p>
        <h2 id="insta-heading" className="mt-3 font-serif text-4xl font-light md:text-5xl">
          As worn by you
        </h2>
      </div>
      <ul className="grid grid-cols-3 gap-1 md:grid-cols-6">
        {images.gallery.map((img, i) => (
          <Reveal as="li" key={img.src + i} delay={i * 0.06}>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-square overflow-hidden bg-ivory-dark"
              aria-label={`View on Instagram: ${img.alt}`}
            >
              <SafeImage
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 33vw, 17vw"
                className="object-cover transition-transform duration-900 ease-lux group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-emerald/0 text-ivory opacity-0 transition-all duration-600 group-hover:bg-emerald/40 group-hover:opacity-100">
                <InstagramIcon className="h-6 w-6" />
              </span>
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
