import { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';
import { BrandCompass } from './KolamElements';

interface NavbarProps {
  variant?: 'transparent' | 'solid';
  activeKey: 'home' | 'explore' | 'destinations' | 'experiences' | 'about';
}

const NAV_ITEMS: { key: NavbarProps['activeKey']; label: string; to: string }[] = [
  { key: 'home', label: 'Home', to: '/' },
  { key: 'explore', label: 'Explore India', to: '/explore' },
  { key: 'destinations', label: 'Destinations', to: '/destination/hampi' },
  { key: 'experiences', label: 'Experiences', to: '/experiences' },
  { key: 'about', label: 'About', to: '/about' },
];

export function Navbar({ variant = 'solid', activeKey }: NavbarProps) {
  const { navigate, openSearch } = useAtlas();
  const [mobileOpen, setMobileOpen] = useState(false);

  const wrapperClass =
    variant === 'transparent'
      ? 'relative z-20 w-full'
      : 'relative z-20 w-full bg-midnight text-on-midnight border-b border-apricot/20';

  return (
    <header className={wrapperClass}>
      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-20 py-4 md:py-6 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            navigate('/');
          }}
          className="flex items-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apricot rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
        >
          <BrandCompass className="w-6 h-6 md:w-7 md:h-7 text-apricot transition-transform duration-200 group-hover:rotate-45" />
          <span className="font-display text-[20px] md:text-[22px] font-semibold leading-7 text-warm-cream">
            TravelBharat
          </span>
        </button>

        {/* Zone 2: Primary navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 lg:gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = item.key === activeKey;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => navigate(item.to)}
                className={`font-body text-[14px] font-semibold leading-[18px] tracking-[0.3px] text-warm-cream pb-1 border-b-2 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apricot rounded-t-sm ${
                  isActive
                    ? 'border-apricot text-warm-cream'
                    : 'border-transparent hover:border-apricot hover:text-apricot'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Search button (+ mobile menu toggle) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search destinations"
            className={`inline-flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-full border text-warm-cream transition-colors duration-200 hover:bg-coral hover:text-on-coral hover:border-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apricot cursor-pointer ${
              variant === 'transparent'
                ? 'border-warm-cream/60 bg-warm-cream/15 backdrop-blur-sm'
                : 'border-warm-cream/40 bg-midnight/40'
            }`}
          >
            <Search className="w-[18px] h-[18px] md:w-5 md:h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-warm-cream/50 bg-warm-cream/15 text-warm-cream hover:bg-coral hover:text-on-coral hover:border-coral transition-colors duration-200 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden mx-5 mb-4 p-4 rounded-2xl bg-midnight border border-apricot/40 flex flex-col gap-3 shadow-lg"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.key === activeKey;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  navigate(item.to);
                }}
                className={`text-left py-2 px-2 rounded-md font-body text-[15px] font-semibold transition-colors duration-200 cursor-pointer ${
                  isActive ? 'text-apricot bg-warm-cream/10' : 'text-warm-cream hover:text-apricot'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-2 border-t border-warm-cream/15">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                navigate('/admin');
              }}
              className="text-left py-1.5 px-2 font-body text-[13px] font-medium text-cream-soft hover:text-coral transition-colors cursor-pointer"
            >
              Editorial Admin
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
