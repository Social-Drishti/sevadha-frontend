import { Link } from 'react-router-dom';
import { ArrowLeft, PhoneCall } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

export function NotFoundPage() {
  const { settings } = useSettings();

  return (
    <section className="bg-[#EEF3FA] py-12 lg:py-16">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-semibold text-[#B93A3C]">404 · Page Not Found</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-[#0F2C52] sm:text-5xl">
          We couldn't find that page
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted">
          The page may have moved, or it may not be published yet. Call our care desk directly and we
          will help you find what you need.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#0F2C52] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0F2C52]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          {settings.phone_display && (
            <a
              href={settings.phone_href || '#'}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#B93A3C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0F2C52]"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              {settings.phone_display}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
