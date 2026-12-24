import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { homeContent } from '../../content/homeContent';
import { useSettings } from '../../context/SettingsContext';
import { Placeholder } from './Placeholder';
import { PhotoSlot } from './PhotoSlot';

export function Hero() {
  const { settings } = useSettings();
  const { hero } = homeContent;
  const phoneDisplay = settings.phone_display;
  const phoneHref = settings.phone_href || (phoneDisplay ? `tel:${phoneDisplay.replace(/\s/g, '')}` : '');
  const whatsappDisplay = settings.whatsapp_display;
  const whatsappHref = settings.whatsapp_href;

  return (
    <section className="bg-cream pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-28 lg:pt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center rounded-full border border-coral/40 bg-coral/10 px-4 py-1.5 text-lg font-semibold text-coral-ink">
            {hero.eyebrow}
          </p>

          <h1
            className="mt-6 text-4xl font-bold leading-[1.14] tracking-tight text-teal sm:text-5xl lg:text-6xl"
            style={{ textWrap: 'balance' }}
          >
            {hero.heading}
          </h1>

          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted">
            {hero.description}
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#enquiry"
              className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-full bg-teal px-8 py-3.5 text-lg font-semibold text-white transition-colors hover:bg-teal-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-ink"
            >
              {hero.primaryCta}
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>

            {phoneDisplay ? (
              <a
                href={phoneHref}
                className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-full border-2 border-teal px-7 py-3.5 text-lg font-semibold text-teal transition-colors hover:bg-teal hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-ink"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                <span>Call {phoneDisplay}</span>
              </a>
            ) : (
              <Placeholder className="text-lg" block>
                [Placeholder: Add a click-to-call phone number in site settings]
              </Placeholder>
            )}
          </div>

          <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
            {whatsappDisplay && whatsappHref ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 text-lg font-semibold text-teal underline decoration-coral decoration-2 underline-offset-4 hover:text-coral-ink"
              >
                <MessageCircle className="h-5 w-5 text-coral-ink" aria-hidden="true" />
                Message us on WhatsApp
              </a>
            ) : (
              <Placeholder className="inline-flex items-center gap-2 text-lg" block>
                [Placeholder: WhatsApp number — add in site settings to enable WhatsApp]
              </Placeholder>
            )}
          </div>
        </div>

        <div className="lg:col-span-5">
          <PhotoSlot
            src={hero.photo.src || '/images/hero-section.png'}
            alt={hero.photo.alt}
            artDirection={hero.photo.artDirection}
            className="aspect-[4/3] w-full lg:aspect-[4/5]"
          />
        </div>
      </div>
    </section>
  );
}
