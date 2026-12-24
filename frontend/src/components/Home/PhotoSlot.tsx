import { Image as ImageIcon } from 'lucide-react';
import { SmartImage } from '../UI/SmartImage';

interface PhotoSlotProps {
  src?: string | null;
  alt: string;
  artDirection?: string;
  className?: string;
}

/**
 * Renders a real photo when supplied, or an accessible, clearly marked
 * placeholder slot with art direction so no fabricated imagery is shown.
 */
export function PhotoSlot({ src, alt, artDirection, className = 'aspect-[4/3]' }: PhotoSlotProps) {
  if (src) {
    return (
      <div className={`overflow-hidden rounded-2xl border border-line bg-cream-deep ${className}`}>
        <SmartImage src={src} alt={alt} loading="eager" className="h-full w-full object-cover" />
      </div>
    );
  }

  return (
    <figure
      data-placeholder="photo"
      className={`flex flex-col justify-center rounded-2xl border-2 border-dashed border-coral-ink/50 bg-cream-deep/80 p-6 sm:p-8 ${className}`}
    >
      <div className="flex items-center gap-3 text-coral-ink">
        <ImageIcon className="h-7 w-7 shrink-0" aria-hidden="true" />
        <span className="font-semibold">[Photo placeholder]</span>
      </div>
      <p className="mt-4 text-lg font-medium leading-snug text-teal">
        {alt}
      </p>
      {artDirection && (
        <figcaption className="mt-3 text-lg leading-relaxed text-muted">
          {artDirection}
        </figcaption>
      )}
    </figure>
  );
}
