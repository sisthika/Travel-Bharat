import { ArrowLeft } from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';

interface BackButtonProps {
  fallbackTo?: string;
  label?: string;
  surface?: 'light' | 'hero';
  className?: string;
}

export function BackButton({
  fallbackTo = '/',
  label,
  surface = 'light',
  className = '',
}: BackButtonProps) {
  const { canGoBack, goBack } = useAtlas();

  const displayLabel = label ?? (canGoBack ? 'Back' : fallbackTo === '/explore' ? 'Explore India' : 'Back to Home');

  const surfaceClasses =
    surface === 'hero'
      ? 'bg-midnight/65 border border-warm-cream/40 backdrop-blur-sm text-warm-cream hover:bg-coral hover:text-on-coral hover:border-coral'
      : 'bg-cream-soft border border-cream-border text-midnight hover:border-coral hover:text-coral';

  return (
    <button
      type="button"
      onClick={() => goBack(fallbackTo)}
      aria-label={displayLabel}
      className={`inline-flex items-center gap-1.5 self-start px-3.5 py-1.5 rounded-full font-label text-[13px] font-semibold leading-[18px] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apricot whitespace-nowrap ${surfaceClasses} ${className}`}
    >
      <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{displayLabel}</span>
    </button>
  );
}
