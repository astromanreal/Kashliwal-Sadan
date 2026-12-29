export const PROPERTY_INFO = {
  name: 'Kashliwal Sadan',
  shortLocation: 'Birangara, near Parasnath / Madhuban',
  fullAddress: 'Kashliwal Sadan, Birangara, Giridih District, Jharkhand 825329, India',
  pinCode: '825329',
  phoneDisplay: '090512 98571',
  phoneHref: 'tel:09051298571',
  whatsappHref:
    'https://wa.me/919051298571?text=Namaste%2C%20I%20would%20like%20to%20inquire%20about%20room%20availability%20and%20tariffs%20at%20Kashliwal%20Sadan%2C%20Birangara.',
  inquiryHours: 'Mon–Sun, 9:00 AM – 5:00 PM',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Kashliwal+Sadan+Birangara+Jharkhand+825329',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Kashliwal%20Sadan%20Birangara%20Jharkhand%20825329&t=&z=14&ie=UTF8&iwloc=&output=embed',
  baseRating: 3.5,
  baseReviewCount: 17,
} as const;

export const IMAGES = {
  hero: '/src/assets/images/hero_kashliwal_sadan_1798560614245.jpg',
  roomAc: '/src/assets/images/room_ac_standard_1798560612650.jpg',
  familySpace: '/src/assets/images/shared_family_hall_1798560614534.jpg',
  parasnathHill: '/src/assets/images/parasnath_hill_path_1798560614963.jpg',
} as const;

export interface RoomOffering {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  iconKey: 'bed' | 'users' | 'car' | 'accessibility' | 'compass';
  featured?: boolean;
}

export const ROOM_OFFERINGS: RoomOffering[] = [
  {
    id: 'ac-non-ac-rooms',
    index: '01',
    title: 'AC & Non-AC Rooms',
    category: 'Accommodation',
    description:
      'Clean, quiet rooms arranged for restful sleep before and after your Parasnath Hill yatra. Both air-conditioned and ventilated non-AC options are available depending on season and availability.',
    highlights: ['Clean bedding & attached washrooms', 'Quiet residential setting', 'Check availability by phone'],
    image: IMAGES.roomAc,
    imageAlt: 'Bright AC guest room at Kashliwal Sadan with two neatly made beds and window overlooking greenery',
    iconKey: 'bed',
    featured: true,
  },
  {
    id: 'family-spaces',
    index: '02',
    title: 'Shared & Family Spaces',
    category: 'Common Areas',
    description:
      'Spacious seating veranda and shared areas where families and pilgrimage groups can gather, rest between journeys, and spend quiet time together.',
    highlights: ['Suitable for families & yatra groups', 'Shaded veranda seating', 'Calm, respectful atmosphere'],
    image: IMAGES.familySpace,
    imageAlt: 'Airy courtyard seating veranda and shared family hall with arched openings',
    iconKey: 'users',
  },
  {
    id: 'car-parking',
    index: '03',
    title: 'On-Site Car Parking',
    category: 'Guest Convenience',
    description:
      'Convenient parking space on or beside the premises for private cars and hired cabs arriving along the Giridih–Madhuban corridor.',
    highlights: ['Suitable for personal vehicles', 'Easy road access from Birangara'],
    iconKey: 'car',
  },
  {
    id: 'wheelchair-access',
    index: '04',
    title: 'Wheelchair Accessibility',
    category: 'Accessibility',
    description:
      'Step-conscious ground-floor access designed to support senior pilgrims and guests using wheelchairs. Please inform us in advance when calling so we can prepare a suitable room.',
    highlights: ['Ground-level room assistance', 'Senior-friendly stay planning'],
    iconKey: 'accessibility',
  },
  {
    id: 'pilgrimage-guidance',
    index: '05',
    title: 'Local Pilgrimage Guidance',
    category: 'Yatra Support',
    description:
      'Practical local pointers for reaching Madhuban and Parasnath Hill trailheads, arranging early morning local transport, and navigating nearby essentials.',
    highlights: ['Madhuban corridor directions', 'Local cab & timing pointers'],
    image: IMAGES.parasnathHill,
    imageAlt: 'Morning mist rising over the forested hills of Parasnath near Madhuban in Jharkhand',
    iconKey: 'compass',
  },
];

export const VISITOR_TIPS = [
  {
    title: 'Carry Valid Government ID',
    detail: 'All adult guests must present an original government-issued photo ID (Aadhaar, Voter ID, Passport, or Driving Licence) during check-in.',
  },
  {
    title: 'Payment Options',
    detail: 'Both UPI and cash payments are accepted at the property. Please confirm any advance requirement during your booking call.',
  },
  {
    title: 'Confirm Before Arrival',
    detail: 'Room tariffs vary by season and pilgrimage peak days. Call between 9:00 AM and 5:00 PM to confirm current rates and check-in rules.',
  },
  {
    title: 'Plan Early for Yatra',
    detail: 'Most pilgrims begin their Parasnath Hill ascent before sunrise. Ask our desk for practical local route and morning transport tips.',
  },
] as const;

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  date: string;
  stayContext: string;
  comment: string;
  source: 'google' | 'guest';
}

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Rajesh Jain',
    rating: 4,
    date: 'February 2026',
    stayContext: 'Family Pilgrimage',
    comment:
      'Simple, clean rooms and a peaceful atmosphere away from market noise. Parking was easy for our car and it worked well as a base before heading toward Madhuban early in the morning.',
    source: 'google',
  },
  {
    id: 'rev-2',
    author: 'Sunita Agarwal',
    rating: 4,
    date: 'January 2026',
    stayContext: 'Senior Group Stay',
    comment:
      'Good calm stay for elderly family members. Ground-floor access made things easier for my father, and calling ahead helped confirm our room timing smoothly.',
    source: 'google',
  },
  {
    id: 'rev-3',
    author: 'Vivek Kumar',
    rating: 3,
    date: 'December 2025',
    stayContext: 'Weekend Yatra',
    comment:
      'Basic no-frills guest house as expected near Birangara. Cleanliness was decent and staff were polite. Best to confirm room type, AC option, and current charges clearly on the phone first.',
    source: 'google',
  },
  {
    id: 'rev-4',
    author: 'Neha Patni',
    rating: 3,
    date: 'November 2025',
    stayContext: 'Overnight Stay',
    comment:
      'Convenient location if you are travelling by road toward Parasnath. Quiet surroundings helped us rest after a long drive. Inquiry desk responds reliably during daytime hours.',
    source: 'google',
  },
];

export const RATING_BREAKDOWN = [
  { stars: 5, percent: 24 },
  { stars: 4, percent: 35 },
  { stars: 3, percent: 24 },
  { stars: 2, percent: 11 },
  { stars: 1, percent: 6 },
] as const;
