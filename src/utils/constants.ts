// App Constants
export const APP_CONFIG = {
  name: 'Samsung Galaxy Store',
  version: '1.0.0',
  bundleId: 'com.samsung.galaxystore',
};

// API Configuration
export const API_CONFIG = {
  baseUrl: 'https://api.samsung.com',
  timeout: 10000,
  retryAttempts: 3,
};

// UI Constants
export const UI_CONSTANTS = {
  colors: {
    primary: '#007AFF',
    secondary: '#5856D6',
    success: '#34C759',
    warning: '#FF9500',
    error: '#FF3B30',
    background: '#000000',
    surface: '#1a1a1a',
    text: '#FFFFFF',
    textSecondary: '#CCCCCC',
    border: 'rgba(255, 255, 255, 0.1)',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 40,
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    full: 999,
  },
  typography: {
    h1: 32,
    h2: 28,
    h3: 24,
    h4: 20,
    h5: 18,
    h6: 16,
    body: 16,
    caption: 14,
    small: 12,
  },
};

// Animation Constants
export const ANIMATION_CONFIG = {
  duration: {
    fast: 200,
    normal: 300,
    slow: 500,
  },
  easing: {
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
  },
};

// 3D Configuration
export const THREE_CONFIG = {
  camera: {
    position: [0, 0, 5],
    fov: 75,
    near: 0.1,
    far: 1000,
  },
  lighting: {
    ambient: 0.5,
    directional: 1.0,
  },
  materials: {
    phone: {
      roughness: 0.2,
      metalness: 0.8,
    },
    accessory: {
      roughness: 0.3,
      metalness: 0.6,
    },
  },
};

// Product Categories
export const PRODUCT_CATEGORIES = {
  phones: [
    { id: 'flagship', name: 'Flagship', icon: 'star' },
    { id: 'foldable', name: 'Foldable', icon: 'phone-portrait' },
    { id: 'mid-range', name: 'Mid-Range', icon: 'phone-portrait' },
  ],
  accessories: [
    { id: 'audio', name: 'Audio', icon: 'headset' },
    { id: 'wearables', name: 'Wearables', icon: 'watch' },
    { id: 'charging', name: 'Charging', icon: 'battery-charging' },
    { id: 'protection', name: 'Protection', icon: 'shield' },
  ],
};

// Customer Service
export const CUSTOMER_SERVICE = {
  phone: '1-800-SAMSUNG',
  email: 'support@samsung.com',
  website: 'https://www.samsung.com/us/support',
  storeLocator: 'https://www.samsung.com/us/samsung-experience-store',
  hours: {
    weekdays: '8AM-12AM EST',
    weekends: '9AM-11PM EST',
  },
};

// Storage Keys
export const STORAGE_KEYS = {
  userPreferences: 'user_preferences',
  recentSearches: 'recent_searches',
  favoriteProducts: 'favorite_products',
  cartItems: 'cart_items',
};

// Error Messages
export const ERROR_MESSAGES = {
  network: 'Network connection error. Please check your internet connection.',
  generic: 'Something went wrong. Please try again.',
  productNotFound: 'Product not found.',
  serviceUnavailable: 'Service temporarily unavailable.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  addedToCart: 'Product added to cart successfully!',
  orderPlaced: 'Order placed successfully!',
  contactSent: 'Your message has been sent successfully!',
};
