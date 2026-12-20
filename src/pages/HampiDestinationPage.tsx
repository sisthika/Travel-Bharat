import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Image as ImageIcon,
  MapPin,
  Maximize2,
  Navigation,
  Plane,
  Sparkles,
  Sun,
  TrainFront,
  X,
} from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';
import { ATLAS_IMAGES } from '../data/atlasData';
import { HAMPI_GALLERY } from '../data/destinationsData';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { KolamBackdrop } from '../components/KolamElements';
import { SafeImage } from '../components/SafeImage';
import { BackButton } from '../components/BackButton';

const NEARBY_ATTRACTIONS = [
  {
    distance: '140 km Northwest',
    title: 'Badami Cave Temples',
    desc: 'Sixth-century Chalukyan rock-cut shrines carved directly into crimson sandstone cliffs above Agastya Lake.',
    image: ATLAS_IMAGES.jharokha,
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Badami+Cave+Temples+Karnataka',
  },
  {
    distance: '125 km Northwest',
    title: 'Pattadakal Complex',
    desc: 'A UNESCO sanctuary where northern Nagara and southern Dravidian temple towers stand side by side along the Malaprabha.',
    image: ATLAS_IMAGES.hampi,
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Pattadakal+Karnataka',
  },
  {
    distance: '5 km Across the River',
    title: 'Anegundi Village',
    desc: 'Older than Hampi itself—a quiet heritage village of banana groves, coracle crossings, and hilltop Anjanadri views.',
    image: ATLAS_IMAGES.kerala,
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Anegundi+Karnataka',
  },
];

const CURATOR_FACTS = [
  {
    stat: '56 Pillars',
    title: 'The Musical Mandapa',
    desc: 'Carved from single granite blocks at Vittala Temple, the outer columns produce classical Carnatic notes when tapped gently.',
  },
  {
    stat: '1500 CE',
    title: 'Second-Largest City',
    desc: 'At its zenith, Vijayanagara was home to half a million residents—second in size only to Beijing.',
  },
  {
    stat: '3,000M yrs',
    title: 'Ancient Granite Hills',
    desc: "Hampi's pink-grey granite boulders belong to some of the oldest exposed rock formations on Earth.",
  },
  {
    stat: '7th Century',
    title: 'Unbroken Worship',
    desc: 'Unlike most ruins, Virupaksha Temple has remained an active place of daily prayer for over thirteen centuries.',
  },
];

export function HampiDestinationPage() {
  const { navigate } = useAtlas();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % HAMPI_GALLERY.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + HAMPI_GALLERY.length) % HAMPI_GALLERY.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx]);

  const scrollToGallery = () => {
    document.getElementById('hampi-gallery')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* CINEMATIC HERO */}
      <section className="relative w-full min-h-[560px] md:min-h-[680px] flex flex-col justify-between overflow-hidden bg-midnight text-on-midnight">
        <SafeImage
          src={ATLAS_IMAGES.hampi}
          alt="The stone chariot and carved pillared mandapa of Vittala Temple in Hampi at golden hour"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-midnight/80 via-midnight/40 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-midnight/60 via-transparent to-midnight/60"
          aria-hidden="true"
        />

        <KolamBackdrop className="absolute right-0 top-12 w-72 h-72 md:w-[460px] md:h-[460px] text-apricot opacity-20" />

        <Navbar variant="transparent" activeKey="destinations" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-20 pb-12 md:pb-16 pt-8 flex flex-col gap-5">
          <div className="max-w-3xl flex flex-col gap-4">
            <BackButton surface="hero" fallbackTo="/explore" />
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-raspberry-soft text-on-raspberry-soft font-label text-[12px] font-semibold tracking-[0.8px] uppercase shadow-sm">
                Heritage
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-apricot-soft text-on-apricot-soft font-label text-[12px] font-semibold tracking-[0.8px] uppercase shadow-sm">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Karnataka, South India
              </span>
            </div>

            <h1 className="font-display text-[42px] leading-[48px] md:text-[64px] md:leading-[70px] md:tracking-[-1.2px] font-bold text-warm-cream text-balance">
              Hampi
            </h1>
            <p className="font-body text-[16px] leading-[26px] md:text-[18px] md:leading-[30px] text-warm-cream/95 max-w-2xl text-pretty">
              Capital of the 14th-century Vijayanagara Empire—an open-air sanctuary of granite
              boulders, musical stone pillars, and the sacred Tungabhadra River.
            </p>

            <div className="flex flex-wrap items-center gap-3 md:gap-4 pt-2">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Hampi+Karnataka+India"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-coral text-on-coral font-label text-[14px] font-semibold transition-colors duration-200 hover:bg-apricot focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apricot"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
              <button
                type="button"
                onClick={scrollToGallery}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-warm-cream text-warm-cream bg-warm-cream/15 backdrop-blur-sm font-label text-[14px] font-semibold transition-colors duration-200 hover:bg-warm-cream hover:text-midnight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apricot cursor-pointer"
              >
                <ImageIcon className="w-4 h-4" aria-hidden="true" />
                <span>View Gallery</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1">
        {/* OVERVIEW & SIDEBAR */}
        <section className="w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-20 py-14 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 flex flex-col gap-10">
              <div className="flex flex-col gap-4">
                <span className="font-label text-[12px] font-semibold tracking-[0.8px] uppercase text-violet">
                  Overview
                </span>
                <h2 className="font-display text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] font-semibold text-midnight text-balance">
                  Where Empire Meets Primordial Stone
                </h2>
                <p className="font-body text-[16px] leading-[26px] md:text-[18px] md:leading-[30px] text-midnight-muted text-pretty">
                  Set across 4,100 hectares of surreal granite hills in central Karnataka, Hampi is
                  unlike any other historic site in Asia. Monumental gopurams rise beside riverfront
                  banana plantations, while ancient colonnaded bazaars wind between boulders
                  balanced since the dawn of the Deccan plateau.
                </p>
              </div>

              <div className="pt-8 border-t border-cream-border flex flex-col gap-4">
                <span className="font-label text-[12px] font-semibold tracking-[0.8px] uppercase text-violet">
                  Historical &amp; Cultural Significance
                </span>
                <h3 className="font-display text-[24px] leading-8 md:text-[28px] md:leading-9 font-semibold text-midnight text-balance">
                  Heart of the Vijayanagara Renaissance
                </h3>
                <p className="font-body text-[16px] leading-[26px] text-midnight-muted text-pretty">
                  Founded in 1336 CE by Harihara I and Bukka Raya I, Vijayanagara flourished under
                  Krishnadevaraya into one of the wealthiest cities in the medieval world—a
                  crossroads for Persian horse traders, Portuguese chroniclers, Carnatic poets, and
                  master stone carvers.
                </p>
                <p className="font-body text-[16px] leading-[26px] text-midnight-muted text-pretty">
                  Today, this UNESCO World Heritage landscape preserves over 1,600 surviving
                  monuments: from the Indo-Islamic cusped arches of the Lotus Mahal to the living
                  sanctum of Virupaksha Temple, where temple bells still echo at dawn along the
                  Tungabhadra.
                </p>
              </div>
            </div>

            <aside className="lg:col-span-5 flex flex-col gap-6">
              <div className="rounded-2xl bg-apricot-soft border border-cream-border p-6 md:p-8 flex flex-col gap-4 shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-[12px] font-semibold tracking-[0.8px] uppercase text-on-apricot-soft">
                    Best Time to Visit
                  </span>
                  <Sun className="w-5 h-5 text-on-apricot-soft" aria-hidden="true" />
                </div>
                <h3 className="font-display text-[22px] font-semibold text-midnight">
                  October to February
                </h3>
                <p className="font-body text-[14px] leading-[22px] text-on-apricot-soft text-pretty">
                  Crisp mornings (16°C–28°C) and clear golden-hour skies make winter ideal for
                  cycling between the Sacred and Royal Centres.
                </p>
                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-midnight/10">
                  <div className="flex flex-col">
                    <span className="font-label text-[12px] font-semibold text-midnight">
                      Oct – Feb
                    </span>
                    <span className="font-body text-[13px] text-on-apricot-soft tabular-nums">
                      Peak · 24°C
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label text-[12px] font-semibold text-midnight">
                      Jul – Sep
                    </span>
                    <span className="font-body text-[13px] text-on-apricot-soft tabular-nums">
                      Lush · 27°C
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label text-[12px] font-semibold text-midnight">
                      Mar – Jun
                    </span>
                    <span className="font-body text-[13px] text-on-apricot-soft tabular-nums">
                      Warm · 38°C
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-cream-soft border border-cream-border p-6 md:p-8 flex flex-col gap-4">
                <span className="font-label text-[12px] font-semibold tracking-[0.8px] uppercase text-violet">
                  Getting There
                </span>
                <div className="flex flex-col gap-3">
                  <div className="flex items-start gap-3">
                    <TrainFront className="w-5 h-5 text-violet shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-label text-[14px] font-semibold text-midnight">
                        Hosapete Junction (HPT)
                      </p>
                      <p className="font-body text-[13px] text-midnight-muted">
                        13 km away · Overnight trains from Bengaluru &amp; Hyderabad
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Plane className="w-5 h-5 text-violet shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-label text-[14px] font-semibold text-midnight">
                        Jindal Vijaynagar / Hubballi
                      </p>
                      <p className="font-body text-[13px] text-midnight-muted">
                        40 km (VDY) or 165 km (HBX) by road
                      </p>
                    </div>
                  </div>
                </div>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Hampi+Karnataka+India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-midnight text-on-midnight font-label text-[14px] font-semibold hover:bg-coral hover:text-on-coral transition-colors duration-200"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </aside>
          </div>
        </section>

        {/* IMAGE GALLERY WITH LIGHTBOX */}
        <section
          id="hampi-gallery"
          className="w-full bg-cream-soft border-y border-cream-border py-14 md:py-24"
        >
          <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-20 flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-2 max-w-2xl">
                <span className="font-label text-[12px] font-semibold tracking-[0.8px] uppercase text-violet">
                  Visual Essay
                </span>
                <h2 className="font-display text-[28px] md:text-[36px] leading-[44px] font-semibold text-midnight text-balance">
                  Monuments in Golden Light
                </h2>
              </div>
              <p className="font-body text-[14px] text-midnight-muted">
                Select any frame to open the full-screen editorial lightbox.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              {/* Featured Frame 0 */}
              <button
                type="button"
                onClick={() => setLightboxIdx(0)}
                className="md:col-span-7 group relative h-80 md:h-[420px] rounded-2xl overflow-hidden border border-cream-border text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apricot"
              >
                <SafeImage
                  src={HAMPI_GALLERY[0].src}
                  alt={HAMPI_GALLERY[0].title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent" />
                <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-warm-cream/90 text-midnight font-label text-[12px] font-semibold shadow-sm">
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Lightbox
                </span>
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="font-display text-[22px] font-semibold text-warm-cream">
                    {HAMPI_GALLERY[0].title}
                  </p>
                  <p className="font-body text-[14px] text-cream-soft">
                    Boulder ridges above the Sacred Centre at dusk
                  </p>
                </div>
              </button>

              {/* Arch Frame 1 */}
              <button
                type="button"
                onClick={() => setLightboxIdx(1)}
                className="md:col-span-5 group relative h-80 md:h-[420px] rounded-t-full rounded-b-2xl overflow-hidden border border-cream-border text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apricot"
              >
                <SafeImage
                  src={HAMPI_GALLERY[1].src}
                  alt={HAMPI_GALLERY[1].title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="font-display text-[22px] font-semibold text-warm-cream">
                    {HAMPI_GALLERY[1].title}
                  </p>
                  <p className="font-body text-[14px] text-cream-soft">
                    50-metre gateway tower at the western end of Hampi Bazaar
                  </p>
                </div>
              </button>

              {/* Bottom 3 Frames */}
              {HAMPI_GALLERY.slice(2).map((frame, i) => (
                <button
                  key={frame.title}
                  type="button"
                  onClick={() => setLightboxIdx(i + 2)}
                  className="md:col-span-4 group relative h-60 md:h-64 rounded-2xl overflow-hidden border border-cream-border text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apricot"
                >
                  <SafeImage
                    src={frame.src}
                    alt={frame.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="font-display text-[18px] font-semibold text-warm-cream">
                      {frame.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* INTERESTING FACTS */}
        <section className="w-full bg-apricot-soft py-14 md:py-24">
          <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-20">
            <div className="rounded-2xl bg-warm-cream border border-cream-border p-6 md:p-10 shadow-sm flex flex-col gap-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-cream-border pb-6">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-[12px] font-semibold tracking-[0.8px] uppercase text-violet">
                    Curator&apos;s Notes
                  </span>
                  <h2 className="font-display text-[26px] md:text-[36px] leading-[44px] font-semibold text-midnight">
                    Interesting Facts About Hampi
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 self-start md:self-auto px-3.5 py-1.5 rounded-full bg-violet-soft text-on-violet-soft font-label text-[12px] font-semibold">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  UNESCO Heritage Since 1986
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {CURATOR_FACTS.map((fact) => (
                  <div key={fact.title} className="flex flex-col gap-2">
                    <span className="font-display text-[26px] md:text-[28px] leading-9 font-semibold text-violet tabular-nums">
                      {fact.stat}
                    </span>
                    <h3 className="font-title text-[18px] font-semibold text-midnight">
                      {fact.title}
                    </h3>
                    <p className="font-body text-[14px] leading-[22px] text-midnight-muted text-pretty">
                      {fact.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* NEARBY ATTRACTIONS */}
        <section className="w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-20 py-14 md:py-24 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-label text-[12px] font-semibold tracking-[0.8px] uppercase text-violet">
                Extend the Journey
              </span>
              <h2 className="font-display text-[26px] md:text-[36px] leading-[44px] font-semibold text-midnight">
                Nearby Attractions
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/state/karnataka')}
              className="inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-midnight hover:text-coral transition-colors cursor-pointer w-fit"
            >
              <span>Explore All Karnataka</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {NEARBY_ATTRACTIONS.map((item) => (
              <article
                key={item.title}
                className="h-full rounded-2xl bg-cream-soft border border-cream-border overflow-hidden shadow-sm flex flex-col"
              >
                <div className="h-56 overflow-hidden">
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-1.5">
                    <span className="font-label text-[12px] font-semibold tracking-[0.8px] uppercase text-violet">
                      {item.distance}
                    </span>
                    <h3 className="font-headline text-[22px] leading-7 font-semibold text-midnight">
                      {item.title}
                    </h3>
                    <p className="font-body text-[15px] leading-6 text-midnight-muted text-pretty">
                      {item.desc}
                    </p>
                  </div>
                  <a
                    href={item.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-midnight hover:text-coral transition-colors w-fit"
                  >
                    <span>Get Directions</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />

      {/* LIGHTBOX MODAL */}
      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Hampi Photo Lightbox"
          className="fixed inset-0 z-50 bg-midnight/95 flex items-center justify-center p-4 md:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIdx(null);
          }}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 md:top-6 md:right-6 w-11 h-11 rounded-full bg-warm-cream/15 text-warm-cream hover:bg-coral hover:text-on-coral flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() =>
              setLightboxIdx(
                (lightboxIdx - 1 + HAMPI_GALLERY.length) % HAMPI_GALLERY.length
              )
            }
            aria-label="Previous photograph"
            className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-warm-cream/15 text-warm-cream hover:bg-coral hover:text-on-coral flex items-center justify-center transition-colors mr-3 md:mr-6 shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <figure className="max-w-4xl w-full flex flex-col gap-4">
            <div className="rounded-xl overflow-hidden border border-warm-cream/20 bg-midnight">
              <SafeImage
                src={HAMPI_GALLERY[lightboxIdx].src}
                alt={HAMPI_GALLERY[lightboxIdx].title}
                className="w-full max-h-[70vh] object-contain mx-auto"
              />
            </div>
            <figcaption className="flex items-end justify-between gap-4 text-warm-cream">
              <div>
                <p className="font-display text-[20px] md:text-[22px] font-semibold">
                  {HAMPI_GALLERY[lightboxIdx].title}
                </p>
                <p className="font-body text-[14px] text-cream-soft">
                  {HAMPI_GALLERY[lightboxIdx].caption}
                </p>
              </div>
              <span className="font-label text-[13px] font-semibold text-apricot tabular-nums whitespace-nowrap">
                {lightboxIdx + 1} / {HAMPI_GALLERY.length}
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={() =>
              setLightboxIdx((lightboxIdx + 1) % HAMPI_GALLERY.length)
            }
            aria-label="Next photograph"
            className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-warm-cream/15 text-warm-cream hover:bg-coral hover:text-on-coral flex items-center justify-center transition-colors ml-3 md:ml-6 shrink-0 cursor-pointer"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
