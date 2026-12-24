import { PhoneCall, ShieldCheck, UserCheck } from 'lucide-react';
import { useBooking } from '../../context/BookingContext';
import { useSettings } from '../../context/SettingsContext';
import type { HeroData } from '../../data/types';
import { SmartImage } from '../UI/SmartImage';

export function HeroSection({ data }: { data: HeroData }) {
  const { openBooking } = useBooking();
  const { settings } = useSettings();
  const panel = data.panel || {};
  const phoneDisplay = panel.phoneDisplay || settings.phone_display || '';
  const phoneHref = panel.phoneHref || settings.phone_href || '#';
  const primary = data.primaryCta;
  const trustPoints = data.trustPoints || [];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#FDF0EF] via-white to-[#EEF3FA]">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-16">
        <div>
          {data.eyebrow && (
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#DF5050]/10 px-4 py-1.5 text-sm font-semibold text-[#B93A3C]">
              {data.eyebrow}
            </p>
          )}

          <h1
            className="font-display text-4xl font-extrabold tracking-tight text-[#173F74] sm:text-5xl lg:text-6xl"
            style={{ lineHeight: 1.08, textWrap: 'balance' }}
          >
            {data.heading}
          </h1>

          {data.description && (
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#4A5870]">{data.description}</p>
          )}

          {trustPoints.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#4A5870]">
              {trustPoints.map((point) => (
                <li key={point} className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {primary?.label && (
              <a
                href={primary.href || phoneHref}
                className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#B93A3C] px-7 py-3 text-lg font-semibold text-white transition-colors hover:bg-[#0F2C52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B93A3C]"
              >
                <PhoneCall className="h-5 w-5" aria-hidden="true" />
                {primary.label}
              </a>
            )}
            {data.secondaryCta?.label && (
              <button
                type="button"
                onClick={() => openBooking()}
                className="inline-flex min-h-[52px] cursor-pointer items-center gap-2 rounded-full border-2 border-[#B93A3C] px-7 py-3 text-lg font-semibold text-[#B93A3C] transition-colors hover:bg-[#B93A3C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B93A3C]"
              >
                {data.secondaryCta.label}
              </button>
            )}
          </div>

          {phoneDisplay && (
            <p className="mt-6 text-sm text-[#4A5870]">
              Prefer to talk?{' '}
              <a href={phoneHref} className="font-semibold text-[#B93A3C] hover:underline">
                Call {phoneDisplay}
              </a>
            </p>
          )}
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-3xl border border-[#F7C5C5]/30 shadow-xl shadow-[#173F74]/10">
            <SmartImage
              src={data.image || '/images/hero-section.png'}
              alt={data.imageAlt || 'Caregiver supporting an elderly loved one at home'}
              loading="eager"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="mt-5 rounded-2xl border border-[#DF5050]/20 bg-white p-6 shadow-lg shadow-[#173F74]/5">
            {panel.title && <h2 className="font-display text-xl font-bold text-[#173F74]">{panel.title}</h2>}
            {panel.note && <p className="mt-1 text-sm text-[#4A5870]">{panel.note}</p>}

            {panel.highlights?.length ? (
              <div className="mt-4 grid grid-cols-2 gap-3">
                {panel.highlights.map((highlight) => (
                  <div key={highlight.label} className="rounded-xl bg-[#FDF0EF] p-4">
                    <div className="font-display text-xl font-bold text-[#B93A3C]">{highlight.value}</div>
                    <div className="mt-1 text-xs text-[#4A5870]">{highlight.label}</div>
                  </div>
                ))}
              </div>
            ) : null}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E3E9F2] pt-4 text-sm">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#4A5870]">
                <UserCheck className="h-4 w-4 text-[#DF5050]" aria-hidden="true" />
                {panel.footerText || 'Speak to a real care manager'}
              </span>
              {panel.footerLinkHref && (
                <a href={panel.footerLinkHref} className="font-semibold text-[#B93A3C] hover:underline">
                  {panel.footerLinkLabel || 'Request a home visit'}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
