import { Product, Accessory, CustomerService } from '../types';

export const samsungPhones: Product[] = [
  {
    id: 'galaxy-s24-ultra',
    name: 'Galaxy S24 Ultra',
    model: 'SM-S928B',
    price: 1199,
    originalPrice: 1299,
    discount: 8,
    description: 'The ultimate Galaxy experience with AI-powered features, titanium design, and S Pen integration.',
    features: [
      'AI-powered photography',
      'S Pen included',
      'Titanium frame',
      '200MP camera system',
      'Galaxy AI features',
      '7 years of OS updates'
    ],
    specifications: {
      display: '6.8" Dynamic AMOLED 2X, 120Hz',
      processor: 'Snapdragon 8 Gen 3',
      memory: '12GB RAM',
      storage: '256GB/512GB/1TB',
      camera: '200MP + 50MP + 10MP + 12MP',
      battery: '5000mAh',
      os: 'Android 14 with One UI 6.1'
    },
    colors: [
      { name: 'Titanium Black', hex: '#2C2C2C', image: 's24-ultra-black.jpg' },
      { name: 'Titanium Gray', hex: '#8B8B8B', image: 's24-ultra-gray.jpg' },
      { name: 'Titanium Violet', hex: '#8B5CF6', image: 's24-ultra-violet.jpg' },
      { name: 'Titanium Yellow', hex: '#F59E0B', image: 's24-ultra-yellow.jpg' }
    ],
    images: ['s24-ultra-1.jpg', 's24-ultra-2.jpg', 's24-ultra-3.jpg'],
    category: 'phone',
    isNew: true,
    isPopular: true,
    rating: 4.8,
    reviews: 2847,
    availability: 'in-stock',
    releaseDate: '2024-01-17',
    warranty: '2 years manufacturer warranty'
  },
  {
    id: 'galaxy-s24-plus',
    name: 'Galaxy S24+',
    model: 'SM-S926B',
    price: 999,
    originalPrice: 1099,
    discount: 9,
    description: 'Premium Galaxy experience with advanced AI features and stunning display.',
    features: [
      'AI-powered photography',
      'Galaxy AI features',
      'Premium aluminum design',
      '50MP camera system',
      'Fast wireless charging',
      '7 years of OS updates'
    ],
    specifications: {
      display: '6.7" Dynamic AMOLED 2X, 120Hz',
      processor: 'Snapdragon 8 Gen 3',
      memory: '12GB RAM',
      storage: '256GB/512GB',
      camera: '50MP + 10MP + 12MP',
      battery: '4900mAh',
      os: 'Android 14 with One UI 6.1'
    },
    colors: [
      { name: 'Onyx Black', hex: '#000000', image: 's24-plus-black.jpg' },
      { name: 'Marble Gray', hex: '#D1D5DB', image: 's24-plus-gray.jpg' },
      { name: 'Cobalt Violet', hex: '#7C3AED', image: 's24-plus-violet.jpg' },
      { name: 'Amber Yellow', hex: '#F59E0B', image: 's24-plus-yellow.jpg' }
    ],
    images: ['s24-plus-1.jpg', 's24-plus-2.jpg', 's24-plus-3.jpg'],
    category: 'phone',
    isNew: true,
    isPopular: true,
    rating: 4.7,
    reviews: 1923,
    availability: 'in-stock',
    releaseDate: '2024-01-17',
    warranty: '2 years manufacturer warranty'
  },
  {
    id: 'galaxy-s24',
    name: 'Galaxy S24',
    model: 'SM-S921B',
    price: 799,
    originalPrice: 899,
    discount: 11,
    description: 'Compact flagship with AI-powered features and premium design.',
    features: [
      'AI-powered photography',
      'Galaxy AI features',
      'Compact design',
      '50MP camera system',
      'All-day battery life',
      '7 years of OS updates'
    ],
    specifications: {
      display: '6.2" Dynamic AMOLED 2X, 120Hz',
      processor: 'Snapdragon 8 Gen 3',
      memory: '8GB RAM',
      storage: '128GB/256GB',
      camera: '50MP + 10MP + 12MP',
      battery: '4000mAh',
      os: 'Android 14 with One UI 6.1'
    },
    colors: [
      { name: 'Onyx Black', hex: '#000000', image: 's24-black.jpg' },
      { name: 'Marble Gray', hex: '#D1D5DB', image: 's24-gray.jpg' },
      { name: 'Cobalt Violet', hex: '#7C3AED', image: 's24-violet.jpg' },
      { name: 'Amber Yellow', hex: '#F59E0B', image: 's24-yellow.jpg' }
    ],
    images: ['s24-1.jpg', 's24-2.jpg', 's24-3.jpg'],
    category: 'phone',
    isNew: true,
    isPopular: true,
    rating: 4.6,
    reviews: 1567,
    availability: 'in-stock',
    releaseDate: '2024-01-17',
    warranty: '2 years manufacturer warranty'
  },
  {
    id: 'galaxy-z-fold5',
    name: 'Galaxy Z Fold5',
    model: 'SM-F946B',
    price: 1799,
    originalPrice: 1899,
    discount: 5,
    description: 'The most advanced foldable phone with enhanced durability and performance.',
    features: [
      '7.6" main display',
      '6.2" cover display',
      'S Pen support',
      '50MP camera system',
      'Water resistance',
      '5 years of OS updates'
    ],
    specifications: {
      display: '7.6" Dynamic AMOLED 2X + 6.2" cover',
      processor: 'Snapdragon 8 Gen 2',
      memory: '12GB RAM',
      storage: '256GB/512GB/1TB',
      camera: '50MP + 10MP + 12MP',
      battery: '4400mAh',
      os: 'Android 13 with One UI 5.1.1'
    },
    colors: [
      { name: 'Phantom Black', hex: '#000000', image: 'z-fold5-black.jpg' },
      { name: 'Cream', hex: '#F5F5DC', image: 'z-fold5-cream.jpg' },
      { name: 'Icy Blue', hex: '#87CEEB', image: 'z-fold5-blue.jpg' }
    ],
    images: ['z-fold5-1.jpg', 'z-fold5-2.jpg', 'z-fold5-3.jpg'],
    category: 'phone',
    isNew: false,
    isPopular: true,
    rating: 4.5,
    reviews: 892,
    availability: 'in-stock',
    releaseDate: '2023-08-11',
    warranty: '2 years manufacturer warranty'
  },
  {
    id: 'galaxy-z-flip5',
    name: 'Galaxy Z Flip5',
    model: 'SM-F731B',
    price: 999,
    originalPrice: 1099,
    discount: 9,
    description: 'Compact foldable phone with a large cover screen and premium design.',
    features: [
      '3.4" cover display',
      '6.7" main display',
      'FlexCam',
      '12MP dual camera',
      'Water resistance',
      '5 years of OS updates'
    ],
    specifications: {
      display: '6.7" Dynamic AMOLED 2X + 3.4" cover',
      processor: 'Snapdragon 8 Gen 2',
      memory: '8GB RAM',
      storage: '256GB/512GB',
      camera: '12MP + 12MP',
      battery: '3700mAh',
      os: 'Android 13 with One UI 5.1.1'
    },
    colors: [
      { name: 'Mint', hex: '#98FB98', image: 'z-flip5-mint.jpg' },
      { name: 'Graphite', hex: '#36454F', image: 'z-flip5-graphite.jpg' },
      { name: 'Cream', hex: '#F5F5DC', image: 'z-flip5-cream.jpg' },
      { name: 'Lavender', hex: '#E6E6FA', image: 'z-flip5-lavender.jpg' }
    ],
    images: ['z-flip5-1.jpg', 'z-flip5-2.jpg', 'z-flip5-3.jpg'],
    category: 'phone',
    isNew: false,
    isPopular: true,
    rating: 4.4,
    reviews: 1234,
    availability: 'in-stock',
    releaseDate: '2023-08-11',
    warranty: '2 years manufacturer warranty'
  },
  {
    id: 'galaxy-a55',
    name: 'Galaxy A55 5G',
    model: 'SM-A556B',
    price: 449,
    originalPrice: 499,
    discount: 10,
    description: 'Premium mid-range phone with advanced camera system and 5G connectivity.',
    features: [
      '50MP OIS camera',
      '5G connectivity',
      'Premium design',
      'All-day battery',
      'Samsung Knox security',
      '4 years of OS updates'
    ],
    specifications: {
      display: '6.6" Super AMOLED, 120Hz',
      processor: 'Exynos 1480',
      memory: '8GB RAM',
      storage: '128GB/256GB',
      camera: '50MP + 12MP + 5MP',
      battery: '5000mAh',
      os: 'Android 14 with One UI 6.1'
    },
    colors: [
      { name: 'Awesome Iceblue', hex: '#87CEEB', image: 'a55-iceblue.jpg' },
      { name: 'Awesome Lilac', hex: '#DDA0DD', image: 'a55-lilac.jpg' },
      { name: 'Awesome Navy', hex: '#000080', image: 'a55-navy.jpg' },
      { name: 'Awesome Lemon', hex: '#FFF700', image: 'a55-lemon.jpg' }
    ],
    images: ['a55-1.jpg', 'a55-2.jpg', 'a55-3.jpg'],
    category: 'phone',
    isNew: true,
    isPopular: false,
    rating: 4.3,
    reviews: 567,
    availability: 'in-stock',
    releaseDate: '2024-03-11',
    warranty: '2 years manufacturer warranty'
  }
];

export const samsungAccessories: Accessory[] = [
  {
    id: 'galaxy-buds2-pro',
    name: 'Galaxy Buds2 Pro',
    type: 'headphones',
    price: 229,
    originalPrice: 249,
    discount: 8,
    description: 'Premium wireless earbuds with intelligent ANC and 360 Audio.',
    compatibleWith: ['Galaxy S24', 'Galaxy S24+', 'Galaxy S24 Ultra', 'Galaxy Z Fold5', 'Galaxy Z Flip5'],
    images: ['buds2-pro-1.jpg', 'buds2-pro-2.jpg', 'buds2-pro-3.jpg'],
    colors: [
      { name: 'Bora Purple', hex: '#8B5CF6', image: 'buds2-pro-purple.jpg' },
      { name: 'Graphite', hex: '#36454F', image: 'buds2-pro-graphite.jpg' },
      { name: 'White', hex: '#FFFFFF', image: 'buds2-pro-white.jpg' }
    ],
    rating: 4.6,
    reviews: 1847,
    availability: 'in-stock'
  },
  {
    id: 'galaxy-watch6-classic',
    name: 'Galaxy Watch6 Classic',
    type: 'watch',
    price: 399,
    originalPrice: 449,
    discount: 11,
    description: 'Premium smartwatch with rotating bezel and advanced health monitoring.',
    compatibleWith: ['Galaxy S24', 'Galaxy S24+', 'Galaxy S24 Ultra', 'Galaxy Z Fold5', 'Galaxy Z Flip5'],
    images: ['watch6-classic-1.jpg', 'watch6-classic-2.jpg', 'watch6-classic-3.jpg'],
    colors: [
      { name: 'Black', hex: '#000000', image: 'watch6-classic-black.jpg' },
      { name: 'Silver', hex: '#C0C0C0', image: 'watch6-classic-silver.jpg' }
    ],
    rating: 4.7,
    reviews: 1234,
    availability: 'in-stock'
  },
  {
    id: 'galaxy-tab-s9-ultra',
    name: 'Galaxy Tab S9 Ultra',
    type: 'tablet',
    price: 1199,
    originalPrice: 1299,
    discount: 8,
    description: 'Premium tablet with S Pen and stunning 14.6" display.',
    compatibleWith: ['Galaxy S24', 'Galaxy S24+', 'Galaxy S24 Ultra', 'Galaxy Z Fold5', 'Galaxy Z Flip5'],
    images: ['tab-s9-ultra-1.jpg', 'tab-s9-ultra-2.jpg', 'tab-s9-ultra-3.jpg'],
    colors: [
      { name: 'Graphite', hex: '#36454F', image: 'tab-s9-ultra-graphite.jpg' },
      { name: 'Beige', hex: '#F5F5DC', image: 'tab-s9-ultra-beige.jpg' }
    ],
    rating: 4.8,
    reviews: 567,
    availability: 'in-stock'
  },
  {
    id: 'samsung-wireless-charger',
    name: 'Samsung Wireless Charger Pad',
    type: 'charger',
    price: 59,
    originalPrice: 69,
    discount: 14,
    description: 'Fast wireless charging pad with LED indicator.',
    compatibleWith: ['Galaxy S24', 'Galaxy S24+', 'Galaxy S24 Ultra', 'Galaxy Z Fold5', 'Galaxy Z Flip5'],
    images: ['wireless-charger-1.jpg', 'wireless-charger-2.jpg'],
    colors: [
      { name: 'Black', hex: '#000000', image: 'wireless-charger-black.jpg' },
      { name: 'White', hex: '#FFFFFF', image: 'wireless-charger-white.jpg' }
    ],
    rating: 4.4,
    reviews: 892,
    availability: 'in-stock'
  },
  {
    id: 'galaxy-s24-clear-case',
    name: 'Galaxy S24 Clear Standing Cover',
    type: 'case',
    price: 49,
    originalPrice: 59,
    discount: 17,
    description: 'Clear protective case with built-in kickstand.',
    compatibleWith: ['Galaxy S24'],
    images: ['s24-clear-case-1.jpg', 's24-clear-case-2.jpg'],
    colors: [
      { name: 'Clear', hex: '#FFFFFF', image: 's24-clear-case-clear.jpg' }
    ],
    rating: 4.2,
    reviews: 234,
    availability: 'in-stock'
  }
];

export const customerServices: CustomerService[] = [
  {
    id: 'phone-support',
    type: 'phone',
    title: 'Phone Support',
    description: 'Get help from our expert technicians',
    contact: '1-800-SAMSUNG (1-800-726-7864)',
    hours: 'Mon-Fri: 8AM-12AM EST, Sat-Sun: 9AM-11PM EST',
    icon: 'call',
    isAvailable: true
  },
  {
    id: 'live-chat',
    type: 'chat',
    title: 'Live Chat',
    description: 'Chat with our support team in real-time',
    contact: 'Available 24/7',
    hours: '24/7 Support',
    icon: 'chatbubbles',
    isAvailable: true
  },
  {
    id: 'email-support',
    type: 'email',
    title: 'Email Support',
    description: 'Send us your questions via email',
    contact: 'support@samsung.com',
    hours: 'Response within 24 hours',
    icon: 'mail',
    isAvailable: true
  },
  {
    id: 'store-locator',
    type: 'store',
    title: 'Find a Store',
    description: 'Visit a Samsung Experience Store near you',
    contact: 'Find stores at samsung.com/us/samsung-experience-store',
    hours: 'Store hours vary by location',
    icon: 'location',
    isAvailable: true
  },
  {
    id: 'warranty-service',
    type: 'phone',
    title: 'Warranty Service',
    description: 'Get warranty support for your device',
    contact: '1-800-SAMSUNG (1-800-726-7864)',
    hours: 'Mon-Fri: 8AM-12AM EST, Sat-Sun: 9AM-11PM EST',
    icon: 'shield-checkmark',
    isAvailable: true
  }
];
