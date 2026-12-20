import { useAtlas } from '../context/AtlasContext';
import type { RegionName } from '../data/indiaPaths';

const FOOTER_REGIONS: RegionName[] = ['North', 'South', 'East', 'West', 'Central', 'North-East'];

export function Footer() {
  const { navigate } = useAtlas();

  return (
    <footer className="w-full bg-midnight text-on-midnight border-t border-apricot/30">
      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-20 py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8">
        <div className="md:col-span-5 flex flex-col gap-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="text-left font-display text-[28px] font-semibold leading-9 text-warm-cream hover:text-apricot transition-colors cursor-pointer w-fit"
          >
            TravelBharat
          </button>
          <p className="font-body text-[16px] leading-[26px] text-cream-soft max-w-sm text-pretty">
            Explore India State by State—an editorial digital atlas celebrating regional architecture,
            landscapes, and living craft.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2">
          <h3 className="font-label text-[12px] font-semibold leading-4 tracking-[0.8px] uppercase text-apricot">
            Navigation
          </h3>
          <ul className="flex flex-col gap-1.5">
            <li>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="font-body text-[14px] leading-[22px] text-cream-soft hover:text-coral transition-colors cursor-pointer"
              >
                Home
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigate('/explore')}
                className="font-body text-[14px] leading-[22px] text-cream-soft hover:text-coral transition-colors cursor-pointer"
              >
                Explore India
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigate('/destination/hampi')}
                className="font-body text-[14px] leading-[22px] text-cream-soft hover:text-coral transition-colors cursor-pointer"
              >
                Destinations
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigate('/experiences')}
                className="font-body text-[14px] leading-[22px] text-cream-soft hover:text-coral transition-colors cursor-pointer"
              >
                Experiences
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigate('/about')}
                className="font-body text-[14px] leading-[22px] text-cream-soft hover:text-coral transition-colors cursor-pointer"
              >
                About
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigate('/admin')}
                className="font-body text-[14px] leading-[22px] text-apricot/90 hover:text-coral transition-colors cursor-pointer"
              >
                Admin Dashboard
              </button>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 flex flex-col gap-2">
          <h3 className="font-label text-[12px] font-semibold leading-4 tracking-[0.8px] uppercase text-apricot">
            Regions
          </h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5">
            {FOOTER_REGIONS.map((region) => (
              <li key={region}>
                <button
                  type="button"
                  onClick={() => navigate(`/explore?region=${encodeURIComponent(region)}`)}
                  className="font-body text-[14px] leading-[22px] text-cream-soft hover:text-coral transition-colors cursor-pointer"
                >
                  {region} India
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-20 py-6 border-t border-warm-cream/15 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="font-body text-[14px] leading-[22px] text-cream-soft">
          © 2026 TravelBharat. All rights reserved.
        </p>
        <p className="font-body text-[14px] leading-[22px] text-apricot">
          28 States · 8 Union Territories
        </p>
      </div>
    </footer>
  );
}
