// Verified stock media — Pexels (images) & Mixkit (video), both free-license, hotlink-safe.
const px = (id, w = 1920) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const media = {
  heroVideo: 'https://assets.mixkit.co/videos/9902/9902-360.mp4',
  poolVideo: 'https://assets.mixkit.co/videos/4045/4045-360.mp4',
  facadeDusk: px(19260325),
  facadeNight: px(4223678),
  lobby: px(695193),
  suite: px(34672504),
  suiteDetail: px(18254581),
  spa: px(7031713),
  dining: px(29616285),
  diningDetail: px(28059316),
  pool: px(24807133),
  poolCliff: px(31359181),
  presidential: px(33944304),
};

export const chapters = [
  {
    numeral: 'I',
    label: 'Arrival',
    title: 'The gate opens\nonce, slowly.',
    body: 'Aurelia sits where the pine forest meets the water, eleven kilometres from the nearest road sign. There is no logo at the entrance. There is a gate, a gardener who has worked the grounds for thirty-one years, and a silence that tells you where you are.',
    image: media.facadeDusk,
    align: 'left',
  },
  {
    numeral: 'II',
    label: 'Sanctuary',
    title: 'Seven suites.\nNo two alike.',
    body: 'Each of the seven suites was drawn around a single view — a cove, a stand of cypress, the shape of the tide at dusk. Stone floors hold the warmth of the afternoon. Linen is woven in a mill outside Biella and pressed by hand each morning.',
    image: media.suite,
    align: 'right',
  },
  {
    numeral: 'III',
    label: 'Stillness',
    title: 'The water\nremembers nothing.',
    body: 'Treatments at the Bathhouse follow the tide, not the clock. A single therapist works with you across the length of your stay, so that by the third day, no instruction is needed at all.',
    image: media.spa,
    align: 'left',
  },
];

export const gallery = [
  {
    id: 'suites',
    index: '01',
    title: 'The Suites',
    caption: 'Seven rooms, drawn around seven views.',
    image: media.suiteDetail,
  },
  {
    id: 'spa',
    index: '02',
    title: 'The Bathhouse',
    caption: 'Stone, steam, and the sound of the cove.',
    image: media.spa,
  },
  {
    id: 'dining',
    index: '03',
    title: 'The Table',
    caption: 'One seating. One menu. Whatever the boats brought in.',
    image: media.diningDetail,
  },
  {
    id: 'pool',
    index: '04',
    title: 'The Infinity Edge',
    caption: 'Where the pool and the horizon lose their line.',
    image: media.poolCliff,
  },
  {
    id: 'presidential',
    index: '05',
    title: 'The Lighthouse Suite',
    caption: 'Our highest room, and the only one with a name.',
    image: media.presidential,
  },
];

export const awards = [
  { label: 'Condé Nast Traveler', detail: 'Gold List, 2026' },
  { label: 'Michelin Guide', detail: 'Key Distinction' },
  { label: 'Andrew Harper', detail: 'Grand Award' },
  { label: 'Virtuoso', detail: 'Best New Hideaway' },
];

export const testimonial = {
  quote:
    'We arrived expecting a hotel. We left having stayed in someone\u2019s extraordinary home — one that happened to know exactly what we needed before we did.',
  attribution: 'Departures, 2026',
};
