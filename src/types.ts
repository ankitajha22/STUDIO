export interface Product {
  id: string;
  name: string;
  collection: string;
  price: number;
  subtitle?: string; // e.g. "AUTUMN / WINTER '24" or "100% VIRGIN WOOL" or "LIMITED EDITION"
  fabric?: string;   // e.g. "100% Mulberry Silk", "Mulberry Silk", "Virgin Wool", "Calfskin"
  origin?: string;   // e.g. "Milan, Italy"
  description: string;
  image: string;
  gallery?: string[];
  secondaryImages?: string[];
  sizes: string[];
  inStock: boolean;
  category: 'dresses' | 'outerwear' | 'accessories' | 'tailoring' | 'footwear';
  color: 'Monochrome' | 'Sand' | 'Noir' | 'Ivory' | 'Slate';
  limitedEdition?: boolean;
  completeTheLookIds?: string[];
  sustainability?: string;
  careInstructions?: string;
  wishlistActionType?: 'button' | 'arrow' | 'text';
}

export interface CartItem {
  id: string;
  product: Product;
  size: string;
  quantity: number;
  addedAt: number;
}

export type TabType = 'home' | 'shop' | 'wishlist' | 'profile';

export interface FilterState {
  category: string;
  size: string;
  color: string;
  fabric: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'newest';
}
