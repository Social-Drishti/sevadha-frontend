import type { CareProgramsData } from '../../data/types';
import { SectionHeading } from '../UI/SectionHeading';
import { SmartImage } from '../UI/SmartImage';

export function CareProgramsSection({ data }: { data: CareProgramsData }) {
  const programs = data.programs || [];

  return (
    <section className="py-10 lg:py-16 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={data.eyebrow} heading={data.heading} description={data.description} />

        {programs.length > 0 && (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((program) => (
              <div
                key={program.id}
                className="rounded-lg border border-[#E3E9F2] bg-[#EEF3FA] p-6 hover:border-[#DF5050] transition-colors"
              >
                {program.image && (
                  <SmartImage
                    src={program.image}
                    alt={program.imageAlt || program.title}
                    className="rounded-md h-48 w-full object-cover mb-4"
                  />
                )}
                <h3 className="font-display text-xl font-bold mb-2">{program.title}</h3>
                <p className="text-[#4A5870] text-sm leading-relaxed mb-4">{program.tagline}</p>

                <p className="text-[#4A5870] text-xs mt-3">
                  {program.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {!programs.length && (
          <p className="mt-8 text-[#4A5870]">
            No care programs found. Contact us for more information.
          </p>
        )}
      </div>
    </section>
  );
}