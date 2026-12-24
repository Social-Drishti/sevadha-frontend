import type { FaqData, FaqItem } from '../../data/types';
import { SectionHeading } from '../UI/SectionHeading';

export function FaqSection({ data }: { data: FaqData }) {
  return (
    <section id="faqs" className="bg-white py-10 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={data.eyebrow} heading={data.heading} description={data.description} />

        <div className="mt-8 space-y-4">
          {data.items?.map((item) => (
            <div key={item.id} className="rounded-lg border border-[#E3E9F2] bg-[#EEF3FA] p-6">
              <details>
                <summary
                  className="font-display text-base font-medium text-[#B93A3C] cursor-pointer flex items-center gap-2"
                >
                  {item.question}
                </summary>
                <p className="mt-3 text-[#4A5870] leading-relaxed">
                  {item.answer}
                </p>
              </details>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}