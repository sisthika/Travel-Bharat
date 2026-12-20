import { ArrowRight, Flame, Landmark, Mountain, Trees } from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';
import { ATLAS_IMAGES } from '../data/atlasData';
import {
  FEATURED_DESTINATIONS,
  POPULAR_HOME_DESTINATIONS,
  REGION_CARDS,
} from '../data/destinationsData';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { KolamBackdrop, MandalaDivider } from '../components/KolamElements';
import { SafeImage } from '../components/SafeImage';
import { BackButton } from '../components/BackButton';

const EXPERIENCE_TILES = [
  {
    id: 'heritage',
    title: 'Heritage',
    desc: 'Stepwells, Rajput citadels, and centuries-old temple architecture.',
    image: ATLAS_IMAGES.hampi,
    alt: 'Ancient carved granite temple architecture in Hampi',
    icon: Landmark,
  },
  {
    id: 'nature',
    title: 'Nature',
    desc: 'Alpine valleys, mangrove deltas, and monsoon-fed Western Ghats.',
    image: ATLAS_IMAGES.kerala,
    alt: 'Emerald palm-fringed waterways of Kerala',
    icon: Trees,
  },
  {
    id: 'adventure',
    title: 'Adventure',
    desc: 'High-altitude Himalayan passes, desert dunes, and river rapids.',
    image: ATLAS_IMAGES.ladakh,
    alt: 'High-altitude mountain peaks and turquoise lake in Ladakh',
    icon: Mountain,
  },
  {
    id: 'spirituality',
    title: 'Spirituality',
    desc: 'Dawn aarti rituals, sacred sarovars, and quiet monastery courtyards.',
    image: ATLAS_IMAGES.punjab,
    alt: 'Golden Temple reflected in the sacred Amrit Sarovar pool at dawn in Amritsar',
    icon: Flame,
  },
];

export function HomePage() {
  const { navigate, canGoBack } = useAtlas();

  return (
    <div className="min-h-screen flex flex-col">
      {/* HERO + TRANSPARENT NAVIGATION */}
      <section className="relative w-full min-h-[620px] md:min-h-[760px] flex flex-col justify-between overflow-hidden bg-midnight text-on-midnight">
        <SafeImage
          src={ATLAS_IMAGES.taj}
          alt="The Taj Mahal bathed in golden hour light along the Yamuna River"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Sunlit Scrim for Legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-midnight/80 via-midnight/40 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-midnight/65 via-transparent to-midnight/65 md:to-midnight/45"
          aria-hidden="true"
        />

        {/* Subtle Kolam Geometric Pattern */}
        <KolamBackdrop className="absolute -right-12 md:right-0 top-16 md:top-12 w-64 h-64 md:w-[520px] md:h-[520px] text-apricot opacity-15 md:opacity-20" />

        <Navbar variant="transparent" activeKey="home" />

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-20 pb-12 md:pb-16 pt-8 flex flex-col gap-6">
          <div className="max-w-3xl flex flex-col gap-5 md:gap-6">
            {canGoBack && <BackButton surface="hero" fallbackTo="/explore" />}
            <span className="inline-flex items-center self-start px-4 py-1 rounded-full bg-apricot-soft text-on-apricot-soft font-label text-[12px] font-semibold tracking-[0.8px] uppercase shadow-sm">
              The Digital Atlas of India
            </span>
            <h1 className="font-display text-[32px] leading-[38px] tracking-[-0.5px] md:text-[56px] md:leading-[62px] lg:text-[64px] lg:leading-[70px] lg:tracking-[-1.2px] font-bold text-warm-cream text-balance">
              India is not just a destination. It&apos;s a thousand stories.
            </h1>
            <p className="font-body text-[16px] leading-[26px] md:text-[18px] md:leading-[30px] text-warm-cream/95 max-w-2xl text-pretty">
              TravelBharat is an editorial atlas across twenty-eight states and eight union
              territories—guiding you through living heritage, sacred rivers, and quiet landscapes.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 md:gap-4 pt-1">
              <button
                type="button"
                onClick={() => navigate('/explore')}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-coral text-on-coral font-label text-[14px] font-semibold tracking-[0.3px] transition-colors duration-200 hover:bg-apricot focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apricot cursor-pointer whitespace-nowrap"
              >
                Explore India
              </button>
              <button
                type="button"
                onClick={() => navigate('/destination/hampi')}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full border border-warm-cream text-warm-cream bg-warm-cream/15 backdrop-blur-sm font-label text-[14px] font-semibold tracking-[0.3px] transition-colors duration-200 hover:bg-warm-cream hover:text-midnight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apricot cursor-pointer whitespace-nowrap"
              >
                Discover Destinations
              </button>
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1">
        {/* SECTION 1: INTRODUCTION */}
        <section
          id="introduction"
          className="w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-20 py-14 md:py-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-5 md:gap-6">
              <span className="font-label text-[12px] font-semibold tracking-[0.8px] uppercase text-violet">
                State by State Discovery
              </span>
              <h2 className="font-headline text-[30px] leading-[36px] md:text-[48px] md:leading-[54px] md:tracking-[-0.8px] font-bold text-midnight text-balance">
                A living tapestry woven from stone, monsoon, and memory.
              </h2>
              <p className="font-body text-[16px] leading-[26px] md:text-[18px] md:leading-[30px] text-midnight-muted text-pretty">
                Cross any state border in India and the script on the milestone changes, the spice
                in the morning tea shifts, and the stone beneath your feet tells an older story.
              </p>
              <p className="font-body text-[15px] md:text-[16px] leading-[26px] text-midnight-muted text-pretty">
                From high-altitude Ladakhi monasteries to misty bamboo bridges in Meghalaya,
                TravelBharat maps every region with editorial depth and quiet respect for local
                craft.
              </p>
              <div className="pt-3 flex flex-wrap items-center gap-8 border-t border-cream-border">
                <div className="flex flex-col gap-0.5 pt-3">
                  <span className="font-display text-[32px] md:text-[36px] leading-[44px] font-semibold text-violet tabular-nums">
                    28
                  </span>
                  <span className="font-label text-[12px] font-semibold tracking-[0.8px] text-midnight-muted uppercase">
                    States
                  </span>
                </div>
                <div className="flex flex-col gap-0.5 pt-3">
                  <span className="font-display text-[32px] md:text-[36px] leading-[44px] font-semibold text-midnight tabular-nums">
                    8
                  </span>
                  <span className="font-label text-[12px] font-semibold tracking-[0.8px] text-midnight-muted uppercase">
                    Union Territories
                  </span>
                </div>
                <div className="flex flex-col gap-0.5 pt-3">
                  <span className="font-display text-[32px] md:text-[36px] leading-[44px] font-semibold text-violet tabular-nums">
                    6
                  </span>
                  <span className="font-label text-[12px] font-semibold tracking-[0.8px] text-midnight-muted uppercase">
                    Cultural Regions
                  </span>
                </div>
              </div>
            </div>

            {/* Layered Arch-Masked Photos */}
            <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end min-h-[340px] md:min-h-[480px]">
              <div
                className="hidden md:block absolute right-8 top-4 w-72 h-[420px] rounded-t-full rounded-b-2xl border border-apricot/60 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative z-10 w-52 h-72 sm:w-64 sm:h-[360px] md:w-72 md:h-[420px] rounded-t-full rounded-b-2xl overflow-hidden border border-cream-border shadow-md bg-cream-soft">
                <SafeImage
                  src={ATLAS_IMAGES.jharokha}
                  alt="Carved sandstone jharokha archways in Rajasthan"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="relative z-20 -ml-14 md:-ml-24 mt-16 md:mt-28 w-40 h-56 sm:w-52 sm:h-72 md:w-60 md:h-80 rounded-t-full rounded-b-2xl overflow-hidden border-4 border-warm-cream shadow-lg bg-cream-soft">
                <SafeImage
                  src={ATLAS_IMAGES.kerala}
                  alt="Serene emerald backwaters and lush palms in Kerala"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </section>

        <MandalaDivider colorClass="text-apricot" />

        {/* SECTION 2: EXPLORE INDIA BY REGION */}
        <section id="regions" className="w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-20 py-14 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-8 md:mb-12">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="font-label text-[12px] font-semibold tracking-[0.8px] uppercase text-violet">
                Regional Atlas
              </span>
              <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[44px] md:tracking-[-0.4px] font-semibold text-midnight text-balance">
                Explore India by Region
              </h2>
            </div>
            <p className="font-body text-[15px] md:text-[16px] leading-[26px] text-midnight-muted max-w-md text-pretty">
              Six distinct geographies, from the snowbound Karakoram passes to the tropical
              backwaters of the Malabar coast.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 items-stretch">
            {REGION_CARDS.map((card) => (
              <button
                key={card.region}
                type="button"
                onClick={() => navigate(`/explore?region=${encodeURIComponent(card.region)}`)}
                className="group flex flex-row md:flex-col items-center md:items-stretch h-full rounded-2xl bg-cream-soft border border-cream-border overflow-hidden transition-colors duration-200 hover:border-coral text-left p-2 md:p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apricot cursor-pointer"
              >
                <div className="w-24 h-20 md:w-full md:h-56 rounded-lg md:rounded-none overflow-hidden shrink-0">
                  <SafeImage
                    src={card.image}
                    alt={card.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex-1 px-4 py-1 md:p-6 flex items-center justify-between gap-4">
                  <div className="flex flex-col gap-0.5 md:gap-1">
                    <h3 className="font-headline text-[19px] md:text-[22px] leading-7 font-semibold text-midnight group-hover:text-coral transition-colors duration-200">
                      {card.region}
                    </h3>
                    <p className="font-body text-[14px] leading-[22px] text-midnight-muted tabular-nums">
                      {card.subtitle}
                    </p>
                  </div>
                  <ArrowRight
                    className="w-5 h-5 text-midnight group-hover:text-coral group-hover:translate-x-0.5 transition-all duration-200 shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* SECTION 3: FEATURED DESTINATIONS (6 Tall Arch Cards) */}
        <section
          id="featured"
          className="w-full bg-cream-soft border-y border-cream-border py-14 md:py-24"
        >
          <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-8 md:mb-12">
              <div className="flex flex-col gap-2">
                <span className="font-label text-[12px] font-semibold tracking-[0.8px] uppercase text-violet">
                  Curated Icons
                </span>
                <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[44px] md:tracking-[-0.4px] font-semibold text-midnight text-balance">
                  Featured Destinations
                </h2>
              </div>
              <p className="font-body text-[15px] md:text-[16px] leading-[26px] text-midnight-muted max-w-md text-pretty">
                Timeless monuments, living bridges, and sacred waters framed in classical jharokha
                arches.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 items-stretch">
              {FEATURED_DESTINATIONS.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => navigate(item.route)}
                  className="group flex flex-col gap-3 md:gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apricot rounded-xl cursor-pointer"
                >
                  <div className="relative h-56 sm:h-64 md:h-72 w-full rounded-t-full rounded-b-md overflow-hidden border border-cream-border bg-midnight">
                    <SafeImage
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span
                      className={`inline-block self-start px-2.5 py-0.5 rounded-full font-label text-[11px] font-semibold tracking-[0.6px] ${item.badgeClass}`}
                    >
                      {item.category}
                    </span>
                    <h3 className="font-headline text-[17px] md:text-[18px] leading-6 font-semibold text-midnight group-hover:text-coral transition-colors duration-200">
                      {item.title}
                    </h3>
                    <p className="font-body text-[13px] md:text-[14px] leading-5 text-midnight-muted">
                      {item.state}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: FOUR CATEGORY TILES */}
        <section
          id="experiences"
          className="w-full bg-apricot-soft text-midnight border-b border-cream-border py-14 md:py-24"
        >
          <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-20">
            <div className="flex flex-col gap-2 max-w-2xl mb-8 md:mb-12">
              <span className="font-label text-[12px] font-semibold tracking-[0.8px] uppercase text-violet">
                Ways to Travel
              </span>
              <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[44px] md:tracking-[-0.4px] font-semibold text-midnight text-balance">
                Choose your rhythm across the subcontinent.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 items-stretch">
              {EXPERIENCE_TILES.map((tile) => {
                const Icon = tile.icon;
                return (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={() => navigate('/experiences', { sectionId: tile.id })}
                    className="group flex flex-col h-full rounded-2xl bg-warm-cream border border-cream-border shadow-sm overflow-hidden text-left transition-colors duration-200 hover:border-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apricot cursor-pointer"
                  >
                    <div className="h-48 overflow-hidden w-full">
                      <SafeImage
                        src={tile.image}
                        alt={tile.alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6 flex flex-col gap-2.5 flex-1">
                      <Icon className="w-6 h-6 text-violet" strokeWidth={1.75} aria-hidden="true" />
                      <h3 className="font-headline text-[22px] leading-7 font-semibold text-midnight group-hover:text-coral transition-colors duration-200">
                        {tile.title}
                      </h3>
                      <p className="font-body text-[14px] leading-[22px] text-midnight-muted text-pretty">
                        {tile.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 5: POPULAR DESTINATIONS */}
        <section id="popular" className="w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-20 py-14 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-8 md:mb-12">
            <div className="flex flex-col gap-2">
              <span className="font-label text-[12px] font-semibold tracking-[0.8px] uppercase text-violet">
                Editor&apos;s Picks
              </span>
              <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[44px] md:tracking-[-0.4px] font-semibold text-midnight text-balance">
                Popular Destinations
              </h2>
            </div>
            <p className="font-body text-[15px] md:text-[16px] leading-[26px] text-midnight-muted max-w-md text-pretty">
              Beloved cities and coastal retreats where craft, cuisine, and landscape meet.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {POPULAR_HOME_DESTINATIONS.map((dest) => (
              <article
                key={dest.title}
                className="group flex flex-col h-full rounded-2xl bg-cream-soft border border-cream-border overflow-hidden transition-colors duration-200 hover:border-coral"
              >
                <div className="h-56 overflow-hidden">
                  <SafeImage
                    src={dest.image}
                    alt={dest.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col gap-4 flex-1 justify-between">
                  <div className="flex flex-col gap-1.5">
                    <span
                      className={`inline-block self-start px-3 py-0.5 rounded-full font-label text-[12px] font-semibold ${dest.badgeClass}`}
                    >
                      {dest.category}
                    </span>
                    <h3 className="font-headline text-[22px] leading-7 font-semibold text-midnight">
                      {dest.title}
                    </h3>
                    <p className="font-body text-[14px] leading-[22px] text-midnight-muted">
                      {dest.state}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-cream-border">
                    <button
                      type="button"
                      onClick={() => navigate(dest.route)}
                      className="inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-midnight group-hover:text-coral transition-colors duration-200 cursor-pointer"
                    >
                      <span>Explore</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <MandalaDivider colorClass="text-raspberry" />

        {/* SECTION 6: A VISUAL JOURNEY THROUGH INDIAN CULTURE */}
        <section id="culture" className="w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-20 py-14 md:py-24">
          <div className="flex flex-col gap-2 max-w-2xl mb-8 md:mb-12">
            <span className="font-label text-[12px] font-semibold tracking-[0.8px] uppercase text-violet">
              Living Traditions
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[44px] md:tracking-[-0.4px] font-semibold text-midnight text-balance">
              A Visual Journey Through Indian Culture
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <figure className="md:col-span-4 flex flex-col gap-3">
              <div className="h-[360px] md:h-[420px] rounded-t-full rounded-b-2xl overflow-hidden border border-cream-border">
                <SafeImage
                  src={ATLAS_IMAGES.meenakshi}
                  alt="Towering sculpted gopurams and twilight temple ritual in Madurai"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <figcaption className="font-body text-[14px] leading-[22px] text-midnight-muted">
                Twilight temple courtyards across South India, alive with brass lamps and Carnatic
                song.
              </figcaption>
            </figure>

            <div className="md:col-span-4 flex flex-col gap-6 md:pt-12">
              <figure className="flex flex-col gap-3">
                <div className="h-60 md:h-64 rounded-2xl overflow-hidden border border-cream-border">
                  <SafeImage
                    src={ATLAS_IMAGES.kerala}
                    alt="Traditional wooden houseboat navigating Kerala waterways"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <figcaption className="font-body text-[14px] leading-[22px] text-midnight-muted">
                  Quiet wooden kettuvallams gliding through emerald spice-coast backwaters.
                </figcaption>
              </figure>

              <figure className="flex flex-col gap-3">
                <div className="h-56 rounded-2xl overflow-hidden border border-cream-border">
                  <SafeImage
                    src={ATLAS_IMAGES.hampi}
                    alt="Stone chariot and carved granite colonnade in Hampi"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <figcaption className="font-body text-[14px] leading-[22px] text-midnight-muted">
                  Carved granite mandapas preserving six centuries of Deccan artistry.
                </figcaption>
              </figure>
            </div>

            <figure className="md:col-span-4 flex flex-col gap-3 md:pt-8">
              <div className="h-80 md:h-96 rounded-2xl overflow-hidden border border-cream-border">
                <SafeImage
                  src={ATLAS_IMAGES.jharokha}
                  alt="Sandstone lattice jharokha overlooking terracotta Jaipur rooftops"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <figcaption className="font-body text-[14px] leading-[22px] text-midnight-muted">
                Sandstone latticework and hand-carved arches framing the Pink City at dusk.
              </figcaption>
            </figure>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
