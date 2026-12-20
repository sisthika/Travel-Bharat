import { ArrowRight, Compass, Map as MapIcon, Palette } from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';
import { ATLAS_IMAGES } from '../data/atlasData';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { KolamBackdrop, MandalaDivider } from '../components/KolamElements';
import { SafeImage } from '../components/SafeImage';
import { BackButton } from '../components/BackButton';

const PRINCIPLES = [
  {
    title: 'Place Before Checklist',
    description:
      'Every guide begins with geography, monsoon timing, and local rhythm—so you arrive when a place feels most alive, not most crowded.',
    iconWrapClass: 'bg-violet-soft text-on-violet-soft',
    Icon: Compass,
  },
  {
    title: 'Craft & Living Heritage',
    description:
      'Architecture is only half the story. We highlight the weavers, potters, classical musicians, and spice markets that sustain each region.',
    iconWrapClass: 'bg-raspberry-soft text-on-raspberry-soft',
    Icon: Palette,
  },
  {
    title: 'Every State, Equal Voice',
    description:
      "Twenty-eight states and eight union territories—giving Meghalaya's living root bridges the same editorial care as Rajasthan's forts.",
    iconWrapClass: 'bg-apricot-soft text-on-apricot-soft',
    Icon: MapIcon,
  },
];

export function AboutPage() {
  const { navigate } = useAtlas();

  return (
    <div className="min-h-screen flex flex-col bg-warm-cream text-on-warm-cream">
      <Navbar variant="solid" activeKey="about" />

      <main className="flex-1">
        {/* Mission Statement + Layered Arch-Masked Photos */}
        <section className="w-full max-w-7xl mx-auto px-5 md:px-10 lg:px-20 pt-8 pb-14 md:py-20 overflow-hidden">
          <BackButton fallbackTo="/" className="mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Editorial Mission Statement */}
            <div className="lg:col-span-6 flex flex-col gap-5">
              <span className="font-label text-[12px] font-semibold uppercase tracking-[0.8px] text-violet">
                About TravelBharat
              </span>
              <h1 className="font-display text-[34px] md:text-[48px] font-bold leading-[1.12] tracking-[-0.8px] text-midnight text-balance">
                A digital atlas built to read India slowly, state by state.
              </h1>
              <p className="font-body text-[16px] md:text-[18px] leading-[28px] md:leading-[30px] text-midnight-muted text-pretty">
                TravelBharat began with a simple frustration: most travel portals reduce a continent-sized civilization into hurried top-ten lists. We set out to build something quieter and truer—an editorial atlas that gives every state and union territory its own architectural, seasonal, and cultural voice.
              </p>
              <p className="font-body text-[15px] md:text-[16px] leading-[26px] text-midnight-muted text-pretty">
                From handloom ateliers in Varanasi to basalt stepwells in Gujarat and coral islands in the Andaman Sea, our guides are written for travellers who want context before itineraries.
              </p>
            </div>

            {/* Right: Layered Arch-Masked Photos */}
            <div className="lg:col-span-6 relative flex items-center justify-center min-h-[420px] sm:min-h-[500px]">
              <KolamBackdrop className="absolute w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] text-apricot opacity-45" />

              {/* Primary Tall Jharokha Arch */}
              <div className="relative z-10 w-56 sm:w-80 h-[340px] sm:h-[440px] rounded-t-full rounded-b-2xl overflow-hidden border border-cream-border shadow-md -translate-x-5 sm:-translate-x-8 bg-cream-soft">
                <SafeImage
                  src={ATLAS_IMAGES.hampi}
                  alt="Carved granite ruins of Hampi in golden morning light"
                  className="w-full h-full object-cover"
                  fallbackTitle="Living Stone"
                />
              </div>

              {/* Overlapping Secondary Arch */}
              <div className="relative z-20 w-44 sm:w-64 h-[250px] sm:h-[320px] rounded-t-full rounded-b-2xl overflow-hidden border-4 border-warm-cream shadow-lg translate-y-12 sm:translate-y-16 -ml-14 sm:-ml-16 bg-cream-soft">
                <SafeImage
                  src={ATLAS_IMAGES.jharokha}
                  alt="Arched sandstone jharokha palace window in Rajasthan"
                  className="w-full h-full object-cover"
                  fallbackTitle="Rajasthan Arches"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Mandala Divider */}
        <MandalaDivider colorClass="text-violet/60" />

        {/* Three Value Blocks */}
        <section className="w-full bg-apricot-soft py-14 md:py-24 mt-12">
          <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-20 flex flex-col gap-12">
            <div className="max-w-2xl flex flex-col gap-2.5">
              <span className="font-label text-[12px] font-semibold uppercase tracking-[0.8px] text-on-apricot-soft">
                Editorial Principles
              </span>
              <h2 className="font-display text-[30px] md:text-[36px] font-semibold leading-[1.2] tracking-[-0.4px] text-midnight text-balance">
                How We Curate Every Guide
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
              {PRINCIPLES.map(({ title, description, iconWrapClass, Icon }) => (
                <div
                  key={title}
                  className="h-full rounded-2xl bg-warm-cream border border-cream-border p-8 flex flex-col gap-4 shadow-sm"
                >
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${iconWrapClass}`}
                  >
                    <Icon className="w-6 h-6" strokeWidth={1.7} aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-[22px] font-semibold leading-[28px] text-midnight">
                    {title}
                  </h3>
                  <p className="font-body text-[15px] md:text-[16px] leading-[26px] text-midnight-muted text-pretty">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Closing Violet CTA Band */}
        <section className="w-full bg-violet text-on-violet py-16 md:py-24 relative overflow-hidden">
          <KolamBackdrop className="absolute -right-16 -bottom-16 w-72 h-72 md:w-80 md:h-80 text-apricot-soft opacity-15" />

          <div className="relative z-10 max-w-4xl mx-auto px-5 md:px-10 lg:px-20 text-center flex flex-col items-center gap-6">
            <span className="font-label text-[12px] font-semibold uppercase tracking-[0.8px] text-apricot-soft">
              28 States · 8 Union Territories
            </span>
            <h2 className="font-display text-[32px] md:text-[48px] font-bold leading-[1.12] tracking-[-0.8px] text-on-violet text-balance">
              Ready to chart your own route across India?
            </h2>
            <p className="font-body text-[16px] md:text-[18px] leading-[28px] md:leading-[30px] text-cream-soft max-w-2xl text-pretty">
              Open the interactive atlas to filter by region, explore state-by-state guides, or browse journeys by heritage, nature, adventure, and spirituality.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate('/explore')}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-coral text-on-coral font-label text-[14px] font-semibold hover:bg-apricot transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apricot"
              >
                <span>Explore India</span>
                <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/experiences')}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full border border-warm-cream text-warm-cream bg-warm-cream/10 font-label text-[14px] font-semibold hover:bg-warm-cream hover:text-midnight transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apricot"
              >
                <span>Browse Experiences</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
