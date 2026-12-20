import { useState, useEffect } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';
import { ATLAS_STATES } from '../data/atlasData';
import { INDIA_MAP_REGIONS, type RegionName } from '../data/indiaPaths';
import { REGION_CARDS } from '../data/destinationsData';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { SafeImage } from '../components/SafeImage';
import { BackButton } from '../components/BackButton';

type TypeFilter = 'All' | 'State' | 'Union Territory';

export function ExploreIndiaPage() {
  const { route, navigate } = useAtlas();
  const [searchQuery, setSearchQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState<'All' | RegionName>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('All');
  const [hoveredStateTitle, setHoveredStateTitle] = useState<string | null>(null);

  useEffect(() => {
    const incoming = route.query.region as RegionName | undefined;
    if (incoming && ['North', 'South', 'East', 'West', 'Central', 'North-East'].includes(incoming)) {
      setRegionFilter(incoming);
    }
  }, [route.query.region]);

  const filteredStates = ATLAS_STATES.filter((state) => {
    const q = searchQuery.trim().toLowerCase();
    const matchName =
      !q ||
      state.name.toLowerCase().includes(q) ||
      state.capital.toLowerCase().includes(q) ||
      state.tagline.toLowerCase().includes(q);
    const matchRegion = regionFilter === 'All' || state.region === regionFilter;
    const matchCat = categoryFilter === 'All' || state.category === categoryFilter;
    const matchType = typeFilter === 'All' || state.type === typeFilter;
    return matchName && matchRegion && matchCat && matchType;
  });

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    regionFilter !== 'All' ||
    categoryFilter !== 'All' ||
    typeFilter !== 'All';

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar variant="solid" activeKey="explore" />

      <main className="flex-1">
        {/* PAGE TITLE & INTRO */}
        <section className="w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-20 pt-8 md:pt-12 pb-8">
          <div className="max-w-3xl flex flex-col gap-3">
            <BackButton fallbackTo="/" className="mb-1" />
            <span className="font-label text-[12px] font-semibold tracking-[0.8px] uppercase text-violet">
              The Interactive Atlas
            </span>
            <h1 className="font-display text-[32px] leading-[38px] md:text-[48px] md:leading-[54px] md:tracking-[-0.8px] font-bold text-midnight text-balance">
              Explore India State by State
            </h1>
            <p className="font-body text-[16px] leading-[26px] md:text-[18px] md:leading-[30px] text-midnight-muted text-pretty">
              Select a region on the map or filter below to discover India&apos;s twenty-eight
              states and eight union territories—each with its own architecture, cuisine, and
              landscape.
            </p>
          </div>
        </section>

        {/* INTERACTIVE INDIA MAP + REGION LEGEND */}
        <section className="w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-20 pb-12">
          <div className="rounded-3xl bg-cream-soft border border-cream-border p-6 md:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Accurate SVG India Map */}
            <div className="lg:col-span-7 flex flex-col items-center justify-center relative">
              <div className="w-full max-w-[500px] relative">
                {hoveredStateTitle && (
                  <div className="hidden sm:inline-flex items-center px-3 py-1 rounded-full bg-midnight text-warm-cream font-label text-[12px] font-semibold shadow-md absolute top-2 left-2 z-10 pointer-events-none">
                    {hoveredStateTitle}
                  </div>
                )}
                <svg
                  viewBox="-15 -15 635 725"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Interactive regional map of India"
                >
                  <circle
                    cx="290"
                    cy="350"
                    r="295"
                    stroke="#E8E2D8"
                    strokeWidth="1.2"
                    strokeDasharray="5 7"
                    fill="none"
                  />
                  {INDIA_MAP_REGIONS.map((group) => {
                    const isSelected = regionFilter === group.region;
                    const isDimmed = regionFilter !== 'All' && !isSelected;
                    return (
                      <g
                        key={group.region}
                        className="map-region"
                        tabIndex={0}
                        role="button"
                        aria-label={`Filter by ${group.region} India`}
                        aria-pressed={isSelected}
                        fill={group.color}
                        stroke="#FFF8EE"
                        strokeWidth={isSelected ? '2.2' : '1.5'}
                        strokeLinejoin="round"
                        style={{ opacity: isDimmed ? 0.3 : 1 }}
                        onClick={() =>
                          setRegionFilter((prev) => (prev === group.region ? 'All' : group.region))
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setRegionFilter((prev) =>
                              prev === group.region ? 'All' : group.region
                            );
                          }
                        }}
                      >
                        {group.paths.map((p) => (
                          <path
                            key={p.id}
                            id={p.id}
                            d={p.d}
                            onMouseEnter={() => setHoveredStateTitle(`${p.title} (${group.region})`)}
                            onMouseLeave={() => setHoveredStateTitle(null)}
                          >
                            <title>{p.title}</title>
                          </path>
                        ))}
                        {group.label && (
                          <text
                            x={group.label.x}
                            y={group.label.y}
                            fill="#FFF8EE"
                            stroke="none"
                            fontFamily="DM Sans, sans-serif"
                            fontSize="13"
                            fontWeight="600"
                            textAnchor="middle"
                            className="pointer-events-none select-none"
                          >
                            {group.label.text}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Region Legend */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-headline text-[24px] md:text-[28px] leading-9 font-semibold text-midnight">
                  Six Cultural Regions
                </h2>
                {regionFilter !== 'All' && (
                  <button
                    type="button"
                    onClick={() => setRegionFilter('All')}
                    className="font-label text-[12px] font-semibold text-violet hover:text-coral underline underline-offset-4 cursor-pointer whitespace-nowrap"
                  >
                    Show All
                  </button>
                )}
              </div>
              <p className="font-body text-[14px] leading-[22px] text-midnight-muted text-pretty">
                Click any region on the map or below to filter the state directory.
              </p>

              <div className="grid grid-cols-1 gap-2.5">
                {REGION_CARDS.map((r) => {
                  const active = regionFilter === r.region;
                  return (
                    <button
                      key={r.region}
                      type="button"
                      onClick={() =>
                        setRegionFilter((prev) => (prev === r.region ? 'All' : r.region))
                      }
                      className={`flex items-center justify-between px-4 py-3.5 rounded-2xl border text-left transition-colors duration-200 cursor-pointer ${
                        active
                          ? 'bg-midnight text-warm-cream border-midnight'
                          : 'bg-warm-cream text-midnight border-cream-border hover:border-coral'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-3.5 h-3.5 rounded-full shrink-0 ${r.dotClass}`} />
                        <span className="font-headline text-[17px] md:text-[18px] font-semibold">
                          {r.region} India
                        </span>
                      </div>
                      <span
                        className={`font-label text-[12px] font-semibold tabular-nums ${
                          active ? 'text-apricot' : 'text-midnight-muted'
                        }`}
                      >
                        {r.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* FILTERS & DIRECTORY */}
        <section
          id="directory"
          className="w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-20 pb-16 md:pb-24 flex flex-col gap-8"
        >
          {/* Filter Toolbar */}
          <div className="rounded-2xl bg-cream-soft border border-cream-border p-4 md:p-5 flex flex-col lg:flex-row lg:items-center gap-4">
            <div className="relative flex-1 min-w-0">
              <Search
                className="w-4 h-4 text-midnight-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search any state, UT, or capital..."
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-warm-cream border border-cream-border font-body text-[14px] text-midnight placeholder:text-midnight-muted focus:border-coral focus:outline-none focus:ring-1 focus:ring-coral"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                aria-label="Filter by region"
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value as 'All' | RegionName)}
                className="px-4 py-2.5 rounded-full bg-warm-cream border border-cream-border font-label text-[13px] font-semibold text-midnight focus:border-coral focus:outline-none cursor-pointer"
              >
                <option value="All">All Regions</option>
                <option value="North">North</option>
                <option value="South">South</option>
                <option value="East">East</option>
                <option value="West">West</option>
                <option value="Central">Central</option>
                <option value="North-East">North-East</option>
              </select>

              <select
                aria-label="Filter by category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-4 py-2.5 rounded-full bg-warm-cream border border-cream-border font-label text-[13px] font-semibold text-midnight focus:border-coral focus:outline-none cursor-pointer"
              >
                <option value="All">All Categories</option>
                <option value="Heritage">Heritage</option>
                <option value="Nature">Nature</option>
                <option value="Adventure">Adventure</option>
                <option value="Spirituality">Spirituality</option>
              </select>

              <div
                className="inline-flex items-center p-1 rounded-full bg-warm-cream border border-cream-border"
                role="group"
                aria-label="Filter by administrative type"
              >
                {(['All', 'State', 'Union Territory'] as TypeFilter[]).map((typeVal) => {
                  const active = typeFilter === typeVal;
                  const label = typeVal === 'Union Territory' ? 'UTs' : typeVal === 'State' ? 'States' : 'All';
                  return (
                    <button
                      key={typeVal}
                      type="button"
                      onClick={() => setTypeFilter(typeVal)}
                      className={`px-3.5 py-1.5 rounded-full font-label text-[13px] font-semibold transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                        active ? 'bg-midnight text-on-midnight' : 'text-midnight hover:text-coral'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Count Row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-body text-[14px] text-midnight-muted tabular-nums">
              Showing <span className="font-semibold text-midnight">{filteredStates.length}</span> of{' '}
              <span className="font-semibold text-midnight">{ATLAS_STATES.length}</span> States &amp;
              Union Territories
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setRegionFilter('All');
                  setCategoryFilter('All');
                  setTypeFilter('All');
                }}
                className="font-label text-[13px] font-semibold text-violet hover:text-coral underline underline-offset-4 cursor-pointer"
              >
                Clear filters
              </button>
            )}
          </div>

          {/* State Directory Grid */}
          {filteredStates.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {filteredStates.map((state) => (
                <article
                  key={state.slug}
                  className="group flex flex-col h-full rounded-2xl bg-cream-soft border border-cream-border overflow-hidden transition-colors duration-200 hover:border-coral"
                >
                  <div className="h-56 overflow-hidden">
                    <SafeImage
                      src={state.heroImg}
                      alt={`${state.name} landscape`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-4 flex-1 justify-between">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2 text-[12px] font-label font-semibold text-midnight-muted">
                        <span className="text-violet">{state.region}</span>
                        <span aria-hidden="true">·</span>
                        <span>{state.type === 'Union Territory' ? 'UT' : 'State'}</span>
                        <span aria-hidden="true">·</span>
                        <span className="ml-auto">{state.category}</span>
                      </div>
                      <h3 className="font-headline text-[22px] leading-7 font-semibold text-midnight">
                        {state.name}
                      </h3>
                      <p className="font-body text-[14px] leading-[22px] text-midnight-muted text-pretty">
                        {state.tagline} Capital: {state.capital}.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate(`/state/${state.slug}`)}
                      className="inline-flex items-center justify-center gap-1.5 self-start px-5 py-2.5 rounded-full bg-coral text-on-coral font-label text-[14px] font-semibold hover:bg-apricot transition-colors duration-200 cursor-pointer"
                    >
                      <span>Explore</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="py-16 rounded-2xl bg-cream-soft border border-cream-border text-center flex flex-col items-center gap-3 px-6">
              <h3 className="font-headline text-[22px] text-midnight">No states match your filters</h3>
              <p className="font-body text-[15px] text-midnight-muted max-w-md">
                Try clearing a filter or searching for another region, state name, or capital city.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setRegionFilter('All');
                  setCategoryFilter('All');
                  setTypeFilter('All');
                }}
                className="mt-2 px-6 py-2.5 rounded-full bg-midnight text-warm-cream font-label text-[14px] font-semibold hover:bg-coral hover:text-on-coral transition-colors cursor-pointer"
              >
                Reset all filters
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
