import type { RichTextData } from '../../data/types';
import { SectionHeading } from '../UI/SectionHeading';

export function RichTextSection({ data }: { data: RichTextData }) {
  return (
    <section className="py-10 lg:py-16 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={data.eyebrow} heading={data.heading} description={data.description} />

        {data.paragraphs?.map((paragraph, index) => (
          <p key={index} className="text-[#4A5870] text-sm leading-relaxed mb-6">
            {paragraph}
          </p>
        ))}

        {data.highlights?.map((highlight, index) => (
          <div
            key={index}
            className="rounded-lg border border-[#DF5050]/30 bg-[#DF5050]/10 p-4 mb-6"
          >
            <div className="font-mono text-base font-semibold text-[#4A5870]">{highlight.title}</div>
            <div className="mt-1 text-[#4A5870]">{highlight.text}</div>
          </div>
        ))}
      </div>
    </section>
  );
}