import type { GalleryData } from '../../data/types';
import { GalleryGrid } from '../UI/GalleryGrid';
import { SectionHeading } from '../UI/SectionHeading';

export function GallerySection({ data }: { data: GalleryData }) {
  const images = data.images || [];
  if (!images.length) return null;

  return (
    <section className="bg-white py-10 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={data.eyebrow || 'Gallery'}
          heading={data.heading || 'Moments From Our Care Community'}
          description={data.description}
          align="center"
        />
        <div className="mt-10">
          <GalleryGrid images={images} columns="3" />
        </div>
      </div>
    </section>
  );
}
