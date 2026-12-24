import { ChevronDown } from 'lucide-react';
import { homeContent } from '../../content/homeContent';
import { HomeSectionHeading } from './HomeSectionHeading';
import { Placeholder } from './Placeholder';

export function Faqs() {
  const { faqs } = homeContent;

  return (
    <section id="faqs" aria-labelledby="faqs-heading" className="bg-cream py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <HomeSectionHeading
          id="faqs-heading"
          eyebrow={faqs.eyebrow}
          heading={faqs.heading}
          description={faqs.description}
        />

        <div className="mt-10 space-y-4">
          {faqs.items.map((item) => (
            <details
              key={item.id}
              className="group rounded-2xl border border-line bg-white p-5 sm:p-6"
            >
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-teal [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <ChevronDown
                  className="h-6 w-6 shrink-0 text-coral-ink group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="mt-4 border-t border-line pt-4 text-lg leading-relaxed text-muted">
                <Placeholder>{item.answer}</Placeholder>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
