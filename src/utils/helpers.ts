import { Product, Accessory } from '../types';

// Format price with currency symbol
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
};

// Calculate discount percentage
export const calculateDiscount = (originalPrice: number, currentPrice: number): number => {
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
};

// Format rating with stars
export const formatRating = (rating: number): string => {
  return rating.toFixed(1);
};

// Format review count
export const formatReviewCount = (count: number): string => {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`;
  }
  return count.toString();
};

// Get product availability status
export const getAvailabilityStatus = (availability: string): { text: string; color: string } => {
  switch (availability) {
    case 'in-stock':
      return { text: 'In Stock', color: '#34C759' };
    case 'out-of-stock':
      return { text: 'Out of Stock', color: '#FF3B30' };
    case 'pre-order':
      return { text: 'Pre-Order', color: '#FF9500' };
    default:
      return { text: 'Unknown', color: '#CCCCCC' };
  }
};

// Search products and accessories
export const searchProducts = (
  query: string,
  products: Product[],
  accessories: Accessory[]
): (Product | Accessory)[] => {
  if (!query.trim()) return [];

  const searchTerm = query.toLowerCase();
  const results: (Product | Accessory)[] = [];

  // Search in products
  products.forEach(product => {
    if (
      product.name.toLowerCase().includes(searchTerm) ||
      product.model.toLowerCase().includes(searchTerm) ||
      product.features.some(feature => feature.toLowerCase().includes(searchTerm)) ||
      product.description.toLowerCase().includes(searchTerm)
    ) {
      results.push(product);
    }
  });

  // Search in accessories
  accessories.forEach(accessory => {
    if (
      accessory.name.toLowerCase().includes(searchTerm) ||
      accessory.type.toLowerCase().includes(searchTerm) ||
      accessory.description.toLowerCase().includes(searchTerm) ||
      accessory.compatibleWith.some(device => device.toLowerCase().includes(searchTerm))
    ) {
      results.push(accessory);
    }
  });

  return results;
};

// Filter products by category
export const filterProductsByCategory = (products: Product[], category: string): Product[] => {
  if (category === 'all') return products;

  switch (category) {
    case 'flagship':
      return products.filter(p => p.name.includes('S24') || p.name.includes('Ultra'));
    case 'foldable':
      return products.filter(p => p.name.includes('Z Fold') || p.name.includes('Z Flip'));
    case 'mid-range':
      return products.filter(p => p.name.includes('A') || p.name.includes('A5'));
    default:
      return products;
  }
};

// Sort products
export const sortProducts = (products: Product[], sortBy: string): Product[] => {
  const sorted = [...products];

  switch (sortBy) {
    case 'price':
      return sorted.sort((a, b) => a.price - b.price);
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'newest':
      return sorted.sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime());
    case 'popularity':
    default:
      return sorted.sort((a, b) => b.reviews - a.reviews);
  }
};

// Get color hex from color name
export const getColorHex = (colorName: string): string => {
  const colorMap: { [key: string]: string } = {
    'black': '#000000',
    'white': '#FFFFFF',
    'gray': '#8B8B8B',
    'blue': '#007AFF',
    'purple': '#8B5CF6',
    'yellow': '#F59E0B',
    'green': '#34C759',
    'red': '#FF3B30',
    'orange': '#FF9500',
  };
  
  return colorMap[colorName.toLowerCase()] || '#000000';
};

// Debounce function for search
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

// Generate unique ID
export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

// Validate email
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validate phone number
export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
};

// Format phone number for display
export const formatPhoneNumber = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`;
  }
  
  return phone;
};

// Get device type from user agent
export const getDeviceType = (): 'ios' | 'android' | 'web' => {
  if (typeof navigator !== 'undefined') {
    const userAgent = navigator.userAgent.toLowerCase();
    if (userAgent.includes('iphone') || userAgent.includes('ipad')) {
      return 'ios';
    } else if (userAgent.includes('android')) {
      return 'android';
    }
  }
  return 'web';
};

// Check if device supports haptic feedback
export const supportsHaptics = (): boolean => {
  return typeof window !== 'undefined' && 'vibrate' in navigator;
};

// Format file size
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// Get relative time
export const getRelativeTime = (date: Date): string => {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) {
    return 'Just now';
  } else if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
  } else if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  } else if (diffInSeconds < 2592000) {
    const days = Math.floor(diffInSeconds / 86400);
    return `${days} day${days > 1 ? 's' : ''} ago`;
  } else {
    return date.toLocaleDateString();
  }
};
