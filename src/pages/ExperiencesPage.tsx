import { useMemo, useState } from 'react';
import { ArrowRight, Flame, Landmark, Mountain, Trees } from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';
import { EXPERIENCE_SECTIONS } from '../data/destinationsData';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { SafeImage } from '../components/SafeImage';
import { BackButton } from '../components/BackButton';

interface DisplayCard {
  id: string;
  title: string;
  state: string;
  desc: string;
  cta: string;
  image: string;
  tags: string[];
  route: string;
}

const ANCHORS = [
  { id: 'heritage', label: 'Heritage', Icon: Landmark },
  { id: 'nature', label: 'Nature', Icon: Trees },
  { id: 'adventure', label: 'Adventure', Icon: Mountain },
  { id: 'spirituality', label: 'Spirituality', Icon: Flame },
];

export function ExperiencesPage() {
  const { navigate, destinations, categories } = useAtlas();
  const [selectedTags, setSelectedTags] = useState<Record<string, string>>({});

  const coreCategories = useMemo(
    () => new Set(EXPERIENCE_SECTIONS.map((s) => s.category.toLowerCase())),
    []
  );

  const customSections = useMemo(() => {
    return categories
      .filter((cat) => !coreCategories.has(cat.name.toLowerCase()))
      .map((cat) => ({
        category: cat,
        items: destinations.filter(
          (d) => d.category.toLowerCase() === cat.name.toLowerCase()
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [categories, coreCategories, destinations]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-warm-cream text-on-warm-cream">
      <Navbar variant="solid" activeKey="experiences" />

      <main className="flex-1">
        {/* Editorial Intro + Section Anchors */}
        <section className="w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-20 pt-8 md:pt-12 pb-10 md:pb-12 flex flex-col gap-8">
          <div className="max-w-3xl flex flex-col gap-4">
            <BackButton fallbackTo="/" />
            <span className="font-label text-[12px] font-semibold uppercase tracking-[0.8px] text-violet">
              Curated Ways to Travel
            </span>
            <h1 className="font-display text-[36px] md:text-[48px] font-bold leading-[1.12] tracking-[-0.8px] text-midnight text-balance">
              Experiences Across India
            </h1>
            <p className="font-body text-[16px] md:text-[18px] leading-[28px] md:leading-[30px] text-midnight-muted text-pretty">
              Follow a theme rather than a map—from carved Vijayanagara stone and silent Himalayan passes to monsoon backwaters and dawn river rituals.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {ANCHORS.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollToSection(id)}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-cream-soft border border-cream-border font-label text-[14px] font-semibold text-midnight hover:border-coral hover:text-coral transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apricot"
              >
                <Icon className="w-[17px] h-[17px]" strokeWidth={1.8} aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
        </section>

        {/* Four Core Experience Sections */}
        {EXPERIENCE_SECTIONS.map((section) => {
          const activeTag = selectedTags[section.id] || 'all';

          // Merge static curated cards with any user-added destinations from Admin matching this category
          const staticCards: DisplayCard[] = section.cards.map((c, idx) => ({
            id: `${section.id}-static-${idx}`,
            title: c.title,
            state: c.state,
            desc: c.desc,
            cta: c.cta,
            image: c.image,
            tags: c.tags,
            route: c.route,
          }));

          const existingNames = new Set(staticCards.map((c) => c.title.toLowerCase()));
          const adminExtras: DisplayCard[] = destinations
            .filter(
              (d) =>
                d.category.toLowerCase() === section.category.toLowerCase() &&
                !existingNames.has(d.name.toLowerCase())
            )
            .map((d) => ({
              id: `admin-${d.id}`,
              title: d.name,
              state: d.state,
              desc: d.description,
              cta: 'Explore',
              image: d.image,
              tags: d.tags || [],
              route: d.route || `/state/${d.stateSlug}`,
            }));

          const allCards = [...staticCards, ...adminExtras];
          const filteredCards =
            activeTag === 'all'
              ? allCards
              : allCards.filter((card) => card.tags.includes(activeTag));

          return (
            <section
              key={section.id}
              id={section.id}
              className={`w-full py-14 md:py-20 ${section.bgClass}`}
            >
              <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-20 flex flex-col gap-8">
                {/* Hero Banner */}
                <div className="relative w-full min-h-[280px] md:min-h-[340px] rounded-2xl overflow-hidden border border-cream-border bg-midnight text-on-midnight flex items-end shadow-sm">
                  <SafeImage
                    src={section.bannerImg}
                    alt={section.bannerAlt}
                    className="absolute inset-0 w-full h-full object-cover"
                    fallbackTitle={section.title}
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-midnight/90 via-midnight/50 to-midnight/15"
                    aria-hidden="true"
                  />
                  <div className="relative z-10 p-7 md:p-12 max-w-2xl flex flex-col gap-3">
                    <span
                      className={`inline-block self-start px-3.5 py-1 rounded-full font-label text-[12px] font-semibold uppercase tracking-[0.8px] ${section.badgeClass}`}
                    >
                      {section.kicker}
                    </span>
                    <h2 className="font-display text-[32px] md:text-[48px] font-bold leading-[1.12] tracking-[-0.8px] text-warm-cream">
                      {section.title}
                    </h2>
                    <p className="font-body text-[15px] md:text-[16px] leading-[24px] md:leading-[26px] text-cream-soft text-pretty">
                      {section.subtitle}
                    </p>
                  </div>
                </div>

                {/* Filter Chip Row */}
                <div
                  className="flex flex-wrap items-center gap-2.5"
                  role="group"
                  aria-label={`Filter ${section.category} destinations`}
                >
                  {section.chips.map((chip) => {
                    const isActive = activeTag === chip.key;
                    return (
                      <button
                        key={chip.key}
                        type="button"
                        onClick={() =>
                          setSelectedTags((prev) => ({
                            ...prev,
                            [section.id]: chip.key,
                          }))
                        }
                        className={`px-5 py-2 rounded-full font-label text-[14px] font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apricot ${
                          isActive
                            ? 'bg-midnight text-on-midnight border border-midnight'
                            : 'bg-cream-soft border border-cream-border text-midnight hover:border-coral hover:text-coral'
                        }`}
                      >
                        {chip.label}
                      </button>
                    );
                  })}
                </div>

                {/* Destination Card Grid */}
                {filteredCards.length === 0 ? (
                  <div className="rounded-2xl border border-cream-border bg-warm-cream p-10 text-center flex flex-col items-center gap-3">
                    <p className="font-body text-[15px] text-midnight-muted">
                      No destinations match this filter yet.
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedTags((prev) => ({ ...prev, [section.id]: 'all' }))
                      }
                      className="px-5 py-2 rounded-full bg-coral text-on-coral font-label text-[14px] font-semibold hover:bg-apricot transition-colors cursor-pointer"
                    >
                      Show {section.allLabel}
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
                    {filteredCards.map((card) => (
                      <article
                        key={card.id}
                        className={`h-full rounded-2xl ${section.cardBgClass} border border-cream-border overflow-hidden shadow-sm flex flex-col group`}
                      >
                        <div className="h-56 overflow-hidden">
                          <SafeImage
                            src={card.image}
                            alt={`${card.title}, ${card.state}`}
                            className="w-full h-full object-cover transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                            fallbackTitle={card.title}
                          />
                        </div>
                        <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                          <div className="flex flex-col gap-1.5">
                            <span className="font-label text-[12px] font-semibold uppercase tracking-[0.8px] text-violet">
                              {card.state}
                            </span>
                            <h3 className="font-display text-[22px] font-semibold leading-[28px] text-midnight">
                              {card.title}
                            </h3>
                            <p className="font-body text-[15px] leading-[24px] text-midnight-muted text-pretty">
                              {card.desc}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => navigate(card.route)}
                            className="inline-flex items-center gap-1.5 self-start font-label text-[14px] font-semibold text-midnight hover:text-coral transition-colors duration-200 cursor-pointer"
                          >
                            <span>{card.cta}</span>
                            <ArrowRight className="w-[17px] h-[17px]" aria-hidden="true" />
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </section>
          );
        })}

        {/* Custom Categories Added via Editorial Admin */}
        {customSections.map(({ category, items }) => (
          <section
            key={category.name}
            className="w-full py-14 md:py-20 bg-warm-cream border-t border-cream-border"
          >
            <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-20 flex flex-col gap-8">
              <div className="flex flex-col gap-2">
                <span
                  className={`inline-block self-start px-3.5 py-1 rounded-full font-label text-[12px] font-semibold uppercase tracking-[0.8px] ${category.badgeClass}`}
                >
                  Curated Collection
                </span>
                <h2 className="font-display text-[30px] md:text-[40px] font-bold text-midnight">
                  {category.name}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
                {items.map((item) => (
                  <article
                    key={item.id}
                    className="h-full rounded-2xl bg-cream-soft border border-cream-border overflow-hidden shadow-sm flex flex-col group"
                  >
                    <div className="h-56 overflow-hidden">
                      <SafeImage
                        src={item.image}
                        alt={`${item.name}, ${item.state}`}
                        className="w-full h-full object-cover transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                        fallbackTitle={item.name}
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                      <div className="flex flex-col gap-1.5">
                        <span className="font-label text-[12px] font-semibold uppercase tracking-[0.8px] text-violet">
                          {item.state}
                        </span>
                        <h3 className="font-display text-[22px] font-semibold leading-[28px] text-midnight">
                          {item.name}
                        </h3>
                        <p className="font-body text-[15px] leading-[24px] text-midnight-muted text-pretty">
                          {item.description}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigate(item.route || `/state/${item.stateSlug}`)}
                        className="inline-flex items-center gap-1.5 self-start font-label text-[14px] font-semibold text-midnight hover:text-coral transition-colors duration-200 cursor-pointer"
                      >
                        <span>Explore</span>
                        <ArrowRight className="w-[17px] h-[17px]" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ))}
      </main>

      <Footer />
    </div>
  );
}
