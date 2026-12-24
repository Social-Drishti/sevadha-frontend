import type { StatsData } from '../../data/types';
import { SectionHeading } from '../UI/SectionHeading';

export function StatsSection({ data }: { data: StatsData }) {
  const items = data.items || [];
  if (!items.length) return null;

  return (
    <section className="py-10 lg:py-14 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={data.eyebrow} heading={data.heading} description={data.description} />
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {items.map((item) => (
            <div
              key={`${item.value}-${item.label}`}
              className="rounded-lg border border-[#E3E9F2] bg-[#EEF3FA] p-5 text-center"
            >
              <div className="font-display text-3xl sm:text-4xl font-bold text-[#B93A3C]">{item.value}</div>
              <div className="mt-1 text-xs text-[#4A5870]">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}