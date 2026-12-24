import { MessageCircle, Phone } from 'lucide-react';
import { homeContent } from '../../content/homeContent';
import { useSettings } from '../../context/SettingsContext';
import { EnquiryForm } from './EnquiryForm';
import { Placeholder } from './Placeholder';

export function ClosingCta() {
  const { closingCta } = homeContent;
  const { settings } = useSettings();
  const phoneDisplay = settings.phone_display;
  const phoneHref = settings.phone_href || (phoneDisplay ? `tel:${phoneDisplay.replace(/\s/g, '')}` : '');
  const whatsappDisplay = settings.whatsapp_display;
  const whatsappHref = settings.whatsapp_href;

  return (
    <section
      id="enquiry"
      aria-labelledby="enquiry-heading"
      className="bg-teal py-16 text-cream sm:py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="text-lg font-semibold tracking-wide text-[#F7C5C5]">
            {closingCta.eyebrow}
          </p>
          <h2
            id="enquiry-heading"
            className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
            style={{ textWrap: 'balance' }}
          >
            {closingCta.heading}
          </h2>
          <p className="mt-5 text-xl leading-relaxed text-cream/90">
            {closingCta.description}
          </p>

          <div className="mt-9 space-y-4">
            {phoneDisplay ? (
              <a
                href={phoneHref}
                className="inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-coral-ink px-7 py-3.5 text-lg font-semibold text-white transition-colors hover:bg-cream hover:text-teal-dark sm:w-auto"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call {phoneDisplay}
              </a>
            ) : (
              <Placeholder tone="dark" className="text-lg" block>
                [Placeholder: Add a click-to-call phone number in site settings]
              </Placeholder>
            )}

            <div>
              {whatsappDisplay && whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full border-2 border-cream px-7 py-3.5 text-lg font-semibold text-white transition-colors hover:bg-cream hover:text-teal-dark sm:w-auto"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Message on WhatsApp
                </a>
              ) : (
                <Placeholder tone="dark" className="text-lg" block>
                  [Placeholder: WhatsApp number — add in site settings]
                </Placeholder>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
