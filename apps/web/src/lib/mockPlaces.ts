export type PlaceCategory = 'food' | 'study' | 'essentials' | 'hangout' | 'campus';

export const PLACE_CATEGORY_LABELS: Record<PlaceCategory, string> = {
  food: 'Food & drink',
  study: 'Study spot',
  essentials: 'Essentials',
  hangout: 'Hangout',
  campus: 'Campus',
};

export interface PlaceHour {
  dayOfWeek: number;
  openTime: string;
  closeTime: string;
  isClosed: boolean;
  crossesMidnight: boolean;
}

export interface PlaceItem {
  id: string;
  name: string;
  priceInr: number;
  category: string;
  isVeg: boolean;
  isPopular: boolean;
  isAvailable: boolean;
}

export interface Place {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: PlaceCategory;
  zone: string;
  latitude: number;
  longitude: number;
  address: string;
  avgCostForTwo: number;
  isLateNight: boolean;
  status: 'approved';
  hours: PlaceHour[];
  items: PlaceItem[];
}

export const mockPlaces: Place[] = [
  {
    id: 'iiita-central-library-night-room',
    slug: 'iiita-central-library-night-room',
    name: 'IIITA Central Library (Night Reading Room)',
    description:
      'Quiet air-conditioned study hall with power outlets open past midnight during exams.',
    category: 'study',
    zone: 'IIITA Campus',
    latitude: 25.4294,
    longitude: 81.7706,
    address: 'Central Library Block, IIIT Allahabad, Devghat, Jhalwa',
    avgCostForTwo: 0,
    isLateNight: true,
    status: 'approved',
    hours: [1, 2, 3, 4, 5].map((dayOfWeek) => ({
      dayOfWeek,
      openTime: '08:00',
      closeTime: '02:00',
      isClosed: false,
      crossesMidnight: true,
    })),
    items: [],
  },
  {
    id: 'bh1-nescafe-night-canteen',
    slug: 'bh1-nescafe-night-canteen',
    name: 'BH-1 Nescafe & Night Canteen',
    description: 'Go-to late-night hostel canteen for hot Maggi, cold coffee, and post-lab snacks.',
    category: 'food',
    zone: 'Boys Hostel Zone',
    latitude: 25.4312,
    longitude: 81.7689,
    address: 'Near Boys Hostel 1, IIIT Allahabad',
    avgCostForTwo: 140,
    isLateNight: true,
    status: 'approved',
    hours: [0, 1, 2, 3, 4, 5, 6].map((dayOfWeek) => ({
      dayOfWeek,
      openTime: '18:00',
      closeTime: '03:30',
      isClosed: false,
      crossesMidnight: true,
    })),
    items: [
      {
        id: 'seed-item-bh1-maggi',
        name: 'Cheese Masala Maggi',
        priceInr: 45,
        category: 'snacks',
        isVeg: true,
        isPopular: true,
        isAvailable: true,
      },
      {
        id: 'seed-item-bh1-coffee',
        name: 'Iced Cold Coffee',
        priceInr: 50,
        category: 'beverages',
        isVeg: true,
        isPopular: true,
        isAvailable: true,
      },
      {
        id: 'seed-item-bh1-bunmaska',
        name: 'Toasted Bun Maska',
        priceInr: 30,
        category: 'snacks',
        isVeg: true,
        isPopular: false,
        isAvailable: true,
      },
    ],
  },
  {
    id: 'jhalwa-chauraha-chai-corner',
    slug: 'jhalwa-chauraha-chai-corner',
    name: 'Jhalwa Chauraha Chai & Samosa Corner',
    description:
      'Classic roadside tea stall outside the main gate for evening chai and hot samosas.',
    category: 'food',
    zone: 'Jhalwa',
    latitude: 25.4328,
    longitude: 81.7731,
    address: 'Jhalwa Chauraha, Prayagraj',
    avgCostForTwo: 60,
    isLateNight: false,
    status: 'approved',
    hours: [1, 6].map((dayOfWeek) => ({
      dayOfWeek,
      openTime: '06:30',
      closeTime: '22:00',
      isClosed: false,
      crossesMidnight: false,
    })),
    items: [
      {
        id: 'seed-item-jhalwa-chai',
        name: 'Adrak Cutting Chai',
        priceInr: 15,
        category: 'beverages',
        isVeg: true,
        isPopular: true,
        isAvailable: true,
      },
      {
        id: 'seed-item-jhalwa-samosa',
        name: 'Aloo Samosa (2 pcs)',
        priceInr: 24,
        category: 'snacks',
        isVeg: true,
        isPopular: true,
        isAvailable: true,
      },
    ],
  },
  {
    id: 'saraswati-gate-medical-store',
    slug: 'saraswati-gate-medical-store',
    name: 'Saraswati Gate Medical & Essentials',
    description: 'Late-evening pharmacy and daily essentials shop near the campus gate.',
    category: 'essentials',
    zone: 'Jhalwa',
    latitude: 25.4318,
    longitude: 81.7722,
    address: 'Saraswati Gate Road, Jhalwa',
    avgCostForTwo: 100,
    isLateNight: true,
    status: 'approved',
    hours: [0, 1, 3, 5].map((dayOfWeek) => ({
      dayOfWeek,
      openTime: '08:00',
      closeTime: '01:00',
      isClosed: false,
      crossesMidnight: true,
    })),
    items: [
      {
        id: 'seed-item-med-ors',
        name: 'Electral ORS Pack',
        priceInr: 22,
        category: 'pharmacy',
        isVeg: true,
        isPopular: true,
        isAvailable: true,
      },
      {
        id: 'seed-item-med-aid',
        name: 'Bandage & Antiseptic Kit',
        priceInr: 65,
        category: 'pharmacy',
        isVeg: true,
        isPopular: false,
        isAvailable: true,
      },
    ],
  },
  {
    id: 'muktaangan-open-air-theatre',
    slug: 'muktaangan-open-air-theatre',
    name: 'Muktaangan Open Air Theatre',
    description:
      'Heart of IIITA cultural nights, Effervescence events, and late-evening jam sessions.',
    category: 'hangout',
    zone: 'IIITA Campus',
    latitude: 25.4299,
    longitude: 81.7701,
    address: 'Central Plaza, IIIT Allahabad',
    avgCostForTwo: 0,
    isLateNight: true,
    status: 'approved',
    hours: [
      {
        dayOfWeek: 6,
        openTime: '00:00',
        closeTime: '23:59',
        isClosed: false,
        crossesMidnight: false,
      },
    ],
    items: [],
  },
  {
    id: 'admin-lecture-hall-complex',
    slug: 'admin-lecture-hall-complex',
    name: 'Lecture Hall Complex (CC-1 / CC-2)',
    description: 'Main academic labs, coding contest venues, and daytime classrooms.',
    category: 'campus',
    zone: 'IIITA Campus',
    latitude: 25.4288,
    longitude: 81.7712,
    address: 'Academic Block, IIIT Allahabad',
    avgCostForTwo: 0,
    isLateNight: false,
    status: 'approved',
    hours: [
      {
        dayOfWeek: 1,
        openTime: '08:00',
        closeTime: '21:00',
        isClosed: false,
        crossesMidnight: false,
      },
    ],
    items: [],
  },
  {
    id: 'iiita-health-centre',
    slug: 'iiita-health-centre',
    name: 'IIITA Health Centre & Ambulance Bay',
    description: '24/7 campus medical clinic and emergency ambulance dispatch point.',
    category: 'essentials',
    zone: 'IIITA Campus',
    latitude: 25.4304,
    longitude: 81.7695,
    address: 'Health Centre Building, IIIT Allahabad',
    avgCostForTwo: 0,
    isLateNight: true,
    status: 'approved',
    hours: [
      {
        dayOfWeek: 0,
        openTime: '00:00',
        closeTime: '23:59',
        isClosed: false,
        crossesMidnight: false,
      },
    ],
    items: [],
  },
];

export function isPlaceOpenAt(place: Place, at: Date): boolean {
  const dayOfWeek = at.getDay();
  const minutesNow = at.getHours() * 60 + at.getMinutes();
  const todayHours = place.hours.find((hours) => hours.dayOfWeek === dayOfWeek);
  const previousDayHours = place.hours.find((hours) => hours.dayOfWeek === (dayOfWeek + 6) % 7);

  if (todayHours && !todayHours.isClosed) {
    const opensAt = toMinutes(todayHours.openTime);
    const closesAt = toMinutes(todayHours.closeTime);
    if (
      todayHours.crossesMidnight
        ? minutesNow >= opensAt
        : minutesNow >= opensAt && minutesNow < closesAt
    ) {
      return true;
    }
  }

  return Boolean(
    previousDayHours &&
    !previousDayHours.isClosed &&
    previousDayHours.crossesMidnight &&
    minutesNow < toMinutes(previousDayHours.closeTime),
  );
}

function toMinutes(time: string): number {
  const hours = Number(time.slice(0, 2));
  const minutes = Number(time.slice(3, 5));
  return hours * 60 + minutes;
}
