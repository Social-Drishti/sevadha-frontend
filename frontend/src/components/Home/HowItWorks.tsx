import { homeContent } from '../../content/homeContent';
import { HomeSectionHeading } from './HomeSectionHeading';
import { Placeholder } from './Placeholder';

export function HowItWorks() {
  const { howItWorks } = homeContent;

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="border-y border-line bg-white py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <HomeSectionHeading
          id="how-it-works-heading"
          eyebrow={howItWorks.eyebrow}
          heading={howItWorks.heading}
          description={howItWorks.description}
        />

        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {howItWorks.steps.map((step) => (
            <li
              key={step.number}
              className="rounded-2xl border border-line bg-cream p-6 sm:p-7"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-teal text-lg font-bold text-white"
              >
                {step.number}
              </span>
              <h3 className="mt-5 text-2xl font-bold text-teal">
                <span className="sr-only">Step {step.number}: </span>
                {step.title}
              </h3>
              <p className="mt-3 text-lg leading-relaxed text-muted">{step.description}</p>
              {step.timing && (
                <p className="mt-4 border-t border-line pt-3 text-lg text-muted">
                  <Placeholder>{step.timing}</Placeholder>
                </p>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
