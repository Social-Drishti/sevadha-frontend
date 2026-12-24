import { BadgeCheck, HeartHandshake, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { FeatureCard } from '../UI/FeatureCard';
import { SectionHeading } from '../UI/SectionHeading';

const FEATURES = [
  {
    title: 'Compassionate Care',
    description:
      'We treat every senior with genuine compassion, dignity, and respect. Our caregivers are selected not just for their skills, but for their hearts.',
    Icon: HeartHandshake,
  },
  {
    title: 'Experienced Caregivers',
    description:
      'All our caregivers go through background checks, practical training, and ongoing supervision, bringing both experience and commitment to senior care.',
    Icon: BadgeCheck,
  },
  {
    title: 'Safe Environment',
    description:
      'We help set up safe routines at home with clear emergency protocols and regular safety check-ins, so families can have peace of mind.',
    Icon: ShieldCheck,
  },
  {
    title: 'Personalized Support',
    description:
      'Care is shaped around each senior’s needs, preferences, and goals, and adjusted as needs change to keep support relevant at every stage.',
    Icon: Users,
  },
  {
    title: 'Dignity & Independence',
    description:
      'We empower seniors to stay as independent as possible while receiving the help they need, focusing on abilities rather than limitations.',
    Icon: Sparkles,
  },
];

export function WhyChooseUsSection({ data }: { data?: any }) {
  const features = data?.features?.length ? data.features : FEATURES;

  return (
    <section className="bg-white py-10 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          heading="Care That Feels Like Family"
          description="Thoughtful elderly care built around safety, dignity, and genuine human connection."
          align="center"
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature: any, index: number) => {
            const Icon = feature.Icon;
            return (
              <FeatureCard
                key={feature.title ?? index}
                title={feature.title}
                description={feature.description}
                icon={
                  Icon ? (
                    <Icon className="h-6 w-6 text-[#DF5050]" aria-hidden="true" />
                  ) : (
                    feature.icon
                  )
                }
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
