import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { homeContent, navigation } from '../../content/homeContent';
import { useSettings } from '../../context/SettingsContext';
import { Placeholder } from '../Home/Placeholder';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const { settings } = useSettings();
  const phoneDisplay = settings.phone_display;
  const phoneHref = settings.phone_href || (phoneDisplay ? `tel:${phoneDisplay.replace(/\s/g, '')}` : '');
  const whatsappDisplay = settings.whatsapp_display;
  const whatsappHref = settings.whatsapp_href;
  const serviceAreas = settings.service_areas;

  return (
    <footer className="bg-teal-dark py-10 text-cream lg:py-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <BrandLogo siteName={settings.site_name} compact />
            <p className="mt-4 max-w-md text-lg leading-relaxed text-cream/85">
              {homeContent.hero.eyebrow}
            </p>

            <ul className="mt-7 space-y-4 text-lg">
              {settings.address && (
                <li className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#F7C5C5]" aria-hidden="true" />
                  <span>{settings.address}</span>
                </li>
              )}
              {settings.email && (
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-[#F7C5C5]" aria-hidden="true" />
                  <a
                    href={`mailto:${settings.email}`}
                    className="inline-flex min-h-[48px] items-center underline-offset-4 hover:underline"
                  >
                    {settings.email}
                  </a>
                </li>
              )}
              {phoneDisplay && (
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-[#F7C5C5]" aria-hidden="true" />
                  <a
                    href={phoneHref}
                    className="inline-flex min-h-[48px] items-center font-semibold underline-offset-4 hover:underline"
                  >
                    {phoneDisplay}
                  </a>
                  {settings.hours && <span className="text-cream/75">({settings.hours})</span>}
                </li>
              )}
              {whatsappDisplay && whatsappHref && (
                <li className="flex items-center gap-3">
                  <MessageCircle className="h-5 w-5 shrink-0 text-[#F7C5C5]" aria-hidden="true" />
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center underline-offset-4 hover:underline"
                  >
                    WhatsApp: {whatsappDisplay}
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-lg font-semibold text-[#F7C5C5]">Explore</h2>
            <ul className="mt-5 space-y-3 text-lg">
              {navigation.map((item) => (
                <li key={`${item.label}-${item.href}`}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-[48px] items-center underline-offset-4 hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/#enquiry"
                  className="inline-flex min-h-[48px] items-center underline-offset-4 hover:underline"
                >
                  Request care
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="text-lg font-semibold text-[#F7C5C5]">
              {homeContent.footer.serviceAreasHeading}
            </h2>
            {serviceAreas && serviceAreas.length > 0 ? (
              <ul className="mt-5 flex flex-wrap gap-2 text-lg">
                {serviceAreas.map((area) => (
                  <li key={area} className="rounded-full border border-cream/30 px-3 py-1">
                    {area}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-5 text-lg leading-relaxed text-cream/85">
                <Placeholder tone="dark">{homeContent.footer.serviceAreasFallback}</Placeholder>
              </p>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-cream/20 pt-8 text-base text-cream/75 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {settings.site_name || 'Sevadha'} · Elderly care at home in Mumbai.</p>
          <p>Not sure where to start? Call us and we’ll help you request care.</p>
        </div>
      </div>
    </footer>
  );
}
