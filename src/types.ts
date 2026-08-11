export type ApparelCategory = 'all' | 'wedding' | 'normal' | 'accessories';

export type ViewTab = 'home' | 'products' | 'story' | 'contact';

export interface Product {
  id: string;
  name: string;
  category: ApparelCategory;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  shortDesc: string;
  tagline: string;
  fullDescription: string;
  image: string;
  secondaryImages?: string[];
  badge?: string;
  inStock: boolean;
  stockCount: number;
  fabric: string;
  careInstructions: string;
  originCraft: string;
  sizes: string[]; // e.g. ["XS", "S", "M", "L", "XL", "Bespoke"]
  colors: { name: string; hex: string }[];
  specs: { label: string; value: string }[];
  featuredInHero?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor?: string;
}

export interface StoreConfig {
  shopName: string;
  whatsappNumber: string; // e.g. "+1 (555) 234-5678" or formatted string
  rawWhatsappNumber: string; // digits only for wa.me link e.g. "15552345678"
  currencySymbol: string;
  announcementText: string;
  locationText: string;
  tagline: string;
  supportHours: string;
}

