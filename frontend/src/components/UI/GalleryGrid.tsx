import { cn } from '../../lib/cn';

const COLUMN_CLASSES: Record<string, string> = {
  '1': 'grid-cols-1',
  '2': 'grid-cols-2',
  '3': 'grid-cols-3',
  '4': 'grid-cols-4',
};

export function GalleryGrid({
  images,
  className,
  columns = '3',
}: {
  images: { src: string; alt: string; caption?: string }[];
  className?: string;
  columns?: string;
}) {
  return (
    <div
      className={cn(
        'grid gap-4',
        COLUMN_CLASSES[columns] ?? 'grid-cols-3',
        className
      )}
    >
      {images.map((img, index) => (
        <div key={index} className="rounded-lg overflow-hidden bg-[#EEF3FA]">
          <img
            src={img.src}
            alt={img.alt}
            loading="lazy"
            className="w-full h-[200px] object-cover transition-transform duration-300 hover:scale-[1.05]"
          />
          {img.caption && (
            <div
              className="p-3 text-xs text-[#4A5870] bg-white border-t border-[#E3E9F2]"
            >
              {img.caption}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}