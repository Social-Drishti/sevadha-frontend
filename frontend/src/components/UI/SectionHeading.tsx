import { ReactNode } from 'react';
import { cn } from '../../lib/cn';

interface SectionHeadingProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  className?: string;
  children?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  heading,
  description,
  align = 'left',
  tone = 'dark',
  className,
  children,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            'text-base font-semibold',
            tone === 'dark' ? 'text-coral-ink' : 'text-[#F7C5C5]'
          )}
        >
          {eyebrow}
        </p>
      )}
      {heading && (
        <h2
          className={cn(
            'mt-2 text-3xl font-bold tracking-tight sm:text-4xl',
            tone === 'dark' ? 'text-teal' : 'text-white'
          )}
          style={{ textWrap: 'balance' }}
        >
          {heading}
        </h2>
      )}
      {description && (
        <p
          className={cn(
            'mt-3 text-lg leading-relaxed',
            tone === 'dark' ? 'text-muted' : 'text-cream/90'
          )}
        >
          {description}
        </p>
      )}
      {children}
    </div>
  );
}
