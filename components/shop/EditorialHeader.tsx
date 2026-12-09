import SafeImage from '@/components/ui/SafeImage';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import type { ImageAsset } from '@/data/images';

/** Image-led page header for edits such as Bridal and Gifting. */
export default function EditorialHeader({
  image,
  eyebrow,
  title,
  description,
  crumb,
}: {
  image: ImageAsset;
  eyebrow: string;
  title: string;
  description: string;
  crumb: string;
}) {
  return (
    <section className="relative">
      <div className="relative h-[56svh] min-h-[420px] md:h-[64vh]">
        <SafeImage src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover object-top" />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald/85 via-emerald/30 to-transparent" />
        <div className="container relative flex h-full flex-col justify-end pb-12 text-ivory md:pb-16">
          <div className="[&_*]:!text-ivory/80 [&_a:hover]:!text-ivory">
            <Breadcrumbs items={[{ label: crumb }]} />
          </div>
          <p className="label mt-8 text-gold">{eyebrow}</p>
          <h1 className="mt-4 max-w-2xl font-serif text-5xl font-light leading-none md:text-7xl">{title}</h1>
          <p className="mt-5 max-w-lg text-ivory/85">{description}</p>
        </div>
      </div>
    </section>
  );
}
