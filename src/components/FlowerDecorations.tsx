/**
 * Decorative SVG elements used throughout the site.
 * Summer vibes: tropical flowers, sun, and ocean waves.
 */

interface DecorationProps {
  /** Additional CSS classes */
  className?: string;
}

/** A tropical flower (plumeria / frangipani style) */
export function FlowerIcon({ className = "" }: DecorationProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="2.5" className="text-sand-400" fill="currentColor" />
      <ellipse cx="12" cy="5.5" rx="3" ry="4.5" opacity="0.85" />
      <ellipse cx="12" cy="18.5" rx="3" ry="4.5" opacity="0.85" />
      <ellipse cx="5.5" cy="12" rx="4.5" ry="3" opacity="0.85" />
      <ellipse cx="18.5" cy="12" rx="4.5" ry="3" opacity="0.85" />
      <ellipse cx="7.3" cy="7.3" rx="3" ry="3.8" transform="rotate(-45 7.3 7.3)" opacity="0.85" />
      <ellipse cx="16.7" cy="16.7" rx="3" ry="3.8" transform="rotate(-45 16.7 16.7)" opacity="0.85" />
      <ellipse cx="16.7" cy="7.3" rx="3" ry="3.8" transform="rotate(45 16.7 7.3)" opacity="0.85" />
      <ellipse cx="7.3" cy="16.7" rx="3" ry="3.8" transform="rotate(45 7.3 16.7)" opacity="0.85" />
    </svg>
  );
}

/** A simple sun icon */
export function SunIcon({ className = "" }: DecorationProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="12" y1="20" x2="12" y2="23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="1" y1="12" x2="4" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="20" y1="12" x2="23" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="4.2" y1="4.2" x2="6.3" y2="6.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="17.7" y1="17.7" x2="19.8" y2="19.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="19.8" y1="4.2" x2="17.7" y2="6.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="6.3" y1="17.7" x2="4.2" y2="19.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** A small wave decoration */
export function WaveIcon({ className = "" }: DecorationProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M0 6 C5 2, 10 2, 15 6 S25 10, 30 6 S35 2, 40 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** A decorative divider with a flower and waves */
export function FlowerDivider({ className = "" }: DecorationProps) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <WaveIcon className="w-10 h-3 text-ocean-200" />
      <FlowerIcon className="w-5 h-5 text-rose-300" />
      <WaveIcon className="w-10 h-3 text-ocean-200" />
    </div>
  );
}

/** Scattered summer decorations for background */
export function FloralBackground({ className = "" }: DecorationProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
      {/* Tropical flowers */}
      <FlowerIcon className="absolute top-10 left-[10%] w-8 h-8 text-rose-200 opacity-50 rotate-12" />
      <FlowerIcon className="absolute top-24 right-[12%] w-6 h-6 text-rose-100 opacity-40 -rotate-12" />
      <FlowerIcon className="absolute bottom-20 left-[18%] w-7 h-7 text-rose-200 opacity-35 rotate-45" />
      {/* Sun accents */}
      <SunIcon className="absolute top-8 right-[8%] w-10 h-10 text-sand-200 opacity-50" />
      <SunIcon className="absolute bottom-12 right-[25%] w-6 h-6 text-sand-100 opacity-40 rotate-12" />
      {/* Ocean waves */}
      <WaveIcon className="absolute bottom-6 left-[5%] w-16 h-4 text-ocean-200 opacity-40" />
      <WaveIcon className="absolute bottom-4 left-[30%] w-20 h-5 text-ocean-100 opacity-30" />
      <WaveIcon className="absolute bottom-8 right-[8%] w-14 h-4 text-ocean-200 opacity-35" />
      {/* Leaves / greenery */}
      <FlowerIcon className="absolute top-1/2 left-[4%] w-5 h-5 text-sage-200 opacity-35 rotate-30" />
      <FlowerIcon className="absolute top-1/3 right-[4%] w-6 h-6 text-sage-100 opacity-30 rotate-60" />
    </div>
  );
}
