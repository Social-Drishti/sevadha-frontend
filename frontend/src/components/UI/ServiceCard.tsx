import { ArrowRight } from 'lucide-react';
import { cn } from '../../lib/cn';
import { SmartImage } from './SmartImage';

export function ServiceCard({
  title,
  description,
  image,
  imageAlt,
  href,
  className,
}: {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  href?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'group rounded-lg border border-[#E3E9F2] bg-white p-6 hover:border-transparent transition-colors hover:bg-[#EEF3FA]',
        className
      )}
    >
      {image && (
        <SmartImage
          src={image}
          alt={imageAlt || title}
          className="mb-4 h-40 w-full rounded-md object-cover transition-opacity group-hover:opacity-90"
        />
      )}
      <h3 className="font-display text-xl font-bold mb-2">{title}</h3>
      <p className="text-[#4A5870] text-sm leading-relaxed">{description}</p>
      {href && (
        <a
          href={href}
          className="mt-4 inline-flex items-center gap-2 text-coral-ink font-medium transition-colors hover:underline"
        >
          Learn More
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}