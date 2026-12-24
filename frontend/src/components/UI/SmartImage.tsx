import { ImgHTMLAttributes, useState } from 'react';
import { assetUrl } from '../../api/client';
import { cn } from '../../lib/cn';

interface SmartImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src?: string;
  fallbackSrc?: string;
}

/**
 * Image with a graceful fallback so CMS content never renders a broken image.
 */
export function SmartImage({
  src,
  fallbackSrc = '/images/placeholder.svg',
  alt = '',
  className,
  ...props
}: SmartImageProps) {
  const [current, setCurrent] = useState(assetUrl(src) || fallbackSrc);

  return (
    <img
      src={current}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => {
        if (current !== fallbackSrc) setCurrent(fallbackSrc);
      }}
      className={cn(className)}
      {...props}
    />
  );
}
