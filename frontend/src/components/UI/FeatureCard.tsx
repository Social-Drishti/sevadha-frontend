import { cn } from '../../lib/cn';

export function FeatureCard({
  title,
  description,
  icon,
  className,
}: {
  title: string;
  description: string;
  icon?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'rounded-lg border border-[#E3E9F2] bg-white p-6 flex flex-col gap-4 hover:border-[#DF5050] transition-colors',
        className
      )}
    >
      {icon && (
        <div className="w-12 h-12 rounded-md bg-[#EEF3FA] flex items-center justify-center flex-shrink-0">{icon}</div>
      )}
      <h3 className="font-display text-xl font-bold">{title}</h3>
      <p className="text-[#4A5870] text-sm leading-relaxed flex-1">{description}</p>
    </div>
  );
}

export default FeatureCard;