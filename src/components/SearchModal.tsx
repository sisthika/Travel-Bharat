import { useState, useEffect, useRef } from 'react';
import { ArrowRight, MapPin, Search, X } from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';
import { ATLAS_STATES } from '../data/atlasData';
import { SafeImage } from './SafeImage';

export function SearchModal() {
  const { searchOpen, closeSearch, navigate, destinations } = useAtlas();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  if (!searchOpen) return null;

  const q = query.trim().toLowerCase();

  const matchingStates = ATLAS_STATES.filter(
    (s) =>
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.capital.toLowerCase().includes(q) ||
      s.region.toLowerCase().includes(q) ||
      s.tagline.toLowerCase().includes(q)
  ).slice(0, q ? 8 : 4);

  const matchingDestinations = destinations
    .filter(
      (d) =>
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.state.toLowerCase().includes(q) ||
        d.city.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q)
    )
    .slice(0, 6);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search TravelBharat Atlas"
      className="fixed inset-0 z-50 bg-midnight/75 backdrop-blur-sm flex items-start justify-center p-4 pt-16 md:pt-24"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeSearch();
      }}
    >
      <div className="w-full max-w-2xl rounded-2xl bg-warm-cream text-midnight border border-cream-border shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-cream-border bg-cream-soft">
          <Search className="w-5 h-5 text-violet shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search states, capitals, regions, or destinations..."
            className="flex-1 min-w-0 bg-transparent border-0 font-body text-[16px] text-midnight placeholder:text-midnight-muted/70 focus:outline-none focus:ring-0"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="p-1.5 rounded-full text-midnight-muted hover:bg-cream-border/60 hover:text-midnight transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 flex flex-col gap-6">
          {/* Matching Destinations */}
          {matchingDestinations.length > 0 && (
            <div className="flex flex-col gap-2.5">
              <h3 className="font-label text-[12px] font-semibold tracking-[0.8px] uppercase text-violet">
                Curated Destinations
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {matchingDestinations.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => navigate(d.route || `/state/${d.stateSlug}`)}
                    className="group flex items-center gap-3 p-2.5 rounded-xl bg-cream-soft border border-cream-border hover:border-coral text-left transition-colors cursor-pointer"
                  >
                    <SafeImage
                      src={d.image}
                      alt={d.name}
                      className="w-12 h-12 rounded-md object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-headline text-[15px] font-semibold text-midnight truncate group-hover:text-coral transition-colors">
                        {d.name}
                      </p>
                      <p className="font-body text-[12px] text-midnight-muted truncate">
                        {d.state} · {d.category}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Matching States & UTs */}
          {matchingStates.length > 0 && (
            <div className="flex flex-col gap-2">
              <h3 className="font-label text-[12px] font-semibold tracking-[0.8px] uppercase text-violet">
                States &amp; Union Territories
              </h3>
              <div className="flex flex-col divide-y divide-cream-border rounded-xl border border-cream-border bg-cream-soft/60 overflow-hidden">
                {matchingStates.map((s) => (
                  <button
                    key={s.slug}
                    type="button"
                    onClick={() => navigate(`/state/${s.slug}`)}
                    className="group flex items-center justify-between gap-3 px-4 py-3 hover:bg-apricot-soft/70 text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <MapPin className="w-4 h-4 text-violet shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="font-headline text-[15px] font-semibold text-midnight truncate">
                          {s.name}
                        </p>
                        <p className="font-body text-[12px] text-midnight-muted truncate">
                          {s.region} India · Capital: {s.capital}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-midnight-muted group-hover:text-coral shrink-0 transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchingStates.length === 0 && matchingDestinations.length === 0 && (
            <div className="py-10 text-center flex flex-col items-center gap-2">
              <p className="font-headline text-[18px] text-midnight">No matches found</p>
              <p className="font-body text-[14px] text-midnight-muted">
                Try searching for a state like Kerala, Tamil Nadu, Ladakh, or a landmark like Hampi.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
