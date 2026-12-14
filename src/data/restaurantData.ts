export const RESTAURANT_INFO = {
  name: 'Saubhagya Restaurant & Banquet',
  shortName: 'Saubhagya',
  city: 'Dholka, Gujarat',
  address: 'Saubhagya Restaurant & Banquet Hall, Near Main Highway Road, Dholka, Dist. Ahmedabad, Gujarat 382225',
  phoneDisplay: '+91 96245 74526',
  phoneRaw: '919624574526',
  telHref: 'tel:+919624574526',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Saubhagya+Restaurant+Dholka+Gujarat',
  hours: '11:00 AM – 11:00 PM · Open All Days',
  freeDeliveryMin: 499,
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${RESTAURANT_INFO.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export type MenuCategory =
  | 'All'
  | 'Thali & Combos'
  | 'Punjabi & Paneer'
  | 'Starters & Tandoor'
  | 'Rice & Biryani'
  | 'Breads & Beverages';

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Thali & Combos',
  'Punjabi & Paneer',
  'Starters & Tandoor',
  'Rice & Biryani',
  'Breads & Beverages',
];

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  price: number;
  serving: string;
  description: string;
  image?: string;
  signature?: boolean;
  spiceNote?: string;
}

export const IMAGES = {
  heroDining: '/src/assets/images/hero_saubhagya_dining_1797277255084.jpg',
  royalThali: '/src/assets/images/dish_royal_thali_1797277253801.jpg',
  paneerTikka: '/src/assets/images/dish_paneer_tikka_platter_1797277255055.jpg',
  banquetHall: '/src/assets/images/banquet_hall_interior_1797277255138.jpg',
  biryaniFeast: '/src/assets/images/dish_biryani_feast_1797277255329.jpg',
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'saubhagya-royal-thali',
    name: 'Saubhagya Royal Gujarati & Punjabi Thali',
    category: 'Thali & Combos',
    price: 290,
    serving: 'Full Meal · 1 Person',
    description:
      'Paneer sabzi, seasonal Kathiyawadi curry, dal tadka, jeera rice, 3 butter rotis or 2 naan, farsan, raita, papad, and warm gulab jamun.',
    image: IMAGES.royalThali,
    signature: true,
    spiceNote: 'Medium · Pure Veg',
  },
  {
    id: 'tandoori-paneer-tikka',
    name: 'Charcoal Tandoori Paneer Tikka',
    category: 'Starters & Tandoor',
    price: 260,
    serving: '8 Pieces · With Mint Chutney',
    description:
      'Soft malai paneer cubes marinated in hung curd, Kashmiri chilli, and roasted ajwain, finished over charcoal with bell peppers.',
    image: IMAGES.paneerTikka,
    signature: true,
    spiceNote: 'Medium Spice · Pure Veg',
  },
  {
    id: 'handi-dum-biryani',
    name: 'Saffron Handi Veg Dum Biryani',
    category: 'Rice & Biryani',
    price: 240,
    serving: '550g Earthen Handi',
    description:
      'Long-grain basmati rice slow-cooked on dum with saffron, cashews, caramelized onions, and whole spices, served with boondi raita.',
    image: IMAGES.biryaniFeast,
    signature: true,
    spiceNote: 'Aromatic · Pure Veg',
  },
  {
    id: 'deluxe-punjabi-combo',
    name: 'Executive Punjabi Lunch Combo',
    category: 'Thali & Combos',
    price: 220,
    serving: 'Packed Meal Box',
    description:
      'Paneer Butter Masala, Dal Fry, Jeera Rice, 2 Butter Tandoori Roti, roasted papad, salad, and sweet.',
    spiceNote: 'Mild · Pure Veg',
  },
  {
    id: 'kathiyawadi-special-thali',
    name: 'Dholka Special Kathiyawadi Thali',
    category: 'Thali & Combos',
    price: 240,
    serving: 'Traditional Meal',
    description:
      'Sev Tameta, Lasaniya Bataka, Bajra Rotlo with white butter, Khichdi-Kadhi, roasted papad, and masala chaas.',
    spiceNote: 'Authentic Spice · Pure Veg',
  },
  {
    id: 'paneer-butter-masala',
    name: 'Paneer Butter Masala',
    category: 'Punjabi & Paneer',
    price: 250,
    serving: '350g · Serves 2',
    description:
      'Fresh cottage cheese simmered in velvety tomato-cashew gravy finished with kasuri methi and white butter.',
    spiceNote: 'Mild & Rich · Pure Veg',
  },
  {
    id: 'kaju-curry-masala',
    name: 'Shahi Kaju Curry',
    category: 'Punjabi & Paneer',
    price: 290,
    serving: '350g · Serves 2',
    description:
      'Whole golden roasted cashews cooked in rich saffron and browned-onion royal gravy.',
    spiceNote: 'Rich Mild · Pure Veg',
  },
  {
    id: 'paneer-angara',
    name: 'Smoky Paneer Angara',
    category: 'Punjabi & Paneer',
    price: 270,
    serving: '350g · Serves 2',
    description:
      'Char-smoked spicy paneer preparation with crushed coriander, roasted garlic, and capsicum.',
    spiceNote: 'Spicy · Pure Veg',
  },
  {
    id: 'dal-tadka-double',
    name: 'Desi Ghee Double Dal Tadka',
    category: 'Punjabi & Paneer',
    price: 180,
    serving: '350g · Serves 2',
    description:
      'Yellow toor and moong lentils tempered twice with pure ghee, cumin, hing, and whole red chillies.',
    spiceNote: 'Comfort · Pure Veg',
  },
  {
    id: 'hara-bhara-kabab',
    name: 'Crispy Hara Bhara Kabab',
    category: 'Starters & Tandoor',
    price: 200,
    serving: '8 Pieces',
    description:
      'Spinach, green peas, and roasted chana patties stuffed with cashew-paneer filling, served crisp with chutney.',
    spiceNote: 'Mild · Pure Veg',
  },
  {
    id: 'crispy-veg-manchurian',
    name: 'Veg Manchurian Dry',
    category: 'Starters & Tandoor',
    price: 190,
    serving: '300g Portion',
    description:
      'Crisp vegetable dumplings tossed in wok-seared garlic, spring onion, and soy-chilli glaze.',
    spiceNote: 'Indo-Chinese · Pure Veg',
  },
  {
    id: 'jeera-rice-bowl',
    name: 'Basmati Jeera Pulao',
    category: 'Rice & Biryani',
    price: 150,
    serving: '400g Portion',
    description:
      'Fluffy aged basmati rice tempered with roasted cumin seeds, whole cardamom, and fresh coriander.',
    spiceNote: 'Mild · Pure Veg',
  },
  {
    id: 'butter-garlic-naan',
    name: 'Butter Garlic Naan',
    category: 'Breads & Beverages',
    price: 65,
    serving: '1 Large Piece',
    description:
      'Clay-oven baked leavened flatbread brushed generously with melted butter and roasted garlic.',
    spiceNote: 'Fresh Tandoor',
  },
  {
    id: 'butter-tandoori-roti',
    name: 'Whole Wheat Butter Tandoori Roti',
    category: 'Breads & Beverages',
    price: 35,
    serving: '1 Piece',
    description:
      'Crisp whole wheat roti baked inside our charcoal clay tandoor and brushed with fresh butter.',
    spiceNote: 'Whole Wheat',
  },
  {
    id: 'dry-fruit-lassi',
    name: 'Kesar Dry-Fruit Lassi',
    category: 'Breads & Beverages',
    price: 90,
    serving: '300ml Chilled Glass',
    description:
      'Thick hand-churned sweet curd blended with Kashmiri saffron, cardamom, and crushed almonds & pistachios.',
    spiceNote: 'Chilled · Pure Veg',
  },
  {
    id: 'masala-chaas',
    name: 'Traditional Masala Chaas',
    category: 'Breads & Beverages',
    price: 45,
    serving: '300ml Glass',
    description:
      'Refreshing spiced buttermilk tempered with roasted cumin, black salt, mint, and green coriander.',
    spiceNote: 'Cooling · Pure Veg',
  },
];

export interface HallPackage {
  id: string;
  code: string;
  name: string;
  capacity: string;
  startingPrice: string;
  idealFor: string;
  highlights: string[];
}

export const HALL_SPACES: HallPackage[] = [
  {
    id: 'grand-banquet-hall',
    code: '01',
    name: 'Saubhagya Grand AC Banquet Hall',
    capacity: '150 – 450 Guests',
    startingPrice: 'Starting ₹380 / plate',
    idealFor: 'Engagement, Wedding Reception, Ring Ceremony & Corporate Meets',
    highlights: [
      'Central air-conditioning with backup power',
      'Elevated stage, sound system & custom floral mandap decor',
      'Dedicated pure-veg buffet setup & hospitality stewards',
    ],
  },
  {
    id: 'celebration-lounge',
    code: '02',
    name: 'Family Celebration & Party Hall',
    capacity: '40 – 120 Guests',
    startingPrice: 'Starting ₹320 / plate',
    idealFor: 'Birthday Parties, Anniversaries, Baby Showers & Kitty Parties',
    highlights: [
      'Private soundproof AC dining hall with round-table seating',
      'Custom cake table, balloon/floral styling & projector support',
      'Flexible Gujarati, Punjabi & Jain menu packages',
    ],
  },
  {
    id: 'outdoor-catering',
    code: '03',
    name: 'Dholka Event & Outdoor Catering',
    capacity: '200 – 800+ Guests',
    startingPrice: 'Custom Per-Plate Quote',
    idealFor: 'Home Weddings, Temple Feasts & Community Gatherings Across Dholka',
    highlights: [
      'Live Tandoor, Dosa, and Chaat counters prepared on-site',
      'Hygienic brass & stainless chafing service with trained staff',
      'Separate pure Jain & Swaminarayan kitchen preparation available',
    ],
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  aspect: 'wide' | 'square';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-dining',
    title: 'Warm Family Dining Room',
    category: 'Restaurant Ambiance',
    caption: 'Comfortable teakwood seating for families and groups in the heart of Dholka.',
    image: IMAGES.heroDining,
    aspect: 'wide',
  },
  {
    id: 'gal-banquet',
    title: 'Grand AC Banquet Setup',
    category: 'Hall & Celebrations',
    caption: 'Chandelier-lit celebration space dressed for engagements, birthdays, and receptions.',
    image: IMAGES.banquetHall,
    aspect: 'square',
  },
  {
    id: 'gal-thali',
    title: 'Saubhagya Royal Thali',
    category: 'Signature Dishes',
    caption: 'Balanced pure vegetarian platter served fresh in traditional brassware.',
    image: IMAGES.royalThali,
    aspect: 'square',
  },
  {
    id: 'gal-tikka',
    title: 'Charcoal Tandoori Platters',
    category: 'Starters & Tandoor',
    caption: 'Live clay-oven paneer tikka, seekh, and stuffed tandoori naan.',
    image: IMAGES.paneerTikka,
    aspect: 'square',
  },
  {
    id: 'gal-biryani',
    title: 'Handi Dum Biryani',
    category: 'Rice & Specials',
    caption: 'Saffron-infused basmati dum biryani sealed and served hot in clay handi.',
    image: IMAGES.biryaniFeast,
    aspect: 'square',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Bharatbhai Patel',
    role: 'Hosted Daughter’s Engagement (320 Guests)',
    quote:
      'We booked the Saubhagya Grand Banquet Hall for 320 guests in Dholka. Every relative praised the warm Punjabi subzis, fresh tandoori rotis, and smooth hall management from welcome drinks to dessert.',
  },
  {
    name: 'Neha & Chirag Shah',
    role: 'Regular Family Takeaway & Birthday Party',
    quote:
      'Ordering dinner on WhatsApp is effortless and always arrives piping hot. Last month we also hosted our son’s 5th birthday party in their private AC lounge—clean, spacious, and great value.',
  },
  {
    name: 'Maheshbhai Parmar',
    role: 'Local Business Owner, Dholka',
    quote:
      'Our go-to place in Dholka for pure vegetarian business lunches and festival catering. Consistent taste, hygienic kitchen, and polite staff every single time.',
  },
];
