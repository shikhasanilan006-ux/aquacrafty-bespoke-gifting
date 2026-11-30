import { ProductItem } from '../types';

export const HERO_GIFT_IMAGE = '/src/assets/images/ready_to_gift_hero_1796014735158.jpg';
export const STUDIO_WORKBENCH_IMAGE = '/src/assets/images/artisan_studio_table_1796014738091.jpg';
export const CUSTOM_HOOP_IMAGE = '/src/assets/images/custom_embroidery_hoop_1796014736821.jpg';

export const WRAP_STYLES = [
  {
    value: 'Blush Satin Ribbon + Dried Chamomile',
    ribbonColor: '#F4CFD0',
    accentColor: '#F2D898',
    botanical: 'Dried Chamomile',
  },
  {
    value: 'Lavender Twine + Pressed Eucalyptus',
    ribbonColor: '#CDBBE0',
    accentColor: '#9A8AAD',
    botanical: 'Pressed Eucalyptus',
  },
  {
    value: 'Butter Yellow Kraft + Wax Seal',
    ribbonColor: '#F2D898',
    accentColor: '#C49A6C',
    botanical: 'Antique Brass Seal',
  },
] as const;

export const CURATED_HAMPERS: ProductItem[] = [
  {
    id: 'hamper-anniversary',
    title: 'The Anniversary Hamper',
    description: 'Custom couple hoop, dried lavender bundle & wax-sealed note.',
    details: [
      '6" beechwood floral embroidery hoop on natural linen',
      'Hand-tied Provençal dried lavender bundle',
      'Deckle-edge cotton note card with brass wax seal',
      'Presented in a tissue-lined kraft keepsake box',
    ],
    price: 42,
    category: 'hampers',
    tagColorClass: 'bg-tag-linen',
    image: '/src/assets/images/anniversary_hamper_1796014735352.jpg',
    alt: 'The Anniversary Hamper with embroidery hoop, dried lavender, and wax-sealed card',
    isHamper: true,
  },
  {
    id: 'hamper-birthday',
    title: 'Birthday Keepsake Box',
    description: 'Embroidered birthday card, mini floral hoop & satin ribbon wrap.',
    details: [
      'Hand-stitched cotton cardstock birthday greeting card',
      '4" mini wildflower embroidery hoop ready to hang',
      'Double-faced blush satin ribbon spool wrap',
      'Complimentary studio gift tag included',
    ],
    price: 35,
    category: 'hampers',
    tagColorClass: 'bg-tag-butter',
    image: '/src/assets/images/birthday_keepsake_box_1796014735509.jpg',
    alt: 'Birthday Keepsake Box featuring stitched card, mini floral hoop, and blush ribbon',
    isHamper: true,
  },
  {
    id: 'hamper-family',
    title: 'Family Memory Bundle',
    description: 'Two custom portrait hoops, botanical bookmarks & linen gift bag.',
    details: [
      'Two 6" hand-stitched seasonal wildflower hoops',
      'Pair of pressed-flora handmade cotton paper bookmarks',
      'Reusable natural woven linen drawstring bag',
      'Wrapped with twine and studio care guide',
    ],
    price: 54,
    category: 'hampers',
    tagColorClass: 'bg-blush-pink',
    image: '/src/assets/images/family_memory_bundle_1796014736498.jpg',
    alt: 'Family Memory Bundle with two floral hoops, pressed botanical bookmarks, and linen bag',
    isHamper: true,
  },
];

export const SHOP_CATALOG: ProductItem[] = [
  ...CURATED_HAMPERS,
  {
    id: 'hoop-meadow-studio',
    title: 'Meadow Wildflower Hoop',
    description: '6" beechwood hoop hand-stitched with lavender, peach & butter florals.',
    details: [
      'Natural unbleached European linen canvas',
      'Six-strand mercerised cotton embroidery floss',
      'Solid beechwood ring with solid brass tension screw',
    ],
    price: 28,
    category: 'hoops',
    tagColorClass: 'bg-tag-oat',
    image: '/src/assets/images/custom_embroidery_hoop_1796014736821.jpg',
    alt: 'Meadow Wildflower Hoop on natural cream linen with pastel embroidery floss',
  },
  {
    id: 'hoop-twin-botanical',
    title: 'Twin Meadow Hoop Set',
    description: 'Matched pair of seasonal botanical hoops for gallery walls & nurseries.',
    details: [
      'Two 6" complementary wildflower compositions',
      'Includes linen storage pouch and wall hanging pins',
      'Signed on backing felt by the studio stitcher',
    ],
    price: 46,
    category: 'hoops',
    tagColorClass: 'bg-tag-linen',
    image: '/src/assets/images/family_memory_bundle_1796014736498.jpg',
    alt: 'Twin Meadow Hoop Set with poppy and cornflower embroidery',
  },
  {
    id: 'stationery-ribbon-seal',
    title: 'Satin Ribbon & Wax Seal Kit',
    description: 'Pastel satin ribbons, botanical brass seal & dried chamomile sprigs.',
    details: [
      '3 metres each of blush pink and dusty lavender satin ribbon',
      'Pressed floral brass wax stamp with 3 sealing wax sticks',
      'Bundle of studio-dried chamomile and eucalyptus',
    ],
    price: 19,
    category: 'stationery',
    tagColorClass: 'bg-tag-butter',
    image: '/src/assets/images/ready_to_gift_hero_1796014735158.jpg',
    alt: 'Wrapped gift boxes with pastel ribbons, brass wax seals, and dried chamomile',
  },
];

export const CUSTOM_HOOP_OPTIONS = {
  sizes: [
    { id: '4in', label: '4" Mini', price: 24, diameterLabel: '10 cm' },
    { id: '6in', label: '6" Classic', price: 32, diameterLabel: '15 cm' },
    { id: '8in', label: '8" Heirloom', price: 42, diameterLabel: '20 cm' },
  ],
  fabrics: [
    { id: 'cream', label: 'Natural Cream', hex: '#FBF1DF', border: '#E3D3BC' },
    { id: 'oat', label: 'Warm Oat Linen', hex: '#EDE3D0', border: '#C49A6C' },
    { id: 'blush', label: 'Soft Blush Weave', hex: '#F4CFD0', border: '#B8856A' },
  ],
  palettes: [
    {
      id: 'plum-lavender',
      label: 'Plum & Lavender',
      primary: '#4F2A4A',
      secondary: '#CDBBE0',
      leaf: '#6E7F65',
    },
    {
      id: 'peach-butter',
      label: 'Peach & Butter',
      primary: '#E8B197',
      secondary: '#F2D898',
      leaf: '#7D8E6D',
    },
    {
      id: 'meadow-rose',
      label: 'Blush & Sage',
      primary: '#B8856A',
      secondary: '#F4CFD0',
      leaf: '#5F745A',
    },
  ],
  motifs: [
    { id: 'wreath', label: 'Floral Wreath' },
    { id: 'bouquet', label: 'Wildflower Stem' },
    { id: 'lavender', label: 'Lavender Sprig' },
  ],
};
