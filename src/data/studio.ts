export interface StoreLink {
  label: string;
  href: string;
}

export interface GameItem {
  id: string;
  title: string;
  description: string;
  meta: string;
  image: string;
  imageAlt: string;
  stores: readonly StoreLink[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  portrait: string;
}

export interface PrincipleItem {
  number: string;
  title: string;
  body: string;
}

export interface PressItem {
  publication: string;
  text: string;
  year: string;
}

export interface RoleOpening {
  id: string;
  title: string;
  schedule: string;
  compensation: string;
  summary: string;
  details: readonly string[];
}

export const HERO_ART = {
  src: '/src/assets/images/hero_rope_bridge_1794811365945.jpg',
  alt: 'Lone hooded figure standing on a weathered suspension rope bridge above mountain fog',
};

export const STUDIO_META = 'ELEVEN PEOPLE. BRISTOL. ONE GAME AT A TIME.';

export const NAV_LINKS = [
  { label: 'Games', href: '#games' },
  { label: 'Studio', href: '#studio' },
  { label: 'Press', href: '#press' },
  { label: 'Jobs', href: '#jobs' },
] as const;

export const HERO_COPY = {
  topLine: 'We make small games about difficult places.',
  wordmark: 'NINEFOLD',
} as const;

export const GAMES: readonly GameItem[] = [
  {
    id: 'rope',
    title: 'ROPE',
    description: 'A climbing game with no combat and one very long bridge.',
    meta: 'PC, SWITCH, PS5. MARCH 2025.',
    image: '/src/assets/images/game_rope_1794811367376.jpg',
    imageAlt: 'Steep cliffside and suspension rope bridge vanishing into mountain mist',
    stores: [
      { label: 'Steam', href: 'https://store.steampowered.com/' },
      { label: 'Nintendo eShop', href: 'https://www.nintendo.com/' },
      { label: 'PlayStation Store', href: 'https://store.playstation.com/' },
    ],
  },
  {
    id: 'tidehold',
    title: 'TIDEHOLD',
    description: 'Maintaining an underwater station while it slowly floods.',
    meta: 'PC, XBOX. NOVEMBER 2023.',
    image: '/src/assets/images/game_tidehold_1794811369430.jpg',
    imageAlt: 'Submerged underwater research station corridor seen through a steel porthole',
    stores: [
      { label: 'Steam', href: 'https://store.steampowered.com/' },
      { label: 'Xbox Store', href: 'https://www.xbox.com/' },
    ],
  },
  {
    id: 'velka',
    title: 'LAST BUS TO VELKA',
    description: 'A snowbound village, one night, eleven conversations.',
    meta: 'PC. JUNE 2022.',
    image: '/src/assets/images/game_velka_1794811368040.jpg',
    imageAlt: 'Snowbound mountain village at night with a bus waiting by a stone shelter',
    stores: [
      { label: 'Steam', href: 'https://store.steampowered.com/' },
      { label: 'itch.io', href: 'https://itch.io/' },
    ],
  },
];

export const IN_DEVELOPMENT = {
  label: '001/ In development',
  statement:
    'We are two years into a game about a lighthouse keeper who is also a cartographer, and we are not going to say much more than that until it is playable. It has no combat either. Our publisher is us, so the only deadline is the one where the money runs out, which is currently the autumn after next.',
  meta: 'TARGET: 2028. PC FIRST.',
} as const;

export const TEAM_MEMBERS: readonly TeamMember[] = [
  {
    id: 'maud-ferris',
    name: 'MAUD FERRIS',
    role: 'Creative director',
    portrait: '/src/assets/images/portrait_maud_ferris_1794811369728.jpg',
  },
  {
    id: 'toby-anand',
    name: 'TOBY ANAND',
    role: 'Studio lead',
    portrait: '/src/assets/images/portrait_toby_anand_1794811370337.jpg',
  },
  {
    id: 'sofia-klein',
    name: 'SOFIA KLEIN',
    role: 'Lead engineer',
    portrait: '/src/assets/images/portrait_sofia_klein_1794811370668.jpg',
  },
  {
    id: 'jonah-price',
    name: 'JONAH PRICE',
    role: 'Engine and tools',
    portrait: '/src/assets/images/portrait_jonah_price_1794811370094.jpg',
  },
  {
    id: 'amara-obi',
    name: 'AMARA OBI',
    role: 'Gameplay engineer',
    portrait: '/src/assets/images/portrait_amara_obi_1794811373008.jpg',
  },
  {
    id: 'ruairi-doyle',
    name: 'RUAIRI DOYLE',
    role: 'Art director',
    portrait: '/src/assets/images/portrait_ruairi_doyle_1794811372379.jpg',
  },
  {
    id: 'elsa-berg',
    name: 'ELSA BERG',
    role: 'Environment art',
    portrait: '/src/assets/images/portrait_elsa_berg_1794811373710.jpg',
  },
  {
    id: 'kit-nakamura',
    name: 'KIT NAKAMURA',
    role: 'Character art',
    portrait: '/src/assets/images/portrait_kit_nakamura_1794811379141.jpg',
  },
  {
    id: 'pavel-ruzicka',
    name: 'PAVEL RUZICKA',
    role: 'Animation',
    portrait: '/src/assets/images/portrait_pavel_ruzicka_1794811490740.jpg',
  },
  {
    id: 'nora-hall',
    name: 'NORA HALL',
    role: 'Audio and music',
    portrait: '/src/assets/images/portrait_nora_hall_1794811486342.jpg',
  },
  {
    id: 'daniel-oke',
    name: 'DANIEL OKE',
    role: 'Production',
    portrait: '/src/assets/images/portrait_daniel_oke_1794811375124.jpg',
  },
];

export const PRINCIPLES: readonly PrincipleItem[] = [
  {
    number: '01',
    title: 'Eleven people, and that is the ceiling.',
    body: 'Every person we add makes the game slower before it makes it better.',
  },
  {
    number: '02',
    title: 'One game at a time.',
    body: 'No side projects, no contract work, no ports handled in house.',
  },
  {
    number: '03',
    title: 'No crunch, and we mean the boring version.',
    body: 'Thirty five hour weeks, tracked. Two people are part time and always will be.',
  },
  {
    number: '04',
    title: 'We publish ourselves.',
    body: 'Slower, smaller, and nobody asks us to add a battle pass.',
  },
];

export const PRESS_ITEMS: readonly PressItem[] = [
  {
    publication: 'Eurogamer',
    text: 'A game that trusts you to be bored for ten minutes.',
    year: '2025',
  },
  {
    publication: 'Edge',
    text: '8 out of 10.',
    year: '2025',
  },
  {
    publication: 'BAFTA Games',
    text: 'Nominated, Original Property.',
    year: '2024',
  },
  {
    publication: 'IGF',
    text: 'Honourable mention, Excellence in Narrative.',
    year: '2023',
  },
  {
    publication: 'Rock Paper Shotgun',
    text: 'The best thing we played all November.',
    year: '2023',
  },
  {
    publication: 'Develop:Brighton',
    text: 'Indie Studio of the Year, shortlist.',
    year: '2023',
  },
];

export const FEATURED_QUOTE = {
  text: 'They shipped a climbing game with no failure state and somehow it is the tensest thing on the platform.',
  signature: 'Edge, issue 402',
} as const;

export const WORK_WITH_US = {
  line: 'Two roles open: a gameplay engineer and an environment artist.',
  primaryAction: 'See both roles',
  secondaryAction: 'Ask a question first',
  monoNote: 'BRISTOL, THREE DAYS IN THE STUDIO. NO FULLY REMOTE, SORRY.',
} as const;

export const ROLE_OPENINGS: readonly RoleOpening[] = [
  {
    id: 'gameplay-engineer',
    title: 'Gameplay engineer',
    schedule: 'THIRTY FIVE HOURS. BRISTOL THREE DAYS.',
    compensation: '£52,000 TO £60,000',
    summary:
      'Build tactile traversal, weather response, and mapping tools for our fourth game alongside Sofia, Jonah, and Amara.',
    details: [
      'Own player movement feel, camera framing, and physical interactions in our custom C++ and scripting stack.',
      'Pair directly with art and audio every week with zero ticket queues.',
      'Relocation support available within the United Kingdom.',
    ],
  },
  {
    id: 'environment-artist',
    title: 'Environment artist',
    schedule: 'THIRTY FIVE HOURS. BRISTOL THREE DAYS.',
    compensation: '£46,000 TO £54,000',
    summary:
      'Shape coastal cliffs, tidal flats, and lived in stone interiors alongside Ruairi and Elsa.',
    details: [
      'Translate painted studies into grounded modular architecture, foliage, and weathered props.',
      'Care deeply about sightlines, overcast lighting, and readable silhouettes without visual clutter.',
      'Relocation support available within the United Kingdom.',
    ],
  },
];

export const FOOTER_COPY = {
  wordmark: 'NINEFOLD',
  address: 'Unit 2, Jamaica Street, Bristol BS2 8JP',
  email: 'hello@ninefold.games',
  meta: STUDIO_META,
  links: [
    { label: 'Games', href: '#games' },
    { label: 'Press kit', href: '#press-kit' },
    { label: 'Jobs', href: '#jobs' },
  ],
} as const;
