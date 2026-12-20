export function BrandCompass({ className = 'w-7 h-7 text-apricot' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 4 L20 16 L16 28 L12 16 Z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M4 16 L16 12 L28 16 L16 20 Z" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="16" cy="16" r="2.5" fill="currentColor" />
    </svg>
  );
}

export function KolamBackdrop({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`pointer-events-none select-none ${className}`}
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 4" />
      <circle cx="100" cy="100" r="64" stroke="currentColor" strokeWidth="0.6" />
      <path
        d="M100 12 C125 50, 150 75, 188 100 C150 125, 125 150, 100 188 C75 150, 50 125, 12 100 C50 75, 75 50, 100 12 Z"
        stroke="currentColor"
        strokeWidth="0.7"
      />
      <path
        d="M38 38 C75 55, 125 55, 162 38 C145 75, 145 125, 162 162 C125 145, 75 145, 38 162 C55 125, 55 75, 38 38 Z"
        stroke="currentColor"
        strokeWidth="0.7"
      />
      <circle cx="100" cy="100" r="14" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="100" cy="36" r="2.5" fill="currentColor" />
      <circle cx="164" cy="100" r="2.5" fill="currentColor" />
      <circle cx="100" cy="164" r="2.5" fill="currentColor" />
      <circle cx="36" cy="100" r="2.5" fill="currentColor" />
    </svg>
  );
}

export function MandalaDivider({
  colorClass = 'text-apricot',
  className = '',
}: {
  colorClass?: string;
  className?: string;
}) {
  return (
    <div
      className={`w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-20 flex items-center gap-4 md:gap-6 ${className}`}
      aria-hidden="true"
    >
      <div className="flex-1 h-px bg-cream-border" />
      <svg className={`w-9 h-9 md:w-10 md:h-10 shrink-0 ${colorClass}`} viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="14" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" />
        <path
          d="M20 6 C23 13, 27 17, 34 20 C27 23, 23 27, 20 34 C17 27, 13 23, 6 20 C13 17, 17 13, 20 6 Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle cx="20" cy="20" r="3" fill="currentColor" />
      </svg>
      <div className="flex-1 h-px bg-cream-border" />
    </div>
  );
}
