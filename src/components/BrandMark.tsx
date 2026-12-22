import { BRAND } from '../data/siteData';

interface BrandMarkProps {
  className?: string;
  alt?: string;
  priority?: boolean;
}

/**
 * Renders the original, unaltered THE HUSTLE MEDIA logo asset directly on dark surfaces.
 * Never recolored, distorted, or recreated.
 */
export function BrandMark({
  className = 'h-10 w-auto',
  alt = `${BRAND.name} logo`,
  priority = false,
}: BrandMarkProps) {
  return (
    <img
      src={BRAND.logoSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      className={`object-contain select-none pointer-events-none ${className}`}
    />
  );
}
