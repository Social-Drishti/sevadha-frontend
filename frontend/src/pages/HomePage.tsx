import { Faqs } from '../components/Home/Faqs';
import { HowItWorks } from '../components/Home/HowItWorks';
import { Contact, Hero, Services, Stories, VideoAndTeam, WhyChooseUs } from '../components/Home/Redesign';
import { useSeo } from '../hooks/useSeo';

export function HomePage() {
  useSeo({
    title: 'Sevadha | Caring Support for Elderly Parents at Home in Mumbai',
    description:
      'Warm, reliable elderly care at home in Mumbai. Companionship, daily living help, nursing care, physiotherapy and medical visits. Request care or call Sevadha to get started.',
  });

  return (
    <>
      <Hero />
      <Services />
      <WhyChooseUs />
      <HowItWorks />
      <VideoAndTeam />
      <Stories />
      <Faqs />
      <Contact />
    </>
  );
}

export default HomePage;
