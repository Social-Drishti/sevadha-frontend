import { cn } from '../../lib/cn';
import { isPlaceholder } from '../../content/homeContent';

interface PlaceholderProps {
  children: string | null | undefined;
  className?: string;
  block?: boolean;
  tone?: 'light' | 'dark';
}

/** Marks unconfirmed facts visibly so no placeholder text is mistaken for real copy. */
export function Placeholder({
  children,
  className,
  block = false,
  tone = 'light',
}: PlaceholderProps) {
  if (!children) return null;

  const marked = isPlaceholder(children);

  return (
    <span
      data-placeholder={marked ? 'true' : undefined}
      className={cn(
        marked &&
          (tone === 'dark'
            ? 'rounded-md border border-dashed border-[#F7C5C5]/70 bg-[#F7C5C5]/10 px-2 py-0.5 text-[#F7C5C5]'
            : 'rounded-md border border-dashed border-coral-ink/60 bg-coral/10 px-2 py-0.5 text-coral-ink'),
        block && 'block',
        className
      )}
    >
      {children}
    </span>
  );
}
