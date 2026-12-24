import { useBooking } from '../../context/BookingContext';
import type { CtaData } from '../../data/types';
import { SectionHeading } from '../UI/SectionHeading';

export function CtaSection({ data }: { data: CtaData }) {
  const { openBooking } = useBooking();

  return (
    <section className="bg-[#EEF3FA] py-10 lg:py-16">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <SectionHeading heading={data.heading} description={data.description} align="center" />

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          {data.primaryCta?.label && (
            <a
              href={data.primaryCta.href || '#'}
              className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#B93A3C] px-7 py-3 text-lg font-semibold text-white transition-colors hover:bg-[#0F2C52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B93A3C]"
            >
              {data.primaryCta.label}
            </a>
          )}

          {data.secondaryCta?.label && (
            <button
              type="button"
              onClick={() => openBooking()}
              className="inline-flex min-h-[52px] cursor-pointer items-center gap-2 rounded-full border-2 border-[#B93A3C] px-7 py-3 text-lg font-semibold text-[#B93A3C] transition-colors hover:bg-[#B93A3C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B93A3C]"
            >
              {data.secondaryCta.label}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
