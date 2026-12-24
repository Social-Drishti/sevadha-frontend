import { AlertCircle, CheckCircle2, Loader2, SearchX } from 'lucide-react';
import { ReactNode } from 'react';
import { cn } from '../../lib/cn';

export function Spinner({ label = 'Loading' }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-16 text-sm text-muted">
      <Loader2 className="h-5 w-5 animate-spin text-[#B93A3C]" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export function Alert({
  tone = 'error',
  children,
  className,
}: {
  tone?: 'error' | 'success' | 'info';
  children: ReactNode;
  className?: string;
}) {
  const styles = {
    error: 'border-[#DF5050]/40 bg-peach text-coral-ink',
    success: 'border-emerald-200 bg-emerald-50 text-emerald-900',
    info: 'border-line bg-cream-deep text-muted',
  } as const;
  const Icon = tone === 'success' ? CheckCircle2 : AlertCircle;
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={cn('flex items-start gap-2 rounded-lg border p-4 text-sm', styles[tone], className)}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-line bg-cream-deep px-6 py-14 text-center">
      <SearchX className="h-8 w-8 text-muted" aria-hidden="true" />
      <h3 className="mt-3 text-base font-semibold text-teal">{title}</h3>
      {description && <p className="mt-1 max-w-md text-sm text-muted">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Badge({
  children,
  tone = 'neutral',
}: {
  children: ReactNode;
  tone?: 'neutral' | 'gold' | 'green' | 'orange';
}) {
  const styles = {
    neutral: 'border-line bg-cream-deep text-muted',
    gold: 'border-[#DF5050]/40 bg-peach text-coral-ink',
    green: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    orange: 'border-[#DF5050]/40 bg-peach text-coral-ink',
  } as const;
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
        styles[tone]
      )}
    >
      {children}
    </span>
  );
}
