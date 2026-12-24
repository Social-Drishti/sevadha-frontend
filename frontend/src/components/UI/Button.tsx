import { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/cn';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  children: ReactNode;
}

const variants = {
  primary: 'bg-teal text-white hover:bg-teal-dark focus-visible:outline-coral-ink',
  secondary: 'bg-coral-ink text-white hover:bg-teal-dark focus-visible:outline-coral-ink',
  outline:
    'border border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 focus-visible:outline-coral-ink',
  ghost: 'border border-line bg-white text-teal hover:bg-cream focus-visible:outline-coral-ink',
} as const;

export function Button({ variant = 'primary', className, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-2.5 text-base font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function LinkButton({
  href,
  variant = 'primary',
  className,
  children,
  ...props
}: {
  href: string;
  variant?: keyof typeof variants;
  className?: string;
  children: ReactNode;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      href={href}
      className={cn(
        'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-2.5 text-base font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </a>
  );
}
