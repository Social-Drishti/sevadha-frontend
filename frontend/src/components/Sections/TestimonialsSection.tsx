import { Quote } from 'lucide-react';
import type { TestimonialsData } from '../../data/types';
import { SectionHeading } from '../UI/SectionHeading';

export function TestimonialsSection({ data }: { data: TestimonialsData }) {
  const items = data.items || [];
  if (!items.length) return null;

  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={data.eyebrow} heading={data.heading} description={data.description} />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <figure
              key={`${item.name}-${item.quote.slice(0, 24)}`}
              className="rounded-lg border border-[#E3E9F2] bg-[#EEF3FA] p-6"
            >
              <Quote className="h-6 w-6 text-[#DF5050]" aria-hidden="true" />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-[#4A5870]">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-5 border-t border-[#E3E9F2] pt-4 text-sm">
                <span className="font-semibold text-[#B93A3C]">{item.name}</span>
                {item.location && <span className="text-[#4A5870]"> · {item.location}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}