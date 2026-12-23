export const STORE_INFO = {
  name: 'Balaji Handloom House',
  tagline: 'Home Furnishings & Heritage Handlooms',
  address: '# 4-2-453/2, Beside Badi Chawdi Police Station Lane, Ramkote, Sultan Bazar, Hyderabad, Telangana 500095',
  phone: '9989189290',
  whatsapp: '917674939354',
  whatsappDisplay: '+91 76749 39354',
  instagram: 'https://www.instagram.com/balajihandloomhouse123/',
  instagramHandle: '@balajihandloomhouse123',
  timings: 'Mon–Sat: 11:00 AM – 9:00 PM | Sun: 11:00 AM – 3:00 PM',
  openHour: 11,
  closeHour: 21,
  sundayCloseHour: 15,
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Balaji+Handloom+House+Ramkote+Sultan+Bazar+Hyderabad+500095',
  mapsEmbedUrl: 'https://maps.google.com/maps?q=Balaji+Handloom+House+Ramkote+Sultan+Bazar+Hyderabad+500095&t=&z=16&ie=UTF8&iwloc=&output=embed',
};

export type CategoryKey =
  | 'All'
  | 'Bedsheets'
  | 'Comforters'
  | 'Blankets'
  | 'Dining & Table'
  | 'Curtains & Cushions'
  | 'Towels & Gifting';

export const CATEGORY_TABS: CategoryKey[] = [
  'All',
  'Bedsheets',
  'Comforters',
  'Blankets',
  'Dining & Table',
  'Curtains & Cushions',
  'Towels & Gifting',
];

export type CatalogProduct = {
  id: string;
  name: string;
  category: Exclude<CategoryKey, 'All'>;
  image: string;
  badge?: string;
  fabric: string;
  sizes: string[];
  description: string;
};

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: 'percal-block-print',
    name: 'Percal Block Print Bedsheet',
    category: 'Bedsheets',
    image: '/images/cat-bedsheets.jpg',
    badge: 'Bestseller',
    fabric: '100% Pure Percale Cotton',
    sizes: ['King (9×9 ft)', 'Queen (8×9 ft)'],
    description: 'Hand-block inspired heritage prints on crisp, breathable percale cotton with 2 matching pillow covers.',
  },
  {
    id: 'marine-fitted',
    name: 'Marine Elastic Fitted Bedsheet',
    category: 'Bedsheets',
    image: '/images/hero-bedroom.jpg',
    badge: 'No-Slip Fit',
    fabric: 'Combed Cotton Blend',
    sizes: ['King (9×9 Fitted)', 'Queen (8×9 Fitted)'],
    description: 'All-around elastic fitted sheet designed for thick mattresses so corners never bunch or slip.',
  },
  {
    id: 'bhagalpuri-cotton',
    name: 'Bhagalpuri & Micro White Collection',
    category: 'Bedsheets',
    image: '/images/cat-bedsheets.jpg',
    fabric: 'Pure Cotton & Hotel Micro',
    sizes: ['Single (60×90)', 'Double (8×9 ft)'],
    description: 'Classic crisp whites and textured Bhagalpuri weaves ideal for daily comfort, guest rooms & hotels.',
  },
  {
    id: 'shine-comforter',
    name: 'Shine 6-Piece Comforter Set',
    category: 'Comforters',
    image: '/images/cat-comforters.jpg',
    badge: 'Top Rated',
    fabric: 'Ultra-Soft Microfiber & Velvet',
    sizes: ['Double Set', 'King Set', 'Gift Box'],
    description: 'Complete bed-in-a-bag ensemble with plush quilted comforter, matching bedsheet, pillow shams & cushions.',
  },
  {
    id: 'emporio-velvet',
    name: 'Emporio Velvet Luxury Set',
    category: 'Comforters',
    image: '/images/cat-comforters.jpg',
    badge: 'Royal Pick',
    fabric: 'High-Pile Silk Velvet',
    sizes: ['King (9×9 ft)', '8×9 ft'],
    description: 'Rich jewel-toned velvet warmth with subtle luster — a signature choice for master bedrooms & gifting.',
  },
  {
    id: 'mink-blanket',
    name: 'Embossed Double Mink Blanket',
    category: 'Blankets',
    image: '/images/cat-blankets.jpg',
    badge: 'Winter Favorite',
    fabric: 'Cloud-Soft Korean Mink',
    sizes: ['Single', 'Double Heavy'],
    description: 'Silky, heavy-grade embossed mink blanket that keeps you warm without feeling bulky.',
  },
  {
    id: 'cotton-dohar',
    name: '3-Layer Reversible Cotton Dohar',
    category: 'Blankets',
    image: '/images/cat-blankets.jpg',
    fabric: 'Mulmul & Flannel Core',
    sizes: ['Single AC', 'Double AC'],
    description: 'Lightweight, breathable 3-layer AC quilt crafted for Hyderabad evenings and year-round comfort.',
  },
  {
    id: 'jacquard-dining',
    name: 'Jacquard Dining Table & Runner Set',
    category: 'Dining & Table',
    image: '/images/cat-dining.jpg',
    badge: 'Festive',
    fabric: 'Woven Jacquard & Linen',
    sizes: ['4-Seater', '6-Seater', '8-Seater'],
    description: 'Stain-resistant woven table covers paired with embroidered runners and coordinated place mats.',
  },
  {
    id: 'eyelet-curtains',
    name: 'Sheer & Velvet Eyelet Curtains',
    category: 'Curtains & Cushions',
    image: '/images/hero-bedroom.jpg',
    badge: 'Custom Look',
    fabric: 'Blackout Velvet & Linen Sheer',
    sizes: ['Window (5 ft)', 'Door (7 ft)', 'Long (9 ft)'],
    description: 'Ready-to-hang stainless eyelet drapes that frame your windows with rich pleats and light control.',
  },
  {
    id: 'diwan-cushions',
    name: '8-Piece Diwan & Cushion Ensemble',
    category: 'Curtains & Cushions',
    image: '/images/cat-comforters.jpg',
    fabric: 'Silk Brocade & Velvet',
    sizes: ['16×16 Cushions', '8-Pc Diwan Set'],
    description: 'Coordinated diwan sheets, bolster covers, and embroidered cushion covers for living rooms.',
  },
  {
    id: 'wedding-trousseau',
    name: 'Wedding Trousseau & Towel Hamper',
    category: 'Towels & Gifting',
    image: '/images/cat-blankets.jpg',
    badge: 'Gifting',
    fabric: 'Combed Cotton & Satin Box',
    sizes: ['Bridal Box', 'Bulk / Corporate'],
    description: 'Elegantly packed bath towel sets, bedsheets & comforter boxes curated for weddings & housewarmings.',
  },
];

export type RoomHotspot = {
  id: string;
  xPercent: number;
  yPercent: number;
  label: string;
  productId: string;
};

export const ROOM_HOTSPOTS: RoomHotspot[] = [
  { id: 'hs-sheet', xPercent: 48, yPercent: 54, label: 'Bedsheet', productId: 'percal-block-print' },
  { id: 'hs-comforter', xPercent: 58, yPercent: 72, label: 'Comforter', productId: 'shine-comforter' },
  { id: 'hs-cushion', xPercent: 34, yPercent: 42, label: 'Cushions', productId: 'diwan-cushions' },
  { id: 'hs-curtain', xPercent: 16, yPercent: 28, label: 'Curtains', productId: 'eyelet-curtains' },
];

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${STORE_INFO.whatsapp}?text=${encodeURIComponent(message)}`;
}
