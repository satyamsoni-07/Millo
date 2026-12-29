export type MenuCategory =
  | 'All'
  | 'Small Plates & Bites'
  | 'Sushi'
  | 'Artisan Plates & Pizzas'
  | 'Signature Selection';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  isSignature: boolean;
  isVegetarian: true;
  /** Keep null until official description/ingredients are supplied by Millo. */
  description: string | null;
  /** Keep null until official INR price is supplied by Millo (e.g. '₹650'). */
  priceLabel: string | null;
  /** Only set when an actual matching photograph of this dish has been provided. */
  image: string | null;
  imageAlt: string;
  photoNote?: string;
}

/**
 * Editable menu data file.
 * No prices, ingredients, or dish descriptions have been invented.
 * Update `description`, `priceLabel`, and `image` once Millo provides the official menu sheet.
 */
export const menuCategories: MenuCategory[] = [
  'All',
  'Small Plates & Bites',
  'Sushi',
  'Artisan Plates & Pizzas',
];

export const menuItems: MenuItem[] = [
  {
    id: 'tempura-sushi',
    name: 'Tempura Sushi',
    category: 'Sushi',
    isSignature: true,
    isVegetarian: true,
    description: null,
    priceLabel: null,
    image: null,
    imageAlt: 'Tempura Sushi at Millo',
  },
  {
    id: 'broccoli-hummus-tartine',
    name: 'Broccoli Hummus Tartine',
    category: 'Small Plates & Bites',
    isSignature: true,
    isVegetarian: true,
    description: null,
    priceLabel: null,
    image: null,
    imageAlt: 'Broccoli Hummus Tartine at Millo',
  },
  {
    id: 'mexican-tacodillas',
    name: 'Mexican Tacodillas',
    category: 'Small Plates & Bites',
    isSignature: true,
    isVegetarian: true,
    description: null,
    priceLabel: null,
    image: '/images/tacos-guacamole-rack.jpg',
    imageAlt: 'Crispy vegetarian tacos topped with avocado and salsa served in a wave rack at Millo',
    photoNote: 'Photograph from Millo gallery — confirm exact dish pairing before publishing.',
  },
  {
    id: 'spanakopita',
    name: 'Spanakopita',
    category: 'Small Plates & Bites',
    isSignature: true,
    isVegetarian: true,
    description: null,
    priceLabel: null,
    image: null,
    imageAlt: 'Spanakopita at Millo',
  },
  {
    id: 'millo-pizza',
    name: 'Millo Pizza',
    category: 'Artisan Plates & Pizzas',
    isSignature: true,
    isVegetarian: true,
    description: null,
    priceLabel: null,
    image: '/images/pizza-mushroom-arugula.jpg',
    imageAlt: 'Thin-crust vegetarian pizza served on Millo branded wooden board',
    photoNote: 'Photograph from Millo gallery — confirm exact pizza variant before publishing.',
  },
  {
    id: 'avocado-cream-cheese-sushi',
    name: 'Avocado Cream Cheese Sushi',
    category: 'Sushi',
    isSignature: true,
    isVegetarian: true,
    description: null,
    priceLabel: null,
    image: null,
    imageAlt: 'Avocado Cream Cheese Sushi at Millo',
  },
  {
    id: 'chilaquiles-filo-cups',
    name: 'Chilaquiles Filo Cups',
    category: 'Small Plates & Bites',
    isSignature: true,
    isVegetarian: true,
    description: null,
    priceLabel: null,
    image: null,
    imageAlt: 'Chilaquiles Filo Cups at Millo',
  },
];

export const signatureDishes = menuItems.filter((item) => item.isSignature);
