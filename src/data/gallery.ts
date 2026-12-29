export type GalleryCategory =
  | 'All'
  | 'Interiors'
  | 'Food'
  | 'Drinks'
  | 'Dining Experience';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  aspect: 'portrait' | 'landscape' | 'square';
  featuredOnHome?: boolean;
}

export const galleryCategories: GalleryCategory[] = [
  'All',
  'Interiors',
  'Food',
  'Drinks',
  'Dining Experience',
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'interior-evening-nook',
    src: '/images/interior-evening-nook.jpg',
    alt: 'Millo warm evening interior featuring a floral inlay round table, amber backlit shelving, and geometric chandelier',
    title: 'Evening Staircase Nook',
    category: 'Interiors',
    aspect: 'portrait',
    featuredOnHome: true,
  },
  {
    id: 'pasta-broccoli-bowl',
    src: '/images/pasta-broccoli-bowl.jpg',
    alt: 'Vegetarian pasta bowl with roasted broccoli, rich orange sauce, olives, and toasted bread rounds at Millo',
    title: 'Signature Plated Bowl',
    category: 'Food',
    aspect: 'landscape',
    featuredOnHome: true,
  },
  {
    id: 'interior-daylight-gallery',
    src: '/images/interior-daylight-gallery.jpg',
    alt: 'Sunlit dining corner at Millo with teal art gallery wall, cane chairs, and indoor greenery',
    title: 'Daylight Gallery Dining Room',
    category: 'Interiors',
    aspect: 'portrait',
    featuredOnHome: true,
  },
  {
    id: 'tacos-guacamole-rack',
    src: '/images/tacos-guacamole-rack.jpg',
    alt: 'Crispy vegetarian tacos topped with avocado, pico de gallo, jalapeño, and side salsa in a bronze wave rack',
    title: 'Tabletop Tacos & Salsa',
    category: 'Food',
    aspect: 'portrait',
    featuredOnHome: true,
  },
  {
    id: 'dining-drinks-nook',
    src: '/images/dining-drinks-nook.jpg',
    alt: 'Chilled drinks and glassware arranged on the floral inlay table beneath Millo’s sculptural chandelier',
    title: 'Drinks & Afternoon Light',
    category: 'Drinks',
    aspect: 'portrait',
    featuredOnHome: true,
  },
  {
    id: 'exterior-arch-entrance',
    src: '/images/exterior-arch-entrance.jpg',
    alt: 'Millo arched wooden entrance at Kamala Mills displaying the terracotta millo wordmark and glowing मिलो signage',
    title: 'The Entrance at Times Tower',
    category: 'Dining Experience',
    aspect: 'portrait',
    featuredOnHome: true,
  },
  {
    id: 'pizza-mushroom-arugula',
    src: '/images/pizza-mushroom-arugula.jpg',
    alt: 'Hand reaching for a slice of thin-crust mushroom and arugula pizza on a Millo engraved wooden board',
    title: 'Shared Thin-Crust Pizza',
    category: 'Food',
    aspect: 'square',
  },
  {
    id: 'pizza-margherita-basil',
    src: '/images/pizza-margherita-basil.jpg',
    alt: 'Classic vegetarian thin-crust pizza topped with fresh basil leaves on a dark round platter',
    title: 'Basil Thin-Crust Pizza',
    category: 'Food',
    aspect: 'square',
  },
  {
    id: 'pizza-paneer-veggie',
    src: '/images/pizza-paneer-veggie.jpg',
    alt: 'Thin-crust paneer and vegetable pizza paired with a tall chilled lemon drink',
    title: 'Pizza & Chilled Refreshment',
    category: 'Food',
    aspect: 'square',
  },
  {
    id: 'exterior-night-festive',
    src: '/images/exterior-night-festive.jpg',
    alt: 'Millo exterior illuminated at night with seasonal decor and glowing मिलो Kitchen & Bar signage',
    title: 'Kamala Mills Evenings',
    category: 'Dining Experience',
    aspect: 'portrait',
  },
];
