import { cn } from '../../lib/cn';

export function BlogCard({
  title,
  excerpt,
  date,
  image,
  imageAlt,
  href,
  className,
}: {
  title: string;
  excerpt: string;
  date: string;
  image?: string;
  imageAlt?: string;
  href?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'rounded-lg border border-[#E3E9F2] bg-white overflow-hidden hover:shadow-lg transition-shadow',
        className
      )}
    >
      {image && (
        <img
          src={image}
          alt={imageAlt || title}
          loading="lazy"
          className="w-full h-[160px] object-cover"
        />
      )}
      <div className="p-5">
        <span className="text-[#4A5870] text-xs uppercase tracking-wider mb-2">{date}</span>
        <h3 className="font-display text-xl font-bold mb-2">{title}</h3>
        <p className="text-[#4A5870] text-sm leading-relaxed">{excerpt}</p>
        {href && (
          <a
            href={href}
            className="mt-3 inline-flex items-center gap-2 text-coral-ink font-medium transition-colors hover:underline"
          >
            Read More
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        )}
      </div>
    </div>
  );
}