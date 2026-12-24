import {
  CalendarCheck,
  HeartHandshake,
  PersonStanding,
  Stethoscope,
  Sun,
} from 'lucide-react';
import { homeContent } from '../../content/homeContent';
import { HomeSectionHeading } from './HomeSectionHeading';

const ICONS: Record<string, typeof HeartHandshake> = {
  companionship: HeartHandshake,
  'daily-living': Sun,
  'nursing-care': Stethoscope,
  physiotherapy: PersonStanding,
  'medical-visits': CalendarCheck,
};

export function Services() {
  const { services } = homeContent;

  return (
    <section id="services" aria-labelledby="services-heading" className="bg-cream py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <HomeSectionHeading
          id="services-heading"
          eyebrow={services.eyebrow}
          heading={services.heading}
          description={services.description}
        />

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((service) => {
            const Icon = ICONS[service.id] || HeartHandshake;
            return (
              <li
                key={service.id}
                className="flex flex-col rounded-2xl border border-line bg-white p-7 shadow-sm"
              >
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-cream-deep text-teal">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-2xl font-bold text-teal">{service.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-muted">{service.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
