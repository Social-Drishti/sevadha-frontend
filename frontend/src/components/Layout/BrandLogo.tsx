import { HeartHandshake } from 'lucide-react';
import { Link } from 'react-router-dom';

interface BrandLogoProps {
  siteName?: string;
  compact?: boolean;
}

export function BrandLogo({ siteName = 'Sevadha', compact = false }: BrandLogoProps) {
  const [firstWord, ...rest] = siteName.split(' ');

  return (
    <Link
      to="/"
      className={`inline-flex min-h-[48px] items-center gap-2 rounded-lg font-display font-bold tracking-tight ${
        compact ? 'text-2xl text-cream' : 'text-xl text-teal sm:text-2xl lg:text-3xl'
      }`}
    >
      <HeartHandshake
        className={`h-6 w-6 shrink-0 sm:h-7 sm:w-7 ${compact ? 'text-[#F7C5C5]' : 'text-coral-ink'}`}
        aria-hidden="true"
      />
      <span>
        {firstWord}
        {rest.length > 0 && <span className="hidden sm:inline"> {rest.join(' ')}</span>}
      </span>
    </Link>
  );
}
