import type { CustomData } from '../../data/types';
import { SectionHeading } from '../UI/SectionHeading';

export function CustomSection({ data }: { data: CustomData }) {
  const body = typeof data.body === 'string' ? data.body : '';
  const heading = typeof data.heading === 'string' ? data.heading : '';

  if (!heading && !body) return null;

  return (
    <section className="bg-white py-10 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {heading && <SectionHeading heading={heading} />}

        {body && (
          <div
            dangerouslySetInnerHTML={{ __html: body }}
            className="mt-4 text-base leading-relaxed text-[#4A5870]"
          />
        )}
      </div>
    </section>
  );
}
