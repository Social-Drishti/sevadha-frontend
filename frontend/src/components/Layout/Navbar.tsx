import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';

type NavLink = { label: string; href: string };

const defaultLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/#services' },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Safety', href: '/#safety' },
  { label: 'FAQs', href: '/#faqs' },
  { label: 'Book consultation', href: '/#enquiry' },
];

function isActiveHref(href: string, pathname: string) {
  if (href === '/') return pathname === '/';
  const path = href.split('#')[0];
  return Boolean(path && path !== '/' && pathname === path);
}

export function Navbar() {
  const { settings } = useSettings();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const phoneDisplay = settings.phone_display;
  const phoneHref = settings.phone_href || (phoneDisplay ? `tel:${phoneDisplay.replace(/\s/g, '')}` : '');
  const whatsappDisplay = settings.whatsapp_display;
  const whatsappHref = settings.whatsapp_href;

  const navLinks = useMemo(() => {
    const configured = (settings.navigation || []).filter(
      (item): item is NavLink => Boolean(item?.label && item?.href)
    );
    return configured.length > 0 ? configured : defaultLinks;
  }, [settings.navigation]);

  // Split links around the center logo for desktop (keep balance).
  const splitIndex = Math.ceil(navLinks.length / 2);
  const leftLinks = navLinks.slice(0, splitIndex);
  const rightLinks = navLinks.slice(splitIndex);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const linkClass =
    'inline-flex min-h-[44px] items-center text-base font-medium text-teal transition-colors hover:text-teal-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal';

  return (
    <header className="sticky top-0 z-50 bg-white px-4 pt-4 pb-3 sm:px-6 lg:pt-6 lg:pb-6">
      <div className="mx-auto max-w-[72rem]">
        <div className="relative flex h-[72px] items-center rounded-full border-2 border-teal bg-white px-4 sm:px-6 lg:h-20 lg:px-8">
          {/* Desktop left links */}
          <nav aria-label="Primary navigation" className="hidden min-w-0 flex-1 items-center justify-evenly pr-20 lg:flex">
            {leftLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-current={isActiveHref(item.href, location.pathname) ? 'page' : undefined}
                className={linkClass}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Center logo */}
          <a
            href="/"
            className="absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal"
          >
            <img
              src="/images/sevadha-logo.webp"
              alt="Sevadha, Care is our Promise at Home"
              className="h-14 w-auto max-w-[140px] object-contain sm:h-16 lg:h-20 lg:max-w-[180px]"
              decoding="async"
            />
          </a>

          {/* Desktop right links */}
          <nav aria-label="Safety and booking navigation" className="hidden min-w-0 flex-1 items-center justify-evenly pl-20 lg:flex">
            {rightLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-current={isActiveHref(item.href, location.pathname) ? 'page' : undefined}
                className={linkClass}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Mobile controls */}
          <div className="ml-auto flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-teal/30 text-teal transition-colors hover:bg-teal/5 hover:text-teal-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal"
            >
              {mobileOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        {mobileOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="mt-3 rounded-3xl border-2 border-teal bg-white px-5 py-5 lg:hidden"
          >
            <div className="flex flex-col">
              {navLinks.map((item) => (
                <a
                  key={`${item.label}-${item.href}`}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActiveHref(item.href, location.pathname) ? 'page' : undefined}
                  className="flex min-h-[48px] items-center rounded-xl px-2 text-base font-medium text-teal transition-colors hover:bg-teal/5 hover:text-teal-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {(phoneDisplay || (whatsappDisplay && whatsappHref)) && (
              <div className="mt-4 space-y-2 border-t border-teal/15 pt-4">
                {phoneDisplay && (
                  <a
                    href={phoneHref}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[48px] items-center gap-3 rounded-xl px-2 text-base font-medium text-teal transition-colors hover:bg-teal/5 hover:text-teal-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                  >
                    <Phone className="h-5 w-5 text-teal" aria-hidden="true" />
                    <span>Call {phoneDisplay}</span>
                  </a>
                )}
                {whatsappDisplay && whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[48px] items-center gap-3 rounded-xl px-2 text-base font-medium text-teal transition-colors hover:bg-teal/5 hover:text-teal-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                  >
                    <MessageCircle className="h-5 w-5 text-teal" aria-hidden="true" />
                    <span>WhatsApp {whatsappDisplay}</span>
                  </a>
                )}
              </div>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
