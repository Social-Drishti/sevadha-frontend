import { ShieldCheck } from 'lucide-react';
import { homeContent } from '../../content/homeContent';
import { HomeSectionHeading } from './HomeSectionHeading';
import { Placeholder } from './Placeholder';

export function CaregiversAndSafety() {
  const { caregiversAndSafety } = homeContent;

  return (
    <section
      id="safety"
      aria-labelledby="safety-heading"
      className="bg-cream py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <HomeSectionHeading
              id="safety-heading"
              eyebrow={caregiversAndSafety.eyebrow}
              heading={caregiversAndSafety.heading}
              description={caregiversAndSafety.description}
            />
          </div>

          <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {caregiversAndSafety.items.map((item) => (
              <li
                key={item.title}
                className="rounded-2xl border border-line bg-white p-6 shadow-sm"
              >
                <ShieldCheck className="h-8 w-8 text-teal" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-bold text-teal">{item.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-muted">
                  <Placeholder>{item.description}</Placeholder>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
