import type { AboutData } from '../../data/types';
import { SectionHeading } from '../UI/SectionHeading';

export function AboutSection({ data }: { data: AboutData }) {
  const paragraphs = data.paragraphs || [];
  const items = data.items || [];
  if (!data.heading && !paragraphs.length && !items.length) return null;

  return (
    <section className="bg-white py-10 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <SectionHeading eyebrow={data.eyebrow} heading={data.heading} description={data.description} />

          <div className="space-y-6">
            {paragraphs.length > 0 && (
              <div className="space-y-4 text-base leading-relaxed text-[#4A5870]">
                {paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            )}

            {items.length > 0 && (
              <div className="grid gap-4 sm:grid-cols-2">
                {items.map((item, index) => (
                  <div
                    key={`${item.label}-${index}`}
                    className="rounded-xl border border-[#E3E9F2] bg-[#EEF3FA] p-5"
                  >
                    <div className="font-display text-2xl font-bold text-[#B93A3C]">{item.value}</div>
                    <div className="mt-1 text-sm text-[#4A5870]">{item.label}</div>
                  </div>
                ))}
              </div>
            )}

            <a
              href="/about"
              className="inline-flex items-center font-semibold text-[#B93A3C] hover:underline"
            >
              Read more about us →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
