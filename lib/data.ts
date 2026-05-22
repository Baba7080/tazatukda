export type MarketplaceUrls = Partial<Record<'amazon' | 'flipkart' | 'blinkit' | 'zepto' | 'swiggy' | 'bigbasket' | 'jiomart' | 'meesho' | 'custom', string>>;

export type Product = {
  id: string;
  name: string;
  slug: string;
  category: string;
  flavor: string;
  weight: string;
  price: number;
  discountPrice?: number;
  stock: number;
  rating: number;
  badge?: 'Bestseller' | 'Trending';
  tags: string[];
  description: string;
  ingredients: string[];
  nutrition: Record<string, string>;
  images: string[];
  marketplace: MarketplaceUrls;
  seoDescription: string;
};

export const marketplaceNames: Record<string, { label: string; accent: string }> = {
  amazon: { label: 'Amazon', accent: '#f79f1a' },
  flipkart: { label: 'Flipkart', accent: '#0c71d4' },
  blinkit: { label: 'Blinkit', accent: '#6cc24a' },
  zepto: { label: 'Zepto', accent: '#004d40' },
  swiggy: { label: 'Swiggy Instamart', accent: '#fe6b3d' },
  bigbasket: { label: 'BigBasket', accent: '#16b510' },
  jiomart: { label: 'JioMart', accent: '#e83519' },
  meesho: { label: 'Meesho', accent: '#b21d8b' },
  custom: { label: 'More sellers', accent: '#4b5563' },
};

export const products: Product[] = [
  {
    id: 'tzt-01',
    name: 'Golden Crunch Makhana',
    slug: 'golden-crunch-makhana',
    category: 'Roasted',
    flavor: 'Masala & Herb',
    weight: '200g',
    price: 499,
    discountPrice: 399,
    stock: 48,
    rating: 4.9,
    badge: 'Bestseller',
    tags: ['healthy', 'gluten-free', 'vegan'],
    description: 'Small-batch roasted makhana with a premium masala spice blend and a buttery crunch. A clean-snacking experience for everyday energy.',
    ingredients: ['Fox Nuts (Makhana)', 'Sunflower Oil', 'Italian Herbs', 'Black Salt', 'Black Pepper'],
    nutrition: {
      'Energy': '120 kcal',
      'Protein': '4.5 g',
      'Carbs': '18 g',
      'Fiber': '3.5 g',
      'Fat': '4 g',
      'Sugar': '1 g',
    },
    images: [
      'https://images.unsplash.com/photo-1604908814900-8f2f1cb7d41d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1542838687-2dd828c77db5?auto=format&fit=crop&w=1200&q=80',
    ],
    marketplace: {
      amazon: 'https://www.amazon.in',
      flipkart: 'https://www.flipkart.com',
      blinkit: 'https://www.blinkit.com',
      swiggy: 'https://www.swiggy.com',
      bigbasket: 'https://www.bigbasket.com',
      custom: 'https://tazatukda.example.com/product/golden-crunch-makhana',
    },
    seoDescription: 'Premium masala makhana with crunchy texture, healthy ingredients and marketplace buy options.',
  },
  {
    id: 'tzt-02',
    name: 'Classic Salted Makhana',
    slug: 'classic-salted-makhana',
    category: 'Light Roast',
    flavor: 'Sea Salt & Olive Oil',
    weight: '150g',
    price: 359,
    stock: 24,
    rating: 4.7,
    badge: 'Trending',
    tags: ['low-fat', 'vegan', 'keto-friendly'],
    description: 'A clean, elevated snack made with premium makhana, a touch of Mediterranean olive oil and crisp sea salt.',
    ingredients: ['Fox Nuts (Makhana)', 'Olive Oil', 'Sea Salt', 'Rosemary'],
    nutrition: {
      'Energy': '110 kcal',
      'Protein': '4 g',
      'Carbs': '16 g',
      'Fiber': '2.7 g',
      'Fat': '3.8 g',
      'Sugar': '0.7 g',
    },
    images: [
      'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1506089676908-3592f7389d4d?auto=format&fit=crop&w=1200&q=80',
    ],
    marketplace: {
      amazon: 'https://www.amazon.in',
      flipkart: 'https://www.flipkart.com',
      zepto: 'https://www.zepto.com',
      jiomart: 'https://www.jiomart.com',
    },
    seoDescription: 'Healthy sea salt makhana snack with olive oil for a premium crisp bite and marketplace purchase links.',
  },
  {
    id: 'tzt-03',
    name: 'Spiced Turmeric Crunch',
    slug: 'spiced-turmeric-crunch',
    category: 'Superfood',
    flavor: 'Turmeric & Black Pepper',
    weight: '180g',
    price: 539,
    discountPrice: 479,
    stock: 0,
    rating: 4.8,
    tags: ['antioxidant', 'immune support', 'premium'],
    description: 'A wellness-forward makhana snack infused with turmeric, black pepper, and aromatic Indian spices.',
    ingredients: ['Fox Nuts (Makhana)', 'Turmeric', 'Black Pepper', 'Ghee', 'Curry Leaves'],
    nutrition: {
      'Energy': '130 kcal',
      'Protein': '4.3 g',
      'Carbs': '17 g',
      'Fiber': '3.2 g',
      'Fat': '5 g',
      'Sugar': '1.2 g',
    },
    images: [
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=80',
    ],
    marketplace: {
      amazon: 'https://www.amazon.in',
      flipkart: 'https://www.flipkart.com',
      bigbasket: 'https://www.bigbasket.com',
    },
    seoDescription: 'Turmeric spiced makhana snack for premium health and crunchy taste with marketplace buy buttons.',
  },
];

export const bestSellers = [products[0], products[2]];

export const faqs = [
  {
    question: 'What makes TazaTukda makhana premium?',
    answer: 'We source premium fox nuts, roast them in small batches, and finish each variant with thoughtfully selected spices and healthy oils.',
  },
  {
    question: 'How do I place an order?',
    answer: 'Select a flavor and use the marketplace buttons on the product page to shop directly on Amazon, Flipkart, Blinkit, and other platforms.',
  },
  {
    question: 'Are your snacks gluten-free?',
    answer: 'Yes. All TazaTukda makhanas are naturally gluten-free and made with clean, plant-based ingredients.',
  },
];

export const testimonials = [
  {
    name: 'Aarav Patel',
    text: 'TazaTukda feels like a premium snack experience—crispy, flavorful, and perfect for daily wellness. It elevates every snack moment.',
  },
  {
    name: 'Simran Kaur',
    text: 'I love the multiple marketplace buttons. It’s easy to buy from my favorite app and the taste is absolutely luxurious.',
  },
  {
    name: 'Nisha Mehta',
    text: 'The packaging, texture, and flavors are all top-quality. This feels like a D2C brand that truly understands healthy snacking.',
  },
];

export const blogPosts = [
  {
    slug: 'power-snacks-for-modern-living',
    title: 'Power Snacks for Modern Living',
    excerpt: 'Discover why makhana is the premium snack choice for energy, wellness, and mindful eating.',
    date: 'May 2026',
  },
  {
    slug: 'taste-the-crunch-of-nature',
    title: 'Taste the Crunch of Nature',
    excerpt: 'From farm to bowl, learn how TazaTukda preserves freshness and flavor in every bite.',
    date: 'April 2026',
  },
];

export const heroHighlights = [
  'Premium roasted makhana blends',
  'Marketplace buy buttons for every favorite app',
  'Made for modern healthy lifestyles',
];

export const socialImages = [
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1523983306697-83e79c27b9c4?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
