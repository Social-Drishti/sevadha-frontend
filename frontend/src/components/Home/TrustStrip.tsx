import { homeContent } from '../../content/homeContent';
import { HomeSectionHeading } from './HomeSectionHeading';
import { Placeholder } from './Placeholder';

export function TrustStrip() {
  const { trustStrip } = homeContent;

  return (
    <section aria-labelledby="trust-heading" className="border-y border-line bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <HomeSectionHeading id="trust-heading" heading={trustStrip.heading} className="text-center" />

        <dl className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trustStrip.items.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-line bg-cream p-6 text-center sm:text-left"
            >
              <dt className="text-lg font-semibold text-muted">{item.label}</dt>
              <dd className="mt-2 text-2xl font-bold text-teal sm:text-3xl">
                <Placeholder>{item.value}</Placeholder>
              </dd>
              {item.detail && (
                <dd className="mt-2 text-lg leading-relaxed text-muted">
                  <Placeholder>{item.detail}</Placeholder>
                </dd>
              )}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
