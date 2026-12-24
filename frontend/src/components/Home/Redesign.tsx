import { ChevronLeft, ChevronRight, HeartHandshake, Mail, MapPin, Phone, Play, ShieldCheck } from 'lucide-react';
import { ReactNode, useRef, useState } from 'react';
import { homeContent, placeholder } from '../../content/homeContent';
import { useSettings } from '../../context/SettingsContext';
import { EnquiryForm } from './EnquiryForm';
import { Placeholder } from './Placeholder';

// Add your own licensed photo paths here, e.g. '/images/hero.jpg'
const IMAGES: Record<string, string> = {
  hero: '/images/hero-section.png',
  why1: '/images/care-giver.png',
  why2: '/images/woman.png',
  why3: '/images/parents.png',
  team: '/images/sevadha-team.png',
  plan: '/images/reading.png',
  story: '/images/family.png',
  story2: '/images/family-2.png',
  video: '',
  videoPoster: '/images/yt-thumbnail.png',
};

// Add the YouTube video link here to make the video thumbnail clickable.
const YOUTUBE_URL = '';

const wrap = 'mx-auto max-w-6xl px-5 sm:px-8';
const btn = 'inline-flex min-h-[52px] items-center justify-center rounded-xl px-6 font-semibold transition-colors';
const primary = `${btn} bg-coral-ink text-white hover:bg-teal`;
const secondary = `${btn} border border-line bg-white text-teal hover:border-coral-ink`;
const arrow = 'flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white text-teal hover:bg-coral-ink hover:text-white';

function Photo({ name, alt, className = '' }: { name: string; alt: string; className?: string }) {
  return IMAGES[name] ? (
    <img src={IMAGES[name]} alt={alt} className={`rounded-2xl object-cover ${className}`} />
  ) : (
    <div data-placeholder="photo" className={`flex items-center justify-center rounded-2xl bg-cream-deep p-4 text-center text-base text-coral-ink ${className}`}>
      [Photo: {alt}]
    </div>
  );
}

function Title({ id, children, center }: { id: string; children: ReactNode; center?: boolean }) {
  return (
    <h2 id={id} className={`text-3xl font-bold leading-tight text-teal sm:text-4xl ${center ? 'mx-auto max-w-2xl text-center' : ''}`}>
      <span className="underline decoration-coral/60 decoration-4 underline-offset-8">{children}</span>
    </h2>
  );
}

export function Hero() {
  const { hero } = homeContent;
  const { settings } = useSettings();
  // Check that these key names match your SiteSettings type
  const s = settings as unknown as Record<string, string | undefined>;
  const contacts = [
    { icon: Phone, title: 'Call us', value: s.phone_display, href: s.phone_href || `tel:${s.phone_display?.replace(/\s/g, '')}` },
    { icon: Mail, title: 'Email us', value: s.email, href: `mailto:${s.email}` },
    { icon: MapPin, title: 'Visit us', value: s.address, href: '' },
  ];

  return (
    <section className="pb-20">
      <div className="relative overflow-hidden pb-28 pt-14">
        {IMAGES.hero && (
          <>
            <img
              src={IMAGES.hero}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-full backdrop-blur-[2px] lg:w-2/3"
              style={{
                maskImage: 'linear-gradient(to right, black 55%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to right, black 55%, transparent 100%)',
              }}
              aria-hidden="true"
            />
          </>
        )}
        <div className={`${wrap} relative grid min-h-[420px] items-center gap-10 lg:grid-cols-2`}>
          <div>
            <p className="font-semibold text-coral-ink">{hero.eyebrow}</p>
            <h1 className="mt-4 text-4xl font-bold leading-tight text-teal sm:text-5xl">{hero.heading}</h1>
            <p className="mt-5 max-w-xl text-muted">{hero.description}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#enquiry" className={primary}>{hero.primaryCta}</a>
              <a href="#video" className={secondary}><Play className="mr-2 h-5 w-5" aria-hidden="true" />Watch our video</a>
            </div>
          </div>
          <div className="hidden lg:block" aria-hidden="true" />
        </div>
      </div>

      <div className={`${wrap} relative -mt-16`}>
        <ul className="grid divide-y divide-line rounded-2xl bg-white p-4 shadow-xl md:grid-cols-3 md:divide-x md:divide-y-0">
          {contacts.map(({ icon: Icon, title, value, href }) => (
            <li key={title} className="flex gap-4 p-5">
              <Icon className="h-11 w-11 shrink-0 rounded-full bg-cream-deep p-3 text-coral-ink" aria-hidden="true" />
              <div className="min-w-0 break-words">
                <h2 className="font-bold text-teal">{title}</h2>
                {!value ? (
                  <Placeholder>{placeholder(`Add ${title.toLowerCase()} details in settings`)}</Placeholder>
                ) : href ? (
                  <a href={href} className="text-coral-ink underline">{value}</a>
                ) : (
                  <p className="text-muted">{value}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Services() {
  const { services } = homeContent;
  const track = useRef<HTMLUListElement>(null);
  const move = (dir: number) => track.current?.scrollBy({ left: dir * 340, behavior: 'smooth' });

  return (
    <section id="services" aria-labelledby="services-h" className="py-16">
      <div className={`${wrap} text-center`}>
        <Title id="services-h" center>{services.heading}</Title>
        <p className="mx-auto mt-5 max-w-2xl text-muted">{services.description}</p>
        <ul ref={track} className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 text-left">
          {services.items.map((item) => (
            <li key={item.id} className="w-[85%] shrink-0 snap-start rounded-2xl border border-line p-7 sm:w-80">
              <HeartHandshake className="h-12 w-12 rounded-full bg-cream-deep p-3 text-coral-ink" aria-hidden="true" />
              <h3 className="mt-5 text-xl font-bold text-teal">{item.title}</h3>
              <p className="mt-3 text-muted">{item.description}</p>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex justify-center gap-4">
          <button type="button" aria-label="Previous services" onClick={() => move(-1)} className={arrow}><ChevronLeft /></button>
          <button type="button" aria-label="Next services" onClick={() => move(1)} className={arrow}><ChevronRight /></button>
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUs() {
  const { heading, description, items } = homeContent.caregiversAndSafety;
  return (
    <section id="safety" aria-labelledby="why-h" className="py-16">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}>
        <div className="grid grid-cols-2 items-center gap-4">
          <div className="space-y-4">
            <Photo name="why1" alt="Caregiver with an older couple" className="aspect-square w-full" />
            <Photo name="why2" alt="Older woman smiling at home" className="aspect-square w-full" />
          </div>
          <Photo name="why3" alt="Parents relaxing together" className="aspect-[3/5] w-full" />
        </div>
        <div>
          <Title id="why-h">{heading}</Title>
          <p className="mt-6 text-muted">{description}</p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {items.map((item) => (
              <li key={item.title}>
                <ShieldCheck className="h-10 w-10 rounded-full bg-cream-deep p-2 text-coral-ink" aria-hidden="true" />
                <h3 className="mt-3 font-bold text-teal">{item.title}</h3>
                <p className="mt-1 text-base text-muted"><Placeholder>{item.description}</Placeholder></p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function VideoAndTeam() {
  return (
    <>
      <section id="video" aria-labelledby="video-h" className="bg-[linear-gradient(to_bottom,white_55%,var(--color-peach)_55%)] py-16">
        <div className={`${wrap} text-center`}>
          <Title id="video-h" center>See how care works at home</Title>
          {IMAGES.video ? (
            <video controls poster={IMAGES.videoPoster} src={IMAGES.video} className="mt-10 aspect-video w-full rounded-2xl" />
          ) : IMAGES.videoPoster ? (
            <div className="mt-10 overflow-hidden rounded-2xl shadow-lg">
              {YOUTUBE_URL ? (
                <a
                  href={YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Watch how care works at home"
                  className="group relative block"
                >
                  <img src={IMAGES.videoPoster} alt="Sevadha care at home" className="aspect-video w-full object-cover" />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/35">
                    <Play className="h-16 w-16 rounded-full bg-white p-5 text-coral-ink" aria-hidden="true" />
                  </span>
                </a>
              ) : (
                <img src={IMAGES.videoPoster} alt="Sevadha care at home" className="aspect-video w-full object-cover" />
              )}
            </div>
          ) : (
            <div className="mt-10 flex aspect-video flex-col items-center justify-center gap-4 rounded-2xl bg-cream-deep text-coral-ink">
              <Play className="h-16 w-16 rounded-full bg-white p-5" aria-hidden="true" />
              <Placeholder>{placeholder('Add care video')}</Placeholder>
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="team-h" className="py-20">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}>
          <div>
            <Title id="team-h">The people who care for your parents</Title>
            <p className="mt-6"><Placeholder>{placeholder('Describe your care team')}</Placeholder></p>
            <a href="#enquiry" className={`${primary} mt-8`}>Ask about our team</a>
          </div>
          <Photo name="team" alt="Member of the Sevadha care team" className="aspect-[4/5] w-full max-w-md justify-self-end" />
        </div>
      </section>

      <section aria-labelledby="plan-h" className={wrap}>
        <div className="grid overflow-hidden rounded-3xl bg-coral-ink md:grid-cols-2">
          <Photo name="plan" alt="Older couple reading together" className="h-full min-h-72 w-full !rounded-none" />
          <div className="p-8 text-white sm:p-12">
            <h2 id="plan-h" className="text-3xl font-bold">Arrange care that fits your family</h2>
            <p className="mt-4">{homeContent.closingCta.description}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#enquiry" className={secondary}>Request care</a>
              <a href="#services" className={`${btn} border border-white hover:bg-white hover:text-teal`}>See services</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function Stories() {
  const { heading, items } = homeContent.testimonials;
  const [index, setIndex] = useState(0);
  const move = (dir: number) => setIndex((i) => (i + dir + items.length) % items.length);
  const storyPhotos = ['story', 'story2'];

  return (
    <section aria-labelledby="stories-h" className="mt-20 bg-cream-deep py-20">
      <div className={wrap}>
        <Title id="stories-h" center>{heading}</Title>
        <figure aria-live="polite" className="mt-10 grid items-center gap-8 rounded-3xl bg-white p-8 shadow-lg md:grid-cols-[1fr_16rem]">
          <div>
            <blockquote><Placeholder>{items[index].quote}</Placeholder></blockquote>
            <figcaption className="mt-6 font-bold"><Placeholder>{items[index].author}</Placeholder></figcaption>
          </div>
          <Photo
            name={storyPhotos[index % storyPhotos.length]}
            alt="Family member, shared with permission"
            className="aspect-square w-full"
          />
        </figure>
        <div className="mt-6 flex justify-center gap-4">
          <button type="button" aria-label="Previous story" onClick={() => move(-1)} className={arrow}><ChevronLeft /></button>
          <button type="button" aria-label="Next story" onClick={() => move(1)} className={arrow}><ChevronRight /></button>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const { heading } = homeContent.closingCta;
  return (
    <>
      <section id="enquiry" aria-labelledby="contact-h" className="bg-[linear-gradient(to_bottom,white_60%,var(--color-peach)_60%)] py-16">
        <div className="mx-auto max-w-2xl px-5">
          <Title id="contact-h" center>{heading}</Title>
          <div className="mt-10 shadow-xl"><EnquiryForm /></div>
        </div>
      </section>
      <div className={`${wrap} py-16`}>
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-coral-ink p-10 text-white md:flex-row">
          <p className="max-w-md text-3xl font-bold">Give your parents caring support at home</p>
          <a href="#enquiry" className={secondary}>Request care</a>
        </div>
      </div>
    </>
  );
}
