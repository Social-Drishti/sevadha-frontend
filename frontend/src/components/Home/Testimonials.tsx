import { Quote } from 'lucide-react';
import { homeContent } from '../../content/homeContent';
import { HomeSectionHeading } from './HomeSectionHeading';
import { Placeholder } from './Placeholder';

export function Testimonials() {
  const { testimonials } = homeContent;

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-y border-line bg-white py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <HomeSectionHeading
          id="testimonials-heading"
          eyebrow={testimonials.eyebrow}
          heading={testimonials.heading}
          description={testimonials.description}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.items.map((item, index) => (
            <figure
              key={index}
              className="flex flex-col rounded-2xl border border-dashed border-coral-ink/50 bg-cream p-7"
            >
              <Quote className="h-8 w-8 text-coral-ink/70" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-muted">
                <Placeholder>{item.quote}</Placeholder>
              </blockquote>
              <figcaption className="mt-6 border-t border-line pt-4 text-lg font-semibold text-teal">
                <Placeholder>{item.author}</Placeholder>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
