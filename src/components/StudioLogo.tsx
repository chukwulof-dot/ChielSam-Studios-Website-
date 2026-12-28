import { STUDIO_CONFIG } from '../data/studio';

interface StudioLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Easy-to-replace studio wordmark and monogram.
 * Set `STUDIO_CONFIG.logo.imageUrl` in `src/data/studio.ts` to swap in the
 * official graphic logo across the entire website without changing markup.
 */
export function StudioLogo({ size = 'md', className = '' }: StudioLogoProps) {
  if (STUDIO_CONFIG.logo.imageUrl) {
    const imgHeight = size === 'lg' ? 'h-10' : size === 'sm' ? 'h-6' : 'h-7';
    return (
      <img
        src={STUDIO_CONFIG.logo.imageUrl}
        alt={STUDIO_CONFIG.logo.alt}
        referrerPolicy="no-referrer"
        className={`${imgHeight} w-auto object-contain shrink-0 ${className}`}
      />
    );
  }

  const markSize = size === 'lg' ? 'w-9 h-9' : size === 'sm' ? 'w-6 h-6' : 'w-7 h-7';
  const textSize =
    size === 'lg'
      ? 'text-[1.6rem] tracking-[0.09em]'
      : size === 'sm'
      ? 'text-[1.05rem] tracking-[0.08em]'
      : 'text-[1.25rem] tracking-[0.09em]';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}>
      <svg
        className={`${markSize} shrink-0`}
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
      >
        <rect x="0.75" y="0.75" width="34.5" height="34.5" fill="#101015" stroke="#2C2C37" strokeWidth="1.5" />
        <path d="M9 10H27L24.5 14.5H13.5V21.5H24.5L27 26H9V10Z" fill="#F4F4F6" />
        <rect x="17" y="16" width="10" height="4" fill="#C8102E" />
      </svg>
      <span className={`font-display font-bold leading-none text-[#F4F4F6] ${textSize}`}>
        {STUDIO_CONFIG.shortName} <span className="text-[#A4A4B0] font-semibold">{STUDIO_CONFIG.descriptor}</span>
      </span>
    </span>
  );
}
