export interface Product {
  id: string;
  name: string;
  model: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  description: string;
  features: string[];
  specifications: {
    display: string;
    processor: string;
    memory: string;
    storage: string;
    camera: string;
    battery: string;
    os: string;
  };
  colors: ProductColor[];
  images: string[];
  category: 'phone' | 'tablet' | 'watch' | 'buds' | 'accessory';
  isNew?: boolean;
  isPopular?: boolean;
  rating: number;
  reviews: number;
  availability: 'in-stock' | 'out-of-stock' | 'pre-order';
  releaseDate: string;
  warranty: string;
}

export interface ProductColor {
  name: string;
  hex: string;
  image: string;
}

export interface Accessory {
  id: string;
  name: string;
  type: 'case' | 'charger' | 'cable' | 'headphones' | 'watch-band' | 'screen-protector' | 'other';
  price: number;
  originalPrice?: number;
  discount?: number;
  description: string;
  compatibleWith: string[];
  images: string[];
  colors: ProductColor[];
  rating: number;
  reviews: number;
  availability: 'in-stock' | 'out-of-stock' | 'pre-order';
}

export interface CustomerService {
  id: string;
  type: 'phone' | 'chat' | 'email' | 'store';
  title: string;
  description: string;
  contact: string;
  hours: string;
  icon: string;
  isAvailable: boolean;
}

export interface SearchFilter {
  category?: string;
  priceRange?: [number, number];
  color?: string;
  availability?: string;
  rating?: number;
  sortBy?: 'price' | 'rating' | 'newest' | 'popularity';
}

export interface CartItem {
  product: Product | Accessory;
  quantity: number;
  selectedColor?: ProductColor;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  preferences: {
    favoriteColors: string[];
    notifications: boolean;
    darkMode: boolean;
  };
}
