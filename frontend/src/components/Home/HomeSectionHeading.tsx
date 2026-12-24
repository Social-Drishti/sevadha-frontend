import { cn } from '../../lib/cn';
import { Placeholder } from './Placeholder';

interface HomeSectionHeadingProps {
  eyebrow?: string;
  heading: string;
  description?: string;
  align?: 'left' | 'center';
  id?: string;
  className?: string;
}

export function HomeSectionHeading({
  eyebrow,
  heading,
  description,
  align = 'left',
  id,
  className,
}: HomeSectionHeadingProps) {
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p className="text-lg font-semibold tracking-wide text-coral-ink">{eyebrow}</p>
      )}
      <h2
        id={id}
        className="mt-3 text-3xl font-bold leading-tight tracking-tight text-teal sm:text-4xl lg:text-[2.75rem]"
        style={{ textWrap: 'balance' }}
      >
        {heading}
      </h2>
      {description && (
        <p className="mt-4 text-lg leading-relaxed text-muted">
          <Placeholder>{description}</Placeholder>
        </p>
      )}
    </div>
  );
}
