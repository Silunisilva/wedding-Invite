
export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  figureNumber: string;
  title: string;
  location: string;
  caption: string;
  aspectClass: string;
  colSpanClass: string;
  parallaxOffset: number;
}

export interface WeddingEvent {
  id: string;
  type: string;
  title: string;
  time: string;
  startIso: string;
  endIso: string;
  venueName: string;
  address: string;
  dressCode: string;
  description: string;
  mapsUrl: string;
}

export interface TimelineStep {
  time: string;
  title: string;
  detail: string;
}

export const COUPLE = {
  monogram: 'H & C',
  bride: 'Hansi',
  groom: 'Chamith',
  bridePhone: '076 854 6634',
  bridePhoneHref: 'tel:+94768546634',
  groomPhone: '077 216 9182',
  groomPhoneHref: 'tel:+94772169182',
  dateDisplay: 'Saturday, 16th January, 2027',
  dateShort: '16th January 2027',
  rsvpDeadline: '02nd January 2027',
  timeDisplay: 'From 10.00 AM to 03.30 PM',
  poruwaTime: 'Poruwa Ceremony at 08.30 AM',
  city: 'Piliyandala, Sri Lanka',
  venueSummary: 'Paradise Inn Bolgoda · Grand Ballroom',
  targetIso: '2027-01-16T08:30:00+05:30',
  invitationCardImage: '/assets/invite.jpeg',
  envelopeBackdrop: '/assets/1.webp',
  heroPoster: '/assets/hero-transparent.webp',
  heroVideoUrl: '/assets/videos/hero.mp4',
  ballroomPoster: '/assets/hero.webp',
  ballroomVideoUrl: '/assets/videos/ballroom-ambient.mp4',
  audioUrl:
    '/assets/A%20Thousand%20Years%20-%20Christina%20Perri%20-%20reduzida.mp3',
};

export const FAMILY_BLESSINGS = {
  lead: 'With the blessings of their families',
  brideParents: [
    'The Late Mr. A. S. P. Silva',
    'The Late Mrs. S. A. S. Dilrukshi',
  ],
  connector: 'Together with',
  groomParents: ['Mr. M. D. N. Perera', 'Mrs. W. A. H. J. Perera'],
  invitationLine:
    'Cordially invite Mr. & Mrs. / Mr. / Miss / Family to celebrate the marriage of their beloved children',
};

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    time: '08:30 AM',
    title: 'Poruwa Ceremony',
    detail:
      'Traditional Sri Lankan Poruwa blessings, Jayamangala Gatha, and ceremonial vows outdoors at Paradise Inn Bolgoda.',
  },
  {
    time: '10:00 AM',
    title: 'Arrival & Welcome',
    detail:
      'Warm greetings, refreshments, and floral welcome at the Grand Ballroom.',
  },
  {
    time: '12:00 PM',
    title: 'Wedding Luncheon',
    detail:
      'Festive afternoon banquet, champagne toasts, and celebratory music.',
  },
  {
    time: '01:30 PM',
    title: 'Dancing Floor',
    detail:
      'Open dancing floor with lively music and celebration alongside family and friends.',
  },
  {
    time: '03:30 PM',
    title: 'Going Away',
    detail:
      'Blessings and fond farewells by the lakeside gardens of Bolgoda.',
  },
];

export const WEDDING_EVENTS: WeddingEvent[] = [
  {
    id: 'poruwa',
    type: 'Part I · Morning Tradition',
    title: 'The Poruwa Ceremony',
    time: '08:30 AM – 10:00 AM',
    startIso: '20270116T030000Z',
    endIso: '20270116T043000Z',
    venueName: 'Paradise Inn Bolgoda — Outdoor',
    address: 'Piliyandala, Sri Lanka',
    dressCode: 'Traditional Sri Lankan / Formal Morning Attire',
    description:
      'Family and close guests are warmly invited to gather by 08:15 AM as Hansi & Chamith step onto the auspicious Poruwa for traditional blessings.',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Paradise+Inn+Bolgoda+Piliyandala+Sri+Lanka',
  },
  {
    id: 'reception',
    type: 'Part II · The Celebration',
    title: 'Wedding Ceremony & Reception',
    time: '10:00 AM – 03:30 PM',
    startIso: '20270116T043000Z',
    endIso: '20270116T100000Z',
    venueName: 'Grand Ballroom at Paradise Inn Bolgoda',
    address: 'Bolgoda Lakefront, Piliyandala, Sri Lanka',
    dressCode: 'Formal Daytime / Saree, National or Lounge Suit',
    description:
      'Join us from 10:00 AM to 03:30 PM for celebratory toasts, music, and a sumptuous afternoon wedding banquet overlooking the tranquil waters of Bolgoda.',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Paradise+Inn+Bolgoda+Grand+Ballroom+Piliyandala',
  },
];


