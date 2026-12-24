import type { ComponentType } from 'react';
import type { SectionRecord } from '../../data/types';
import { AboutSection } from './AboutSection';
import { BookingFormSection } from './BookingFormSection';
import { CareProgramsSection } from './CareProgramsSection';
import { ContactSection } from './ContactSection';
import { GallerySection } from './GallerySection';
import { LatestNewsSection } from './LatestNewsSection';
import { ServicesSection } from './ServicesSection';
import { WhyChooseUsSection } from './WhyChooseUsSection';
import { CoverageMapSection } from './CoverageMapSection';
import { CtaSection } from './CtaSection';
import { CustomSection } from './CustomSection';
import { FaqSection } from './FaqSection';
import { HeroSection } from './HeroSection';
import { PageHeaderSection } from './PageHeaderSection';
import { RichTextSection } from './RichTextSection';
import { RoutineScheduleSection } from './RoutineScheduleSection';
import { StatsSection } from './StatsSection';
import { TestimonialsSection } from './TestimonialsSection';

const SECTION_COMPONENTS: Record<string, ComponentType<{ data: any }>> = {
  hero: HeroSection,
  about: AboutSection,
  services: ServicesSection,
  'why-choose-us': WhyChooseUsSection,
  gallery: GallerySection,
  news: LatestNewsSection,
  stories: TestimonialsSection,
  'page-header': PageHeaderSection,
  'care-programs': CareProgramsSection,
  'coverage-map': CoverageMapSection,
  'routine-schedule': RoutineScheduleSection,
  faq: FaqSection,
  'rich-text': RichTextSection,
  stats: StatsSection,
  testimonials: TestimonialsSection,
  cta: CtaSection,
  contact: ContactSection,
  'booking-form': BookingFormSection,
  custom: CustomSection,
};

export function SectionRenderer({ sections }: { sections: SectionRecord[] }) {
  return (
    <>
      {sections
        .filter((section) => section.status !== 'draft')
        .map((section) => {
          const Component = SECTION_COMPONENTS[section.type];
          if (!Component) {
            return (
              <section key={section.id} className="border-t border-line bg-white py-8 lg:py-10">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                  <h2 className="font-display text-2xl font-bold text-[#173F74]">{section.title}</h2>
                  {section.content && (
                    <p className="mt-2 whitespace-pre-line text-sm text-[#4A5870]">{section.content}</p>
                  )}
                </div>
              </section>
            );
          }
          return <Component key={section.id} data={section.data || {}} />;
        })}
    </>
  );
}