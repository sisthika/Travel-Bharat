import { ATLAS_IMAGES } from './atlasData';

export interface DestinationEntry {
  id: string;
  name: string;
  state: string;
  stateSlug: string;
  city: string;
  category: string;
  description: string;
  image: string;
  bestTime: string;
  map: string;
  tags?: string[];
  route?: string;
}

export interface CategoryMeta {
  name: string;
  badgeClass: string;
}

export const INITIAL_CATEGORIES: CategoryMeta[] = [
  { name: 'Heritage', badgeClass: 'bg-raspberry-soft text-on-raspberry-soft' },
  { name: 'Nature', badgeClass: 'bg-apricot-soft text-on-apricot-soft' },
  { name: 'Adventure', badgeClass: 'bg-violet-soft text-on-violet-soft' },
  { name: 'Spirituality', badgeClass: 'bg-apricot-soft text-on-apricot-soft' },
];

export const INITIAL_DESTINATIONS: DestinationEntry[] = [
  {
    id: 'hampi-ruins',
    name: 'Hampi Ruins',
    state: 'Karnataka',
    stateSlug: 'karnataka',
    city: 'Vijayanagara',
    category: 'Heritage',
    description: 'Boulder-strewn Vijayanagara temples along the Tungabhadra.',
    image: ATLAS_IMAGES.hampi,
    bestTime: 'Oct – Feb',
    map: 'https://www.google.com/maps/search/?api=1&query=Hampi+Karnataka',
    tags: ['temples', 'unesco'],
    route: '/destination/hampi',
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    state: 'Rajasthan',
    stateSlug: 'rajasthan',
    city: 'Jaipur',
    category: 'Heritage',
    description: 'Terracotta palaces, astronomical observatories, and sandstone forts.',
    image: ATLAS_IMAGES.jharokha,
    bestTime: 'Nov – Feb',
    map: 'https://www.google.com/maps/search/?api=1&query=Jaipur+Rajasthan',
    tags: ['palaces', 'unesco'],
    route: '/state/rajasthan',
  },
  {
    id: 'mahabalipuram',
    name: 'Mahabalipuram',
    state: 'Tamil Nadu',
    stateSlug: 'tamil-nadu',
    city: 'Chengalpattu',
    category: 'Heritage',
    description: 'Seventh-century Pallava shore temples facing the Bay of Bengal.',
    image: ATLAS_IMAGES.mahabalipuram,
    bestTime: 'Nov – Feb',
    map: 'https://www.google.com/maps/search/?api=1&query=Mahabalipuram+Tamil+Nadu',
    tags: ['temples', 'unesco'],
    route: '/state/tamil-nadu',
  },
  {
    id: 'alleppey-backwaters',
    name: 'Alleppey Backwaters',
    state: 'Kerala',
    stateSlug: 'kerala',
    city: 'Alappuzha',
    category: 'Nature',
    description: 'Emerald canals, coconut groves, and wooden kettuvallam houseboats.',
    image: ATLAS_IMAGES.kerala,
    bestTime: 'Sep – Mar',
    map: 'https://www.google.com/maps/search/?api=1&query=Alleppey+Kerala',
    tags: ['backwaters'],
    route: '/state/kerala',
  },
  {
    id: 'pangong-tso',
    name: 'Pangong Tso',
    state: 'Ladakh',
    stateSlug: 'ladakh',
    city: 'Leh',
    category: 'Adventure',
    description: 'High-altitude glacial lake shifting from sapphire to deep indigo at 4,225 m.',
    image: ATLAS_IMAGES.ladakh,
    bestTime: 'May – Sep',
    map: 'https://www.google.com/maps/search/?api=1&query=Pangong+Tso+Ladakh',
    tags: ['himalaya'],
    route: '/state/ladakh',
  },
  {
    id: 'varanasi-ghats',
    name: 'Varanasi Ghats',
    state: 'Uttar Pradesh',
    stateSlug: 'uttar-pradesh',
    city: 'Varanasi',
    category: 'Spirituality',
    description: 'Sandstone riverfront steps illuminated by brass lamps at twilight.',
    image: ATLAS_IMAGES.varanasi,
    bestTime: 'Oct – Mar',
    map: 'https://www.google.com/maps/search/?api=1&query=Varanasi+Ghats',
    tags: ['ghats', 'festivals'],
    route: '/state/uttar-pradesh',
  },
];

export const HAMPI_GALLERY = [
  {
    src: ATLAS_IMAGES.hampi,
    title: 'Matanga Hill Panorama',
    caption: 'Boulder ridges above the Sacred Centre bathed in apricot dusk light.',
  },
  {
    src: ATLAS_IMAGES.meenakshi,
    title: 'Virupaksha Gopuram',
    caption: '50-metre gateway tower rising at the western end of Hampi Bazaar.',
  },
  {
    src: ATLAS_IMAGES.kerala,
    title: 'Tungabhadra Coracles',
    caption: 'Traditional reed-and-hide boats drifting past riverfront groves at sunrise.',
  },
  {
    src: ATLAS_IMAGES.jharokha,
    title: 'Lotus Mahal, Zenana Enclosure',
    caption: 'Two-storeyed Indo-Islamic pavilion with symmetrical cusped arches.',
  },
  {
    src: ATLAS_IMAGES.hampi,
    title: 'Vittala Stone Chariot',
    caption: 'Sixteenth-century granite shrine carved in honour of Garuda.',
  },
];

export const REGION_CARDS = [
  {
    region: 'North' as const,
    subtitle: '10 States & UTs',
    color: '#5E4B8B',
    dotClass: 'bg-violet',
    image: ATLAS_IMAGES.ladakh,
    alt: 'Himalayan peaks and turquoise lake in North India',
  },
  {
    region: 'South' as const,
    subtitle: '8 States & UTs',
    color: '#3A4667',
    dotClass: 'bg-midnight-muted',
    image: ATLAS_IMAGES.meenakshi,
    alt: 'Carved polychrome temple gopuram in South India',
  },
  {
    region: 'East' as const,
    subtitle: '4 States',
    color: '#C05780',
    dotClass: 'bg-raspberry',
    image: ATLAS_IMAGES.westBengal,
    alt: 'Victoria Memorial marble dome in Kolkata, East India',
  },
  {
    region: 'West' as const,
    subtitle: '4 States & UTs',
    color: '#F48668',
    dotClass: 'bg-coral',
    image: ATLAS_IMAGES.jharokha,
    alt: 'Carved sandstone jharokha overlooking Rajasthan in West India',
  },
  {
    region: 'Central' as const,
    subtitle: '2 States',
    color: '#FFB563',
    dotClass: 'bg-apricot',
    image: ATLAS_IMAGES.madhyaPradesh,
    alt: 'Khajuraho sandstone temples glowing at sunset in Madhya Pradesh, Central India',
  },
  {
    region: 'North-East' as const,
    subtitle: '8 States',
    color: '#1E2A4A',
    dotClass: 'bg-midnight',
    image: ATLAS_IMAGES.meghalaya,
    alt: 'Living root bridge across emerald rainforest waters in North-East India',
  },
];

export const FEATURED_DESTINATIONS = [
  {
    title: 'Taj Mahal',
    state: 'Uttar Pradesh',
    category: 'Heritage',
    badgeClass: 'bg-raspberry-soft text-on-raspberry-soft',
    image: ATLAS_IMAGES.taj,
    alt: 'Taj Mahal in Agra bathed in golden light',
    route: '/state/uttar-pradesh',
  },
  {
    title: 'Hampi',
    state: 'Karnataka',
    category: 'Heritage',
    badgeClass: 'bg-raspberry-soft text-on-raspberry-soft',
    image: ATLAS_IMAGES.hampi,
    alt: 'Ancient stone chariot in Hampi',
    route: '/destination/hampi',
  },
  {
    title: 'Kerala Backwaters',
    state: 'Kerala',
    category: 'Nature',
    badgeClass: 'bg-apricot-soft text-on-apricot-soft',
    image: ATLAS_IMAGES.kerala,
    alt: 'Houseboat on the Kerala Backwaters',
    route: '/state/kerala',
  },
  {
    title: 'Varanasi',
    state: 'Uttar Pradesh',
    category: 'Spirituality',
    badgeClass: 'bg-violet-soft text-on-violet-soft',
    image: ATLAS_IMAGES.varanasi,
    alt: 'Misty morning boats along the ancient sandstone ghats of Varanasi',
    route: '/state/uttar-pradesh',
  },
  {
    title: 'Pangong Lake',
    state: 'Ladakh',
    category: 'Adventure',
    badgeClass: 'bg-apricot-soft text-on-apricot-soft',
    image: ATLAS_IMAGES.ladakh,
    alt: 'Turquoise waters of Pangong Lake in Ladakh',
    route: '/state/ladakh',
  },
  {
    title: 'Living Root Bridge',
    state: 'Meghalaya',
    category: 'Nature',
    badgeClass: 'bg-apricot-soft text-on-apricot-soft',
    image: ATLAS_IMAGES.meghalaya,
    alt: 'Double-decker living root bridge in Nongriat rainforest, Meghalaya',
    route: '/state/meghalaya',
  },
];

export const POPULAR_HOME_DESTINATIONS = [
  {
    title: 'Jaipur',
    state: 'Rajasthan',
    category: 'Heritage',
    badgeClass: 'bg-raspberry-soft text-on-raspberry-soft',
    image: ATLAS_IMAGES.jharokha,
    alt: 'Carved sandstone jharokha overlooking Jaipur, Rajasthan',
    route: '/state/rajasthan',
  },
  {
    title: 'South Goa',
    state: 'Goa',
    category: 'Nature',
    badgeClass: 'bg-apricot-soft text-on-apricot-soft',
    image: ATLAS_IMAGES.goa,
    alt: 'Golden-hour Palolem shoreline and fishing boats in South Goa',
    route: '/state/goa',
  },
  {
    title: 'Udaipur',
    state: 'Rajasthan',
    category: 'Heritage',
    badgeClass: 'bg-raspberry-soft text-on-raspberry-soft',
    image: ATLAS_IMAGES.jharokha,
    alt: 'Warm golden sandstone arches of Udaipur, Rajasthan',
    route: '/state/rajasthan',
  },
  {
    title: 'Rishikesh',
    state: 'Uttarakhand',
    category: 'Spirituality',
    badgeClass: 'bg-violet-soft text-on-violet-soft',
    image: ATLAS_IMAGES.uttarakhand,
    alt: 'Kedarnath Temple framed by misty Himalayan peaks in Uttarakhand',
    route: '/state/uttarakhand',
  },
];

export const EXPERIENCE_SECTIONS = [
  {
    id: 'heritage',
    kicker: '01 · Heritage',
    badgeClass: 'bg-raspberry-soft text-on-raspberry-soft',
    title: 'Heritage & Living Stone',
    subtitle:
      'Centuries of royal citadels, shore temples, stepwells, and sandstone palaces carved by generations of master guilds.',
    bannerImg: ATLAS_IMAGES.hampi,
    bannerAlt: 'Carved granite temple architecture of Hampi',
    bgClass: 'bg-warm-cream',
    cardBgClass: 'bg-cream-soft',
    allLabel: 'All Heritage',
    category: 'Heritage',
    chips: [
      { key: 'all', label: 'All Heritage' },
      { key: 'temples', label: 'Temple Towns' },
      { key: 'palaces', label: 'Forts & Palaces' },
      { key: 'unesco', label: 'UNESCO Sites' },
    ],
    cards: [
      {
        title: 'Hampi Ruins',
        state: 'Karnataka',
        desc: 'Vijayanagara stone chariots and boulder-strewn temple complexes.',
        cta: 'Explore Hampi',
        image: ATLAS_IMAGES.hampi,
        tags: ['temples', 'unesco'],
        route: '/destination/hampi',
      },
      {
        title: 'Jaipur',
        state: 'Rajasthan',
        desc: 'Terracotta facades, astronomical observatories, and hilltop forts.',
        cta: 'Explore',
        image: ATLAS_IMAGES.jharokha,
        tags: ['palaces', 'unesco'],
        route: '/state/rajasthan',
      },
      {
        title: 'Mahabalipuram',
        state: 'Tamil Nadu',
        desc: 'Seventh-century Pallava shore temples facing the Bay of Bengal.',
        cta: 'Explore',
        image: ATLAS_IMAGES.mahabalipuram,
        tags: ['temples', 'unesco'],
        route: '/state/tamil-nadu',
      },
    ],
  },
  {
    id: 'nature',
    kicker: '02 · Nature',
    badgeClass: 'bg-apricot-soft text-on-apricot-soft',
    title: 'Nature & Wild Sanctuaries',
    subtitle:
      'Palm-lined backwater lagoons, misty Western Ghats, and living root bridges woven through monsoon rainforests.',
    bannerImg: ATLAS_IMAGES.kerala,
    bannerAlt: 'Emerald palm-lined backwaters of Kerala',
    bgClass: 'bg-apricot-soft',
    cardBgClass: 'bg-warm-cream',
    allLabel: 'All Nature',
    category: 'Nature',
    chips: [
      { key: 'all', label: 'All Nature' },
      { key: 'backwaters', label: 'Backwaters' },
      { key: 'forests', label: 'Rainforests' },
      { key: 'wildlife', label: 'Wildlife Reserves' },
    ],
    cards: [
      {
        title: 'Alleppey Backwaters',
        state: 'Kerala',
        desc: 'Still emerald canals, coconut groves, and wooden kettuvallam boats.',
        cta: 'Explore',
        image: ATLAS_IMAGES.kerala,
        tags: ['backwaters'],
        route: '/state/kerala',
      },
      {
        title: 'Nongriat Root Bridges',
        state: 'Meghalaya',
        desc: 'Ancient fig-root crossings suspended above turquoise jungle pools.',
        cta: 'Explore',
        image: ATLAS_IMAGES.meghalaya,
        tags: ['forests'],
        route: '/state/meghalaya',
      },
      {
        title: 'Mudumalai Sanctuary',
        state: 'Tamil Nadu',
        desc: 'Nilgiri biosphere bamboo forests home to Asian elephants and tigers.',
        cta: 'Explore',
        image: ATLAS_IMAGES.meghalaya,
        tags: ['wildlife', 'forests'],
        route: '/state/tamil-nadu',
      },
    ],
  },
  {
    id: 'adventure',
    kicker: '03 · Adventure',
    badgeClass: 'bg-violet-soft text-on-violet-soft',
    title: 'Adventure & High Passes',
    subtitle:
      'Trans-Himalayan salt lakes, white-water rapids along the upper Ganga, and mist-wrapped shola ridge treks.',
    bannerImg: ATLAS_IMAGES.ladakh,
    bannerAlt: 'High-altitude Himalayan mountain ridge and lake in Ladakh',
    bgClass: 'bg-warm-cream',
    cardBgClass: 'bg-cream-soft',
    allLabel: 'All Adventure',
    category: 'Adventure',
    chips: [
      { key: 'all', label: 'All Adventure' },
      { key: 'himalaya', label: 'High Altitude' },
      { key: 'rivers', label: 'River Rapids' },
      { key: 'trekking', label: 'Ridge Trails' },
    ],
    cards: [
      {
        title: 'Pangong Tso',
        state: 'Ladakh',
        desc: 'High-altitude glacial lake shifting from sapphire to deep indigo at 4,225 m.',
        cta: 'Explore',
        image: ATLAS_IMAGES.ladakh,
        tags: ['himalaya'],
        route: '/state/ladakh',
      },
      {
        title: 'Rishikesh',
        state: 'Uttarakhand',
        desc: 'Turquoise Himalayan rapids, suspension bridges, and forest trails.',
        cta: 'Explore',
        image: ATLAS_IMAGES.uttarakhand,
        tags: ['rivers'],
        route: '/state/uttarakhand',
      },
      {
        title: 'Kodaikanal',
        state: 'Tamil Nadu',
        desc: 'Palani Hills pine forests, cliffside walks, and misty valley treks.',
        cta: 'Explore',
        image: ATLAS_IMAGES.meghalaya,
        tags: ['trekking'],
        route: '/state/tamil-nadu',
      },
    ],
  },
  {
    id: 'spirituality',
    kicker: '04 · Spirituality',
    badgeClass: 'bg-apricot-soft text-on-apricot-soft',
    title: 'Sacred Journeys',
    subtitle:
      'Dawn riverfront prayers, island temple corridors, and contemplative heritage towns steeped in centuries of devotion.',
    bannerImg: ATLAS_IMAGES.meenakshi,
    bannerAlt: 'Sacred illuminated gopurams of Madurai at twilight',
    bgClass: 'bg-cream-soft border-t border-cream-border',
    cardBgClass: 'bg-warm-cream',
    allLabel: 'All Sacred',
    category: 'Spirituality',
    chips: [
      { key: 'all', label: 'All Sacred' },
      { key: 'ghats', label: 'Sacred Rivers' },
      { key: 'pilgrimage', label: 'Pilgrimage' },
      { key: 'festivals', label: 'Living Rituals' },
    ],
    cards: [
      {
        title: 'Varanasi Ghats',
        state: 'Uttar Pradesh',
        desc: 'Sandstone riverfront steps illuminated by brass lamps at twilight.',
        cta: 'Explore',
        image: ATLAS_IMAGES.varanasi,
        tags: ['ghats', 'festivals'],
        route: '/state/uttar-pradesh',
      },
      {
        title: 'Rameswaram',
        state: 'Tamil Nadu',
        desc: 'Polychrome pillared temple corridors on a tranquil coral island.',
        cta: 'Explore',
        image: ATLAS_IMAGES.meenakshi,
        tags: ['pilgrimage'],
        route: '/state/tamil-nadu',
      },
      {
        title: 'Madurai Twilight Rituals',
        state: 'Tamil Nadu',
        desc: 'Processional brass lamps and sacred chants echoing beneath sculpted towers.',
        cta: 'Explore',
        image: ATLAS_IMAGES.meenakshi,
        tags: ['pilgrimage', 'festivals'],
        route: '/state/tamil-nadu',
      },
    ],
  },
];
