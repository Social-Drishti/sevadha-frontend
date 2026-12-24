import type { ServicesData } from '../../data/types';
import { SectionHeading } from '../UI/SectionHeading';
import { ServiceCard } from '../UI/ServiceCard';

export function ServicesSection({ data }: { data: ServicesData }) {
  const programs = data.programs || [];
  if (!programs.length) return null;

  return (
    <section className="bg-white py-10 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={data.eyebrow || 'Our Services'}
          heading={data.heading || 'Compassionate Care, Tailored to Your Family'}
          description={data.description}
          align="center"
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program) => (
            <ServiceCard
              key={program.id || program.code || program.title}
              title={program.title}
              description={program.tagline || program.description}
              image={program.image}
              imageAlt={program.imageAlt || program.title}
              href="/services"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
