export interface RestaurantInfo {
  name: string;
  hindiName: string;
  category: string;
  city: string;
  area: string;
  address: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  openingHoursDisplay: string;
  openingHoursShort: string;
  rating: string;
  reviewCount: number;
  mapsDirectionsUrl: string;
  mapsEmbedUrl: string;
  /** Replace with Millo's official transparent logo PNG/SVG path once supplied. */
  logoImageSrc: string | null;
  /** Replace with Millo's official Instagram profile URL once confirmed. */
  instagramUrl: string | null;
  instagramHandlePlaceholder: string;
  /** Replace with the path or URL to Millo's official PDF menu once supplied. */
  menuPdfUrl: string | null;
  /** Configurable reservation time slots (edit according to Millo's service hours). */
  reservationTimeSlots: string[];
  maxOnlineGuests: number;
}

export const restaurantInfo: RestaurantInfo = {
  name: 'Millo',
  hindiName: 'मिलो',
  category: 'Premium Vegetarian Restaurant',
  city: 'Mumbai',
  area: 'Kamala Mills, Lower Parel',
  address:
    'Ground Floor, Times Tower, Kamala Mills Compound, Lower Parel, Mumbai, Maharashtra 400013',
  phoneDisplay: '+91 98088 06806',
  phoneHref: 'tel:+919808806806',
  whatsappNumber: '919808806806',
  whatsappDefaultMessage:
    'Hello Millo! I would like to enquire about a table reservation.',
  openingHoursDisplay: 'Open daily, closing at 12:00 AM',
  openingHoursShort: 'Daily · Until 12:00 AM',
  rating: '4.3',
  reviewCount: 554,
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Millo+Ground+Floor+Times+Tower+Kamala+Mills+Compound+Lower+Parel+Mumbai+Maharashtra+400013',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Times%20Tower%20Kamala%20Mills%20Compound%20Lower%20Parel%20Mumbai%20400013&t=&z=16&ie=UTF8&iwloc=&output=embed',
  logoImageSrc: null,
  instagramUrl: null,
  instagramHandlePlaceholder: 'Official Instagram handle pending',
  menuPdfUrl: null,
  reservationTimeSlots: [
    '12:30 PM',
    '1:00 PM',
    '1:30 PM',
    '2:00 PM',
    '2:30 PM',
    '3:00 PM',
    '6:30 PM',
    '7:00 PM',
    '7:30 PM',
    '8:00 PM',
    '8:30 PM',
    '9:00 PM',
    '9:30 PM',
    '10:00 PM',
    '10:30 PM',
    '11:00 PM',
  ],
  maxOnlineGuests: 12,
};

export const reviewHighlights = [
  {
    number: '01',
    title: 'Excellent food and ambience',
    summary: 'Praised across guest feedback for pairing global vegetarian cooking with an inviting, contemporary setting.',
  },
  {
    number: '02',
    title: 'Beautiful crockery and food presentation',
    summary: 'Thoughtful plating and curated tableware shape every course from first arrival to the final pour.',
  },
  {
    number: '03',
    title: 'Global vegetarian dishes',
    summary: 'A world-inspired vegetarian table crafted for unhurried lunches, evening catch-ups, and family dinners.',
  },
] as const;

export function buildWhatsAppUrl(message?: string): string {
  const text = message ?? restaurantInfo.whatsappDefaultMessage;
  return `https://wa.me/${restaurantInfo.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
