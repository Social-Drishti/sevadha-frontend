import { ArrowUp } from 'lucide-react';

export function ScrollToTop() {
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-5 right-5 z-30 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-teal text-white shadow-lg transition-colors hover:bg-teal-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-ink sm:h-14 sm:w-14"
    >
      <ArrowUp className="h-6 w-6" aria-hidden="true" />
    </button>
  );
}
