import type { BookingFormData } from '../../data/types';
import { BookingForm } from '../Booking/BookingForm';
import { SectionHeading } from '../UI/SectionHeading';

export function BookingFormSection({ data }: { data: BookingFormData }) {
  return (
    <section className="border-t border-line bg-[#EEF3FA] py-10 lg:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={data.eyebrow}
          heading={data.heading}
          description={data.description}
          align="center"
        />

        <div className="mt-8 rounded-xl border border-line bg-white shadow-sm">
          <BookingForm defaultProgram={data.defaultProgram} />
        </div>

        {data.note && (
          <p className="mt-4 text-center text-xs leading-relaxed text-muted">{data.note}</p>
        )}
      </div>
    </section>
  );
}
