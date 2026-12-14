/* ==========================================================================
   EDITABLE CONFIGURATION & CONTENT (Update before going live)
   ========================================================================== */

export const SCRIPT_URL = 'PASTE_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE';
export const WHATSAPP_NUMBER = '91XXXXXXXXXX';

export const BUSINESS_DETAILS = {
  name: 'Zaika Shimla',
  tagline: 'Flavours of Punjab, in the heart of Shimla',
  cuisine: 'Punjabi / North Indian, Mughlai, Chinese, Biryani',
  rating: '4.3',
  reviewCount: 264,
  priceRange: '₹400–600 per person',
  address: 'Circular Road, Longwood, Shimla, Himachal Pradesh 171003',
  shortLocation: 'Circular Road · Longwood',
  phoneDisplay: '080917 06137',
  phoneTel: '08091706137',
  hours: 'Open daily, closes 2 AM',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Zaika+Shimla+Circular+Road+Longwood+Shimla+Himachal+Pradesh+171003',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Zaika+Shimla+Circular+Road+Longwood&output=embed',
  // REPLACE IMAGE: Replace hero image URL with Zaika Shimla's own signature table spread photo (with owner's permission)
  heroImage: {
    src: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1800&q=85',
    alt: 'Rich Punjabi curry bowls, freshly baked tandoori naan, and aromatic accompaniments on a warm dining table',
  },
  // REPLACE ATTRIBUTION: Replace [Your Name] with your name/studio before launch
  demoAttribution: '[Your Name]',
};

// REPLACE IMAGES & PRICES: Replace Unsplash photos with Zaika Shimla's own dish photos (with owner's permission) and confirm exact prices
export const SIGNATURE_DISHES = [
  {
    id: 'butter-chicken',
    name: 'Butter Chicken',
    badge: 'House Favourite',
    badgeStyle: 'bg-maroon text-cream',
    veg: false,
    price: 420,
    description:
      'Tandoor-roasted chicken simmered in a velvety tomato, butter and kasuri methi makhani gravy.',
    image:
      'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
    alt: 'Bowl of creamy Punjabi Butter Chicken garnished with fresh cream and kasuri methi',
  },
  {
    id: 'chicken-biryani',
    name: 'Chicken Biryani',
    badge: 'Slow Dum Cooked',
    badgeStyle: 'bg-charcoal/85 text-turmeric',
    veg: false,
    price: 360,
    description:
      'Aged long-grain basmati rice layered with marinated chicken, whole spices, saffron and raita.',
    image:
      'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
    alt: 'Fragrant saffron Chicken Dum Biryani served with golden fried onions and fresh herbs',
  },
  {
    id: 'stuffed-parathas',
    name: 'Stuffed Parathas',
    badge: 'Dhaba Classic',
    badgeStyle: 'bg-turmeric text-charcoal font-bold',
    veg: true,
    price: 130,
    description:
      'Crisp whole-wheat parathas generously filled with spiced aloo, gobhi or paneer, topped with makhan.',
    image:
      'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
    alt: 'Crisp golden Punjabi stuffed parathas served hot off the griddle with butter and accompaniments',
  },
  {
    id: 'masala-chai',
    name: 'Masala Chai',
    badge: 'Hill-Station Warmth',
    badgeStyle: 'bg-wood text-cream',
    veg: true,
    price: 60,
    description:
      'Rich milk tea simmered with crushed green cardamom, fresh ginger and cloves for cool Shimla nights.',
    image:
      'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=800&q=80',
    alt: 'Steaming cup of aromatic Indian Masala Chai brewed with cardamom and ginger',
  },
];

export const MENU_CATEGORIES = [
  'Starters',
  'Mains',
  'Breads',
  'Rice & Biryani',
  'Chinese',
  'Drinks',
];

// Single editable Menu Array (5–6 realistic items per category, prices in ₹)
export const MENU_ITEMS = [
  // --- Starters ---
  {
    id: 'st-1',
    category: 'Starters',
    name: 'Tandoori Chicken (Half)',
    description:
      'Bone-in chicken marinated overnight in hung curd, Kashmiri chilli and roasted spices, char-grilled in the clay oven.',
    price: 340,
    veg: false,
    tag: 'Popular',
  },
  {
    id: 'st-2',
    category: 'Starters',
    name: 'Paneer Tikka Shashlik',
    description:
      'Soft cottage cheese cubes skewered with bell peppers, onions and ajwain-spiced tandoori marinade.',
    price: 290,
    veg: true,
    tag: 'Bestseller',
  },
  {
    id: 'st-3',
    category: 'Starters',
    name: 'Murg Malai Tikka',
    description:
      'Melt-in-mouth boneless chicken morsels glazed with cream, cheese, cardamom and white pepper.',
    price: 350,
    veg: false,
  },
  {
    id: 'st-4',
    category: 'Starters',
    name: 'Hara Bhara Kebab',
    description:
      'Crisp pan-seared spinach, green pea and spiced potato patties served with fresh mint chutney.',
    price: 240,
    veg: true,
  },
  {
    id: 'st-5',
    category: 'Starters',
    name: 'Amritsari Chicken Pakora',
    description:
      'Crisp gram-flour battered chicken fritters tossed with chaat masala and ginger juliennes.',
    price: 320,
    veg: false,
  },
  {
    id: 'st-6',
    category: 'Starters',
    name: 'Tandoori Stuffed Mushroom',
    description:
      'Button mushrooms filled with spiced cheese and herbs, roasted smoky in the tandoor.',
    price: 270,
    veg: true,
  },

  // --- Mains ---
  {
    id: 'mn-1',
    category: 'Mains',
    name: 'Zaika Special Butter Chicken',
    description:
      'Our signature tandoori chicken simmered in rich tomato, makhan and kasuri methi gravy.',
    price: 420,
    veg: false,
    tag: 'Signature',
  },
  {
    id: 'mn-2',
    category: 'Mains',
    name: 'Dal Makhani',
    description:
      'Whole black urad lentils slow-simmered overnight on gentle heat, finished with cream and white butter.',
    price: 280,
    veg: true,
    tag: 'Must Try',
  },
  {
    id: 'mn-3',
    category: 'Mains',
    name: 'Kadhai Chicken',
    description:
      'Succulent chicken cooked with freshly pounded coriander seeds, whole red chillies and crunchy capsicum.',
    price: 390,
    veg: false,
  },
  {
    id: 'mn-4',
    category: 'Mains',
    name: 'Paneer Lababdar',
    description:
      'Cottage cheese cubes in a luscious Mughlai tomato-onion and cashew gravy with grated paneer.',
    price: 330,
    veg: true,
  },
  {
    id: 'mn-5',
    category: 'Mains',
    name: 'Mutton Rogan Josh',
    description:
      'Tender bone-in goat meat braised slow with aromatic whole spices, caramelized onions and Kashmiri mirch.',
    price: 460,
    veg: false,
  },
  {
    id: 'mn-6',
    category: 'Mains',
    name: 'Sarsoniyan Palak Paneer',
    description:
      'Fresh cottage cheese simmered in tempered spinach puree with roasted garlic and cumin.',
    price: 310,
    veg: true,
  },

  // --- Breads ---
  {
    id: 'br-1',
    category: 'Breads',
    name: 'Stuffed Aloo / Paneer Paratha',
    description:
      'Hearty whole-wheat griddle flatbread stuffed with spiced potato or paneer, served with butter and curd.',
    price: 130,
    veg: true,
    tag: 'Signature',
  },
  {
    id: 'br-2',
    category: 'Breads',
    name: 'Butter Garlic Naan',
    description:
      'Leavened tandoor-baked flatbread topped with minced roasted garlic, coriander and melted butter.',
    price: 85,
    veg: true,
  },
  {
    id: 'br-3',
    category: 'Breads',
    name: 'Laccha Paratha',
    description:
      'Flaky multi-layered whole-wheat tandoori paratha brushed with Desi ghee.',
    price: 75,
    veg: true,
  },
  {
    id: 'br-4',
    category: 'Breads',
    name: 'Amritsari Kulcha',
    description:
      'Crisp tandoor-baked stuffed bread seasoned with crushed pomegranate seeds and coriander.',
    price: 110,
    veg: true,
  },
  {
    id: 'br-5',
    category: 'Breads',
    name: 'Tandoori Butter Roti',
    description:
      'Traditional whole-wheat clay-oven roti brushed warm with butter.',
    price: 40,
    veg: true,
  },
  {
    id: 'br-6',
    category: 'Breads',
    name: 'Mughlai Keema Naan',
    description:
      'Soft tandoori naan stuffed with spiced minced chicken and herbs, served with gravy.',
    price: 160,
    veg: false,
  },

  // --- Rice & Biryani ---
  {
    id: 'rb-1',
    category: 'Rice & Biryani',
    name: 'Hyderabadi Chicken Dum Biryani',
    description:
      'Aromatic aged basmati layered with spiced chicken, saffron, mint and fried shallots, served with raita.',
    price: 360,
    veg: false,
    tag: 'Signature',
  },
  {
    id: 'rb-2',
    category: 'Rice & Biryani',
    name: 'Mughlai Mutton Biryani',
    description:
      'Slow-cooked tender mutton pieces sealed on dum with fragrant saffron rice and whole garam masala.',
    price: 440,
    veg: false,
  },
  {
    id: 'rb-3',
    category: 'Rice & Biryani',
    name: 'Subz Tarkari Dum Biryani',
    description:
      'Seasonal garden vegetables and paneer cubes layered with spiced basmati rice and caramelized onions.',
    price: 290,
    veg: true,
  },
  {
    id: 'rb-4',
    category: 'Rice & Biryani',
    name: 'Egg Masala Biryani',
    description:
      'Spiced roasted eggs simmered in masala and layered with fragrant basmati rice.',
    price: 310,
    veg: false,
  },
  {
    id: 'rb-5',
    category: 'Rice & Biryani',
    name: 'Kashmiri Peas Pulao',
    description:
      'Fragrant basmati rice tossed with green peas, cumin, cashews and mild whole spices.',
    price: 210,
    veg: true,
  },
  {
    id: 'rb-6',
    category: 'Rice & Biryani',
    name: 'Roasted Jeera Rice',
    description:
      'Fluffy long-grain basmati tempered with crackling cumin seeds and fresh coriander.',
    price: 170,
    veg: true,
  },

  // --- Chinese ---
  {
    id: 'ch-1',
    category: 'Chinese',
    name: 'Chilli Chicken (Dry / Gravy)',
    description:
      'Wok-tossed crispy chicken dices in fiery soy-garlic sauce with green chillies and bell peppers.',
    price: 330,
    veg: false,
    tag: 'Popular',
  },
  {
    id: 'ch-2',
    category: 'Chinese',
    name: 'Chilli Paneer Dry',
    description:
      'Golden-fried paneer cubes tossed on high flame with scallions, capsicum and tangy chilli-garlic glaze.',
    price: 290,
    veg: true,
  },
  {
    id: 'ch-3',
    category: 'Chinese',
    name: 'Veg Manchurian Gravy',
    description:
      'Crisp minced vegetable dumplings simmered in savoury ginger, garlic and coriander soy sauce.',
    price: 260,
    veg: true,
  },
  {
    id: 'ch-4',
    category: 'Chinese',
    name: 'Chicken Hakka Noodles',
    description:
      'Street-style wok-seared noodles tossed with shredded chicken, crunchy julienned veggies and black pepper.',
    price: 270,
    veg: false,
  },
  {
    id: 'ch-5',
    category: 'Chinese',
    name: 'Schezwan Veg Fried Rice',
    description:
      'Fragrant wok-tossed rice with crunchy vegetables and house-made smoky Schezwan chilli paste.',
    price: 240,
    veg: true,
  },
  {
    id: 'ch-6',
    category: 'Chinese',
    name: 'Crispy Honey Chilli Potato',
    description:
      'Crunchy potato fingers glazed in sweet-and-spicy chilli sauce topped with toasted sesame seeds.',
    price: 230,
    veg: true,
  },

  // --- Drinks ---
  {
    id: 'dr-1',
    category: 'Drinks',
    name: 'Shimla Special Masala Chai',
    description:
      'Piping-hot Assam tea brewed slow with crushed cardamom, ginger and rich milk.',
    price: 60,
    veg: true,
    tag: 'Signature',
  },
  {
    id: 'dr-2',
    category: 'Drinks',
    name: 'Punjabi Sweet Patiala Lassi',
    description:
      'Thick, hand-churned creamy yogurt lassi topped with malai and chopped pistachios.',
    price: 120,
    veg: true,
    tag: 'Popular',
  },
  {
    id: 'dr-3',
    category: 'Drinks',
    name: 'Roasted Jeera Chaas',
    description:
      'Refreshing spiced buttermilk seasoned with roasted cumin, black salt and fresh mint.',
    price: 90,
    veg: true,
  },
  {
    id: 'dr-4',
    category: 'Drinks',
    name: 'Fresh Lime Soda (Sweet / Salted)',
    description:
      'Zesty freshly squeezed lime topped with chilled sparkling soda and masala.',
    price: 95,
    veg: true,
  },
  {
    id: 'dr-5',
    category: 'Drinks',
    name: 'Hot Badam Kesari Milk',
    description:
      'Warm saffron-infused milk simmered with crushed almonds and green cardamom for chilly nights.',
    price: 140,
    veg: true,
  },
];

// REPLACE IMAGES: Update gallery image URLs below with Zaika Shimla's own photographs (with owner's permission)
export const GALLERY_IMAGES = [
  {
    id: 'gal-1',
    thumb:
      'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1000&q=80',
    full:
      'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1400&q=85',
    alt: 'Punjabi Feast & Tandoori Breads — rich curries served with fresh garlic naan',
    caption: 'Punjabi Feast & Tandoori Breads',
  },
  {
    id: 'gal-2',
    thumb:
      'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=1000&q=80',
    full:
      'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=1400&q=85',
    alt: 'Signature Butter Chicken in smooth makhani gravy topped with cream',
    caption: 'Signature Butter Chicken',
  },
  {
    id: 'gal-3',
    thumb:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
    full:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85',
    alt: 'Warmly lit, clean and welcoming restaurant dining space set for guests',
    caption: 'Warm & Welcoming Dining Space on Circular Road',
  },
  {
    id: 'gal-4',
    thumb:
      'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=1000&q=80',
    full:
      'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=1400&q=85',
    alt: 'Cubes of fresh paneer simmered in spiced North Indian tomato-cashew gravy',
    caption: 'Paneer Lababdar & Vegetarian Classics',
  },
  {
    id: 'gal-5',
    thumb:
      'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1000&q=80',
    full:
      'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1400&q=85',
    alt: 'Aromatic Dum Biryani garnished with crispy shallots and fresh coriander',
    caption: 'Aromatic Saffron Dum Biryani',
  },
  {
    id: 'gal-6',
    thumb:
      'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1000&q=80',
    full:
      'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1400&q=85',
    alt: 'Char-grilled Chicken Tikka Masala served alongside warm tandoori flatbread',
    caption: 'Mughlai Tikka & Rich Gravies',
  },
];

// PLACEHOLDER REVIEWS: Paraphrased sample cards based on real review highlights.
// Replace these 3 entries with actual customer reviews from Google Business Profile before launch.
export const SAMPLE_REVIEWS = [
  {
    id: 'rev-1',
    reviewer: 'Sample Guest Review · Family Traveller',
    rating: 5,
    tag: 'Butter Chicken & Flavour',
    comment:
      'Stopped in after an evening walk near Longwood and loved the rich, balanced flavours. The Butter Chicken and hot garlic naans were spot on — comforting Punjabi food in the hills.',
  },
  {
    id: 'rev-2',
    reviewer: 'Sample Guest Review · Late-Night Diner',
    rating: 4,
    tag: 'Open Late & Professional Service',
    comment:
      'Finding freshly cooked North Indian food late at night in Shimla is rare, and Zaika delivered. Polite, professional staff and quick service even well past midnight.',
  },
  {
    id: 'rev-3',
    reviewer: 'Sample Guest Review · Local Visitor',
    rating: 5,
    tag: 'Clean & Welcoming Space',
    comment:
      'Very clean dining area with warm hospitality. Portions fit the ₹400–600 per person range well, and both the Chicken Biryani and stuffed parathas tasted fresh and flavourful.',
  },
];

export const OCCASION_OPTIONS = [
  'None',
  'Birthday',
  'Anniversary',
  'Family dinner',
  'Business',
  'Other',
];
