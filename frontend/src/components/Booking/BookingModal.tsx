import { X } from 'lucide-react';
import { useEffect } from 'react';
import { useBooking } from '../../context/BookingContext';
import { BookingForm } from './BookingForm';

export function BookingModal() {
  const { isOpen, initialProgram, closeBooking } = useBooking();

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeBooking();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, closeBooking]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-teal-dark/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line bg-cream shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-cream px-6 py-4">
          <div>
            <p className="text-base font-semibold text-coral-ink">Elderly care at home · Mumbai</p>
            <h2 id="booking-modal-title" className="mt-1 text-2xl font-bold text-teal">
              Request a home visit or call us
            </h2>
          </div>
          <button
            type="button"
            onClick={closeBooking}
            aria-label="Close booking modal"
            className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line text-teal transition-colors hover:bg-cream-deep"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        <BookingForm defaultProgram={initialProgram} />
      </div>
    </div>
  );
}
