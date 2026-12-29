import { restaurantInfo } from '../data/restaurant';

interface MilloWordmarkProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showHindi?: boolean;
  className?: string;
}

/**
 * Typographic wordmark referencing Millo's actual signage ("millo" & "मिलो").
 * Once Millo provides an official standalone logo file, set `restaurantInfo.logoImageSrc`
 * in `src/data/restaurant.ts` and it will render here automatically.
 */
export function MilloWordmark({
  tone = 'dark',
  size = 'md',
  showHindi = true,
  className = '',
}: MilloWordmarkProps) {
  if (restaurantInfo.logoImageSrc) {
    const heightClass =
      size === 'sm' ? 'h-8' : size === 'lg' ? 'h-12' : 'h-9 md:h-10';
    return (
      <img
        src={restaurantInfo.logoImageSrc}
        alt={`${restaurantInfo.name} (${restaurantInfo.hindiName})`}
        className={`${heightClass} w-auto object-contain ${className}`}
      />
    );
  }

  const primaryColor = tone === 'light' ? 'text-[#F8F4EC]' : 'text-[#1C3126]';
  const accentColor = tone === 'light' ? 'text-[#D8B98D]' : 'text-[#8F5137]';
  const dividerColor = tone === 'light' ? 'bg-[#F8F4EC]/30' : 'bg-[#1C3126]/20';

  const enSize =
    size === 'sm'
      ? 'text-[1.45rem] tracking-[0.04em]'
      : size === 'lg'
        ? 'text-[2.15rem] md:text-[2.4rem] tracking-[0.05em]'
        : 'text-[1.75rem] tracking-[0.04em]';

  const hiSize =
    size === 'sm'
      ? 'text-sm'
      : size === 'lg'
        ? 'text-lg'
        : 'text-[0.95rem]';

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <span
        className={`font-serif font-semibold lowercase leading-none ${enSize} ${primaryColor}`}
      >
        millo
      </span>
      {showHindi && (
        <>
          <span className={`h-4 w-px ${dividerColor}`} aria-hidden="true" />
          <span
            className={`font-devanagari font-medium leading-none ${hiSize} ${accentColor}`}
          >
            {restaurantInfo.hindiName}
          </span>
        </>
      )}
    </span>
  );
}
