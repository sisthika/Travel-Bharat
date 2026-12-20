import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Car,
  CloudRain,
  Plane,
  Snowflake,
  Sun,
  TrainFront,
} from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';
import { ATLAS_STATES, STATES_BY_SLUG } from '../data/atlasData';
import { STATE_SVG_PATHS } from '../data/indiaPaths';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { SafeImage } from '../components/SafeImage';
import { BackButton } from '../components/BackButton';

export function StateGuidePage({ slug }: { slug: string }) {
  const { navigate } = useAtlas();
  const state = STATES_BY_SLUG[slug] || STATES_BY_SLUG['tamil-nadu'];
  const pathRef = useRef<SVGPathElement>(null);
  const [viewBox, setViewBox] = useState('155 535 145 168');

  const pathD = STATE_SVG_PATHS[state.svgId] || STATE_SVG_PATHS['IN-TN'];
  const isTamilNadu = state.slug === 'tamil-nadu';

  useEffect(() => {
    if (isTamilNadu) {
      setViewBox('155 535 145 168');
      return;
    }
    const raf = window.requestAnimationFrame(() => {
      if (pathRef.current) {
        try {
          const bbox = pathRef.current.getBBox();
          if (bbox.width > 0 && bbox.height > 0) {
            const pad = Math.max(bbox.width, bbox.height) * 0.16;
            setViewBox(
              `${bbox.x - pad} ${bbox.y - pad} ${bbox.width + pad * 2} ${bbox.height + pad * 2}`
            );
          }
        } catch {
          setViewBox('0 0 610 700');
        }
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, [state.svgId, isTamilNadu]);

  const statesGroup = ATLAS_STATES.filter((s) => s.type === 'State');
  const utsGroup = ATLAS_STATES.filter((s) => s.type === 'Union Territory');

  const relatedStates = state.related
    .map((rSlug) => STATES_BY_SLUG[rSlug])
    .filter(Boolean)
    .slice(0, 3);

  const badgeColors = [
    'bg-raspberry-soft text-on-raspberry-soft',
    'bg-apricot-soft text-on-apricot-soft',
    'bg-violet-soft text-on-violet-soft',
  ];

  const experiencePillars = [
    {
      label: 'Heritage',
      title: isTamilNadu
        ? 'Great Living Chola Temples'
        : `Living Heritage of ${state.name}`,
      desc: isTamilNadu
        ? 'Explore Thanjavur, Gangaikonda Cholapuram, and Darasuram—masterworks of granite engineering and bronze sculpture.'
        : `Discover historic architecture, local craft traditions, and enduring monuments anchored around ${state.capital}.`,
      img: state.destinations[0]?.img || state.heroImg,
    },
    {
      label: 'Nature & Wildlife',
      title: isTamilNadu
        ? 'Mudumalai & Anamalai Reserves'
        : `Natural Landscapes of ${state.name}`,
      desc: isTamilNadu
        ? 'Track wild Asian elephants through bamboo forests and mist-draped shola grasslands of the Nilgiri Biosphere.'
        : `Explore waterways, hills, and protected ecosystems across the ${state.region} Indian landscape.`,
      img: state.destinations[1]?.img || state.heroImg,
    },
    {
      label: 'Adventure',
      title: isTamilNadu
        ? 'Kodaikanal & Yelagiri Trails'
        : `Trails & Routes in ${state.region} India`,
      desc: isTamilNadu
        ? 'Hike ridge trails across the Palani Hills, cycle hairpins in Yercaud, or kitesurf the warm winds of Rameswaram.'
        : `Scenic hill roads, trekking paths, and seasonal outdoor escapes radiating from ${state.cities[1]?.name || state.capital}.`,
      img: state.destinations[2]?.img || state.heroImg,
    },
    {
      label: 'Religious & Spiritual',
      title: isTamilNadu
        ? 'Sacred Temple Corridors'
        : `Sacred Traditions of ${state.name}`,
      desc: isTamilNadu
        ? 'Walk the sacred shrines of Rameswaram, Srirangam, Chidambaram, and Arunachala in Tiruvannamalai.'
        : `Quiet courtyards, dawn rituals, and centuries-old pilgrimage centers weaving devotion into daily life.`,
      img: state.cities[1]?.img || state.heroImg,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* FULL-WIDTH CINEMATIC HERO */}
      <section className="relative w-full min-h-[560px] md:min-h-[680px] flex flex-col justify-between overflow-hidden bg-midnight text-on-midnight">
        <SafeImage
          src={state.heroImg}
          alt={`${state.name} landscape and heritage`}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-midnight/80 via-midnight/40 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-midnight/65 via-transparent to-midnight/65"
          aria-hidden="true"
        />

        <Navbar variant="transparent" activeKey="destinations" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-20 pb-12 md:pb-16 pt-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <BackButton surface="hero" fallbackTo="/explore" />
              <span className="inline-flex items-center self-start px-4 py-1.5 rounded-full bg-apricot-soft text-on-apricot-soft font-label text-[12px] font-semibold tracking-[0.8px] uppercase shadow-sm">
                {state.region} India · {state.type === 'Union Territory' ? 'UT Guide' : 'State Guide'}
              </span>
            </div>

            <label className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-midnight/80 border border-warm-cream/40 backdrop-blur-sm text-warm-cream">
              <span className="font-label text-[11px] font-semibold tracking-[0.8px] uppercase text-apricot whitespace-nowrap">
                Atlas (36):
              </span>
              <select
                aria-label="Switch State or Union Territory"
                value={state.slug}
                onChange={(e) => navigate(`/state/${e.target.value}`)}
                className="bg-transparent border-0 text-warm-cream font-body text-[13px] font-semibold pr-2 py-0 focus:outline-none focus:ring-0 cursor-pointer max-w-[180px] sm:max-w-none"
              >
                <optgroup label="States (28)" className="text-midnight bg-warm-cream">
                  {statesGroup.map((s) => (
                    <option key={s.slug} value={s.slug} className="text-midnight bg-warm-cream">
                      {s.name} ({s.region})
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Union Territories (8)" className="text-midnight bg-warm-cream">
                  {utsGroup.map((s) => (
                    <option key={s.slug} value={s.slug} className="text-midnight bg-warm-cream">
                      {s.name} ({s.region})
                    </option>
                  ))}
                </optgroup>
              </select>
            </label>
          </div>

          <h1 className="font-display text-[36px] leading-[42px] md:text-[64px] md:leading-[70px] md:tracking-[-1.2px] font-bold text-warm-cream text-balance">
            {state.name}
          </h1>
          <p className="font-body text-[16px] leading-[26px] md:text-[18px] md:leading-[30px] text-warm-cream/95 max-w-2xl text-pretty">
            {state.tagline}. Capital: {state.capital}.
          </p>
        </div>
      </section>

      <main className="flex-1">
        {/* CULTURAL OVERVIEW */}
        <section
          id="overview"
          className="w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-20 py-14 md:py-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <span className="font-label text-[12px] font-semibold tracking-[0.8px] uppercase text-violet">
                Cultural Overview
              </span>
              <h2 className="font-headline text-[28px] leading-[34px] md:text-[48px] md:leading-[54px] md:tracking-[-0.8px] font-bold text-midnight text-balance">
                {state.overviewHead}
              </h2>
              <p className="font-body text-[16px] leading-[26px] md:text-[18px] md:leading-[30px] text-midnight-muted text-pretty">
                {state.overview}
              </p>
              <p className="font-body text-[15px] md:text-[16px] leading-[26px] text-midnight-muted text-pretty">
                From its administrative heart in {state.capital} to its quieter coastal, highland,
                and temple towns, {state.name} offers an unmistakable sense of place shaped by
                climate, craft, and memory.
              </p>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-xs sm:w-80 h-[360px] md:h-[420px] rounded-t-full rounded-b-2xl overflow-hidden border border-cream-border shadow-md">
                <SafeImage
                  src={state.cities[0]?.img || state.heroImg}
                  alt={`Cultural portrait of ${state.name}`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* FAMOUS CITIES */}
        <section className="w-full bg-cream-soft border-y border-cream-border py-14 md:py-24">
          <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-20">
            <div className="flex flex-col gap-2 mb-8 md:mb-12">
              <span className="font-label text-[12px] font-semibold tracking-[0.8px] uppercase text-violet">
                Urban Anchors
              </span>
              <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[44px] font-semibold text-midnight">
                Famous Cities
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 items-stretch">
              {state.cities.map((city) => (
                <article
                  key={city.name}
                  className="group flex flex-row md:flex-col h-full rounded-2xl bg-warm-cream border border-cream-border overflow-hidden hover:border-coral transition-colors duration-200 p-2 md:p-0 items-center md:items-stretch"
                >
                  <div className="w-24 h-24 md:w-full md:h-52 rounded-lg md:rounded-none overflow-hidden shrink-0">
                    <SafeImage
                      src={city.img}
                      alt={`${city.name}, ${state.name}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-4 py-1 md:p-6 flex flex-col gap-1">
                    <h3 className="font-headline text-[19px] md:text-[22px] leading-7 font-semibold text-midnight">
                      {city.name}
                    </h3>
                    <p className="font-body text-[14px] leading-[22px] text-midnight-muted">
                      {city.desc}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* POPULAR DESTINATIONS */}
        <section
          id="popular"
          className="w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-20 py-14 md:py-24"
        >
          <div className="flex flex-col gap-2 mb-8 md:mb-12">
            <span className="font-label text-[12px] font-semibold tracking-[0.8px] uppercase text-violet">
              Must-Visit
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[44px] font-semibold text-midnight">
              Popular Destinations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {state.destinations.map((dest, idx) => (
              <article
                key={dest.name}
                className="group flex flex-col h-full rounded-2xl bg-cream-soft border border-cream-border overflow-hidden hover:border-coral transition-colors duration-200"
              >
                <div className="h-56 overflow-hidden">
                  <SafeImage
                    src={dest.img}
                    alt={dest.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col gap-2 flex-1">
                  <span
                    className={`inline-block self-start px-3 py-0.5 rounded-full font-label text-[12px] font-semibold ${
                      badgeColors[idx % badgeColors.length]
                    }`}
                  >
                    {dest.tag}
                  </span>
                  <h3 className="font-headline text-[22px] leading-7 font-semibold text-midnight">
                    {dest.name}
                  </h3>
                  <p className="font-body text-[14px] leading-[22px] text-midnight-muted">
                    {dest.desc}
                  </p>
                  {state.slug === 'karnataka' && dest.name.toLowerCase().includes('hampi') && (
                    <button
                      type="button"
                      onClick={() => navigate('/destination/hampi')}
                      className="mt-auto pt-3 inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-violet hover:text-coral transition-colors cursor-pointer w-fit"
                    >
                      <span>Open Hampi Guide</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* FOUR PILLARS */}
        <section
          id="experiences"
          className="w-full bg-apricot-soft text-midnight border-y border-cream-border py-14 md:py-24"
        >
          <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-20 flex flex-col gap-10">
            <div className="flex flex-col gap-2">
              <span className="font-label text-[12px] font-semibold tracking-[0.8px] uppercase text-violet">
                Explore by Theme
              </span>
              <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[44px] font-semibold text-midnight">
                Experiences Across {state.name}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {experiencePillars.map((pillar) => (
                <div
                  key={pillar.label}
                  className="rounded-2xl bg-warm-cream border border-cream-border shadow-sm overflow-hidden grid grid-cols-1 sm:grid-cols-12"
                >
                  <div className="sm:col-span-5 h-48 sm:h-full min-h-[190px]">
                    <SafeImage
                      src={pillar.img}
                      alt={pillar.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="sm:col-span-7 p-6 flex flex-col gap-2 justify-center">
                    <span className="font-label text-[12px] font-semibold tracking-[0.8px] uppercase text-violet">
                      {pillar.label}
                    </span>
                    <h3 className="font-headline text-[21px] leading-7 font-semibold text-midnight">
                      {pillar.title}
                    </h3>
                    <p className="font-body text-[14px] leading-[22px] text-midnight-muted">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BEST TIME TO VISIT STRIP */}
        <section className="w-full bg-cream-soft border-b border-cream-border py-10 md:py-12">
          <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-20 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col gap-1">
              <span className="font-label text-[12px] font-semibold tracking-[0.8px] uppercase text-violet">
                Seasonal Guide
              </span>
              <h2 className="font-headline text-[26px] md:text-[28px] leading-9 font-semibold text-midnight">
                Best Time to Visit
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1 max-w-3xl">
              <div className="p-4 rounded-2xl bg-warm-cream border border-cream-border flex items-center gap-3">
                <Snowflake className="w-6 h-6 text-violet shrink-0" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-headline text-[17px] font-semibold text-midnight tabular-nums">
                    {state.bestTime}
                  </span>
                  <span className="font-body text-[13px] text-midnight-muted">
                    Primary travel window
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-warm-cream border border-cream-border flex items-center gap-3">
                <Sun className="w-6 h-6 text-midnight shrink-0" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-headline text-[17px] font-semibold text-midnight tabular-nums">
                    Apr – Jun
                  </span>
                  <span className="font-body text-[13px] text-midnight-muted">
                    Ideal for highland escapes
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-warm-cream border border-cream-border flex items-center gap-3">
                <CloudRain className="w-6 h-6 text-violet shrink-0" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-headline text-[17px] font-semibold text-midnight tabular-nums">
                    Jul – Oct
                  </span>
                  <span className="font-body text-[13px] text-midnight-muted">
                    Lush monsoon greenery
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PHOTO GALLERY GRID */}
        <section className="w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-20 py-14 md:py-24">
          <div className="flex flex-col gap-2 mb-8 md:mb-12">
            <span className="font-label text-[12px] font-semibold tracking-[0.8px] uppercase text-violet">
              Visual Essay
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[44px] font-semibold text-midnight">
              {state.name} in Frames
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-6 h-64 md:h-72 rounded-2xl overflow-hidden border border-cream-border">
              <SafeImage
                src={state.heroImg}
                alt={`${state.name} hero frame`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-3 h-56 md:h-72 rounded-2xl overflow-hidden border border-cream-border">
              <SafeImage
                src={state.cities[0]?.img || state.heroImg}
                alt={state.cities[0]?.name || state.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-3 h-56 md:h-72 rounded-2xl overflow-hidden border border-cream-border">
              <SafeImage
                src={state.destinations[0]?.img || state.heroImg}
                alt={state.destinations[0]?.name || state.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-4 h-56 md:h-64 rounded-2xl overflow-hidden border border-cream-border">
              <SafeImage
                src={state.destinations[1]?.img || state.heroImg}
                alt={state.destinations[1]?.name || state.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-4 h-56 md:h-64 rounded-2xl overflow-hidden border border-cream-border">
              <SafeImage
                src={state.destinations[2]?.img || state.heroImg}
                alt={state.destinations[2]?.name || state.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-4 h-56 md:h-64 rounded-2xl overflow-hidden border border-cream-border">
              <SafeImage
                src={state.cities[2]?.img || state.heroImg}
                alt={state.cities[2]?.name || state.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* MAP & DIRECTIONS CARD */}
        <section className="w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-20 pb-14 md:pb-24">
          <div className="rounded-3xl bg-cream-soft border border-cream-border p-6 md:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex items-center justify-center bg-warm-cream rounded-2xl border border-cream-border p-6">
              <svg
                viewBox={viewBox}
                className="w-60 h-60 max-w-full"
                role="img"
                aria-label={`Map outline of ${state.name}`}
              >
                <path
                  ref={pathRef}
                  d={pathD}
                  fill="#5E4B8B"
                  stroke="#FFF8EE"
                  strokeWidth={isTamilNadu ? '1.4' : '1.2'}
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
                {isTamilNadu && (
                  <>
                    <circle cx="253" cy="563" r="3" fill="#FFB563" stroke="#FFF8EE" strokeWidth="0.8" />
                    <text
                      x="259"
                      y="566"
                      fill="#1E2A4A"
                      fontFamily="DM Sans, sans-serif"
                      fontSize="7"
                      fontWeight="600"
                    >
                      Chennai
                    </text>
                    <circle cx="207" cy="647" r="3" fill="#F48668" stroke="#FFF8EE" strokeWidth="0.8" />
                    <text
                      x="213"
                      y="650"
                      fill="#FFF8EE"
                      fontFamily="DM Sans, sans-serif"
                      fontSize="7"
                      fontWeight="600"
                    >
                      Madurai
                    </text>
                    <circle cx="180" cy="607" r="3" fill="#FFB563" stroke="#FFF8EE" strokeWidth="0.8" />
                    <text
                      x="186"
                      y="610"
                      fill="#FFF8EE"
                      fontFamily="DM Sans, sans-serif"
                      fontSize="7"
                      fontWeight="600"
                    >
                      Ooty
                    </text>
                    <circle cx="191" cy="686" r="3" fill="#F48668" stroke="#FFF8EE" strokeWidth="0.8" />
                    <text
                      x="197"
                      y="689"
                      fill="#1E2A4A"
                      fontFamily="DM Sans, sans-serif"
                      fontSize="7"
                      fontWeight="600"
                    >
                      Kanyakumari
                    </text>
                  </>
                )}
              </svg>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-5">
              <span className="font-label text-[12px] font-semibold tracking-[0.8px] uppercase text-violet">
                Getting Around
              </span>
              <h2 className="font-headline text-[26px] md:text-[28px] leading-9 font-semibold text-midnight">
                Map &amp; Directions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-1">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2 text-midnight">
                    <Plane className="w-5 h-5 text-violet" aria-hidden="true" />
                    <span className="font-headline text-[17px] font-semibold">By Air</span>
                  </div>
                  <p className="font-body text-[14px] leading-[22px] text-midnight-muted">
                    {isTamilNadu
                      ? 'International hubs at Chennai (MAA), Coimbatore, Madurai, and Tiruchirappalli.'
                      : `Direct domestic air links connect ${state.capital} with major Indian metro hubs.`}
                  </p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2 text-midnight">
                    <TrainFront className="w-5 h-5 text-violet" aria-hidden="true" />
                    <span className="font-headline text-[17px] font-semibold">By Rail</span>
                  </div>
                  <p className="font-body text-[14px] leading-[22px] text-midnight-muted">
                    {isTamilNadu
                      ? 'Express rail links Chennai to Madurai, Rameswaram, and the Nilgiri Mountain Railway.'
                      : `Overnight express trains link ${state.capital} with regional junctions across ${state.region} India.`}
                  </p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2 text-midnight">
                    <Car className="w-5 h-5 text-violet" aria-hidden="true" />
                    <span className="font-headline text-[17px] font-semibold">By Road</span>
                  </div>
                  <p className="font-body text-[14px] leading-[22px] text-midnight-muted">
                    {isTamilNadu
                      ? 'Scenic East Coast Road (ECR) connects Chennai, Mahabalipuram, and Puducherry.'
                      : `National highways and scenic regional corridors connect ${state.cities.map((c) => c.name).join(', ')}.`}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* RELATED STATES ROW */}
        {relatedStates.length > 0 && (
          <section className="w-full bg-cream-soft border-t border-cream-border py-14 md:py-20">
            <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-20">
              <div className="flex items-end justify-between mb-8">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-[12px] font-semibold tracking-[0.8px] uppercase text-violet">
                    Continue {state.region}
                  </span>
                  <h2 className="font-headline text-[26px] md:text-[36px] leading-[44px] font-semibold text-midnight">
                    Related States
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/explore')}
                  className="font-label text-[14px] font-semibold text-midnight hover:text-coral inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <span>All States</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {relatedStates.map((rs) => (
                  <button
                    key={rs.slug}
                    type="button"
                    onClick={() => navigate(`/state/${rs.slug}`)}
                    className="group flex items-center gap-4 p-4 rounded-2xl bg-warm-cream border border-cream-border hover:border-coral transition-colors duration-200 text-left cursor-pointer"
                  >
                    <SafeImage
                      src={rs.heroImg}
                      alt={rs.name}
                      className="w-24 h-20 rounded-lg object-cover shrink-0"
                    />
                    <div className="min-w-0 flex flex-col gap-0.5">
                      <h3 className="font-headline text-[20px] leading-7 font-semibold text-midnight group-hover:text-coral transition-colors truncate">
                        {rs.name}
                      </h3>
                      <p className="font-body text-[13px] text-midnight-muted truncate">
                        {rs.tagline}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
