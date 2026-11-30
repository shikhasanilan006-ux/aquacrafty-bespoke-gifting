export type PageRoute = 'home' | 'shop' | 'customise' | 'our-story' | 'gifting';

export type ProductCategory = 'hampers' | 'hoops' | 'stationery';

export interface ProductItem {
  id: string;
  title: string;
  description: string;
  details: string[];
  price: number;
  category: ProductCategory;
  tagColorClass: string;
  image: string;
  alt: string;
  isHamper?: boolean;
}

export interface CartItem {
  id: string;
  title: string;
  price: number;
  quantity: number;
  image: string;
  subtitle?: string;
}

export interface GiftPersonalisation {
  wrapStyle: string;
  recipientName: string;
  message: string;
  savedAt?: number;
}

export interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  email: string;
  address: string;
  items: CartItem[];
  giftNote: GiftPersonalisation | null;
  total: number;
  placedAt: string;
}
