import { Check, Compass, PhoneCall } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useSettings } from '../../context/SettingsContext';
import type { CoverageData } from '../../data/types';
import { SectionHeading } from '../UI/SectionHeading';
import { EmptyState } from '../UI/Feedback';

export function CoverageMapSection({ data }: { data: CoverageData }) {
  const { settings } = useSettings();
  const zones = data.zones || [];
  const [activeZoneId, setActiveZoneId] = useState<string>(zones[0]?.id || '');

  const activeZone = useMemo(
    () => zones.find((zone) => zone.id === activeZoneId) ?? zones[0],
    [zones, activeZoneId]
  );

  const phoneDisplay = data.phone?.display || settings.phone_display || '';
  const phoneHref = data.phone?.href || settings.phone_href || '#';

  if (!zones.length) {
    return (
      <section id="coverage-zones" className="border-t border-line bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <EmptyState title="Coverage details are being updated" description="Call us directly to confirm availability in your neighbourhood." />
        </div>
      </section>
    );
  }

  return (
    <section id="coverage-zones" className="border-t border-line bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={data.eyebrow}
            heading={data.heading}
            description={data.description}
          />

          {phoneDisplay && (
            <a
              href={phoneHref}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-md border border-line bg-[#EEF3FA] px-4 py-2 text-sm font-semibold text-[#0F2C52] transition-colors hover:bg-cream-deep"
            >
              <PhoneCall className="h-4 w-4 text-[#DF5050]" aria-hidden="true" />
              <span>{data.callLabel || `Call ${phoneDisplay}`}</span>
            </a>
          )}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-line bg-[#0F2C52] p-5 text-white lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 text-xs text-cream/80">
              <span className="inline-flex items-center gap-1.5 font-medium text-white">
                <Compass className="h-4 w-4 text-[#F7C5C5]" aria-hidden="true" />
                {data.mapLabel || 'Private Caregiver Neighborhood Coverage'}
              </span>
              {data.mapSummary && (
                <span className="font-mono tabular-nums text-[#F7C5C5]">{data.mapSummary}</span>
              )}
            </div>

            <div className="relative my-4 flex-1">
              <svg
                viewBox="0 0 600 540"
                className="h-full max-h-[440px] w-full select-none"
                role="img"
                aria-label="Interactive neighborhood map showing senior care service sectors"
              >
                <defs>
                  <pattern id="care-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="600" height="540" fill="url(#care-grid)" rx="8" />
                <path
                  d="M 155 0 L 560 0 L 560 470 C 480 460, 410 410, 355 445 C 295 495, 250 515, 220 480 C 190 430, 185 330, 185 240 C 185 160, 165 85, 155 0 Z"
                  fill="#173F74"
                  stroke="#173F74"
                  strokeWidth="1.5"
                />
                <path
                  d="M 240 445 L 215 315 L 225 195 L 205 95 M 215 315 L 425 220 M 225 195 L 425 220"
                  fill="none"
                  stroke="rgba(247, 197, 197, 0.35)"
                  strokeWidth="2.5"
                  strokeDasharray="5 5"
                />

                {zones.map((zone) => {
                  const isActive = zone.id === activeZone?.id;
                  return (
                    <g
                      key={zone.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`${zone.zoneCode} — ${zone.name} (${zone.arrivalWindow})`}
                      onClick={() => setActiveZoneId(zone.id)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault();
                          setActiveZoneId(zone.id);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      <circle
                        cx={zone.x}
                        cy={zone.y}
                        r={isActive ? 28 : 18}
                        fill={isActive ? 'rgba(223, 80, 80, 0.24)' : 'rgba(255,255,255,0.08)'}
                      />
                      <circle
                        cx={zone.x}
                        cy={zone.y}
                        r={isActive ? 9 : 6.5}
                        fill={isActive ? '#DF5050' : '#F7C5C5'}
                        stroke="#0F2C52"
                        strokeWidth="2"
                      />
                      <text
                        x={zone.x + 16}
                        y={zone.y + 4}
                        fill={isActive ? '#FFFFFF' : '#E3E9F2'}
                        fontSize="12"
                        fontWeight={isActive ? '700' : '500'}
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {zone.zoneCode}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs text-cream/70">
              <span>{data.mapHint || 'Click any sector marker to view availability'}</span>
              <span className="font-mono text-cream/80">
                {data.selectedLabel || 'Selected'}: {activeZone?.zoneCode}
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-xl border border-line bg-[#EEF3FA] p-6">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#B93A3C]">
                  {activeZone?.zoneCode} · {activeZone?.arrivalWindow}
                </span>
                <span className="font-mono text-xs tabular-nums text-muted">
                  {activeZone?.activeCaregivers} In-House Staff
                </span>
              </div>

              <h3 className="mt-2 font-display text-2xl font-bold text-[#0F2C52]">{activeZone?.name}</h3>
              <p className="mt-1 text-sm text-muted">{activeZone?.neighborhoods}</p>

              <div className="mt-4 border-t border-line pt-4">
                <div className="text-xs font-semibold text-muted">
                  {data.servicesLabel || 'Direct In-House Services Available'}
                </div>
                <div className="mt-2.5 space-y-2">
                  {activeZone?.inHouseServices?.map((service) => (
                    <div key={service} className="flex items-center gap-2 text-sm text-muted">
                      <Check className="h-4 w-4 shrink-0 text-[#B93A3C]" aria-hidden="true" />
                      <span>{service}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t border-line pt-4">
                <div className="mb-2 text-xs font-medium text-muted">
                  {data.switchLabel || 'Switch neighborhood sector'}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {zones.map((zone) => (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setActiveZoneId(zone.id)}
                      className={`min-h-[34px] cursor-pointer rounded-md border px-2.5 py-1 font-mono text-xs transition-colors ${
                        zone.id === activeZone?.id
                          ? 'border-[#0F2C52] bg-[#0F2C52] text-white'
                          : 'border-line bg-white text-muted hover:border-line'
                      }`}
                    >
                      {zone.zoneCode}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
