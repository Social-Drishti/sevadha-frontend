import { useParams } from 'react-router-dom';
import { Alert } from '../components/UI/Feedback';
import { SectionRenderer } from '../components/Sections/SectionRenderer';
import { usePage } from '../hooks/usePage';
import { useSeo } from '../hooks/useSeo';
import { useSettings } from '../context/SettingsContext';
import { NotFoundPage } from './NotFoundPage';

function PageSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="bg-[#0F2C52] py-10 lg:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="h-4 w-40 rounded bg-white/10" />
          <div className="mt-4 h-10 w-2/3 rounded bg-white/10" />
          <div className="mt-4 h-4 w-1/2 rounded bg-white/10" />
        </div>
      </div>
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="h-6 w-1/3 rounded bg-cream-deep" />
        <div className="h-40 rounded-xl bg-cream-deep" />
        <div className="h-40 rounded-xl bg-cream-deep" />
      </div>
    </div>
  );
}

export function DynamicPage({ slug: fixedSlug }: { slug?: string }) {
  const params = useParams();
  const slug = fixedSlug || params.slug || 'home';
  const { page, loading, error, notFound, reload } = usePage(slug);
  const { settings } = useSettings();

  useSeo({
    title: page?.meta_title || (page ? `${page.title} | ${settings.site_name || 'Sevadha'}` : undefined),
    description: page?.meta_description,
    fallbackTitle: settings.seo?.default_title,
    fallbackDescription: settings.seo?.default_description,
  });

  if (loading) return <PageSkeleton />;
  if (notFound) return <NotFoundPage />;

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Alert>
          <p className="font-semibold">This page could not be loaded.</p>
          <p className="mt-1 text-xs">{error}</p>
          <button
            type="button"
            onClick={reload}
            className="mt-3 cursor-pointer rounded-md bg-[#0F2C52] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F2C52]"
          >
            Try again
          </button>
        </Alert>
      </div>
    );
  }

  if (!page) return <NotFoundPage />;

  const sections = page.sections || [];

  return (
    <>
      {sections.length === 0 ? (
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Alert tone="info">
            This page is published but has no sections yet. Add sections in the CMS to build the page.
          </Alert>
        </div>
      ) : (
        <SectionRenderer sections={sections} />
      )}
    </>
  );
}
