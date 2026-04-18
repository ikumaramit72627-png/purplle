export const categories = [
  { id: 1, name: 'All' },
  { id: 2, name: 'Skincare' },
  { id: 3, name: 'Makeup' },
  { id: 4, name: 'Hair Care' },
  { id: 5, name: 'Bath & Body' },
  { id: 6, name: 'Fragrance' }
];

export const brands = [
  'All',
  'Chemist at Play',
  'Bare Anatomy',
  'SunScoop',
  'Good Vibes',
  'Faces Canada',
  'Mamaearth',
  'Minimalist'
];

export const priceOptions = [
  'All',
  'Under Rs. 300',
  'Rs. 300 - Rs. 499',
  'Rs. 500 - Rs. 799',
  'Rs. 800+'
];

export const ingredientOptions = [
  'All',
  'Niacinamide',
  'Vitamin C',
  'Ceramides',
  'Salicylic Acid',
  'Retinol',
  'Hyaluronic Acid'
];

export const rangeOptions = [
  'All',
  '15 ml',
  '30 ml',
  '50 ml',
  '100 ml',
  '200 ml'
];

export const spotlightCategories = [
  'Trending',
  'Serums',
  'Sunscreen',
  'Body Wash',
  'Hair Care',
  'Lipsticks'
];

const baseProducts = [
  {
    brand: 'Bare Anatomy',
    name: 'Ultra Smoothing Hair Mask',
    category: 'Hair Care',
    price: 499,
    originalPrice: 699,
    discount: '29% off',
    offerCount: 2,
    badge: 'Best Seller',
    activeIngredient: 'Ceramides',
    range: '200 ml',
    image: 'https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?auto=format&fit=crop&w=900&q=80',
    rating: 4.6,
    reviews: 328
  },
  {
    brand: 'Chemist at Play',
    name: 'Acne Control Body Wash',
    category: 'Bath & Body',
    price: 349,
    originalPrice: 449,
    discount: '22% off',
    offerCount: 3,
    badge: 'Hot Deal',
    activeIngredient: 'Salicylic Acid',
    range: '200 ml',
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=80',
    rating: 4.7,
    reviews: 470
  },
  {
    brand: 'SunScoop',
    name: 'Daily Dew Sunscreen SPF 50',
    category: 'Skincare',
    price: 399,
    originalPrice: 499,
    discount: '20% off',
    offerCount: 2,
    badge: 'UV Shield',
    activeIngredient: 'Niacinamide',
    range: '50 ml',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80',
    rating: 4.5,
    reviews: 285
  },
  {
    brand: 'Chemist at Play',
    name: 'Vitamin C Face Serum',
    category: 'Skincare',
    price: 599,
    originalPrice: 799,
    discount: '25% off',
    offerCount: 4,
    badge: 'Glow Boost',
    activeIngredient: 'Vitamin C',
    range: '30 ml',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80',
    rating: 4.8,
    reviews: 540
  },
  {
    brand: 'Bare Anatomy',
    name: 'Hydra Burst Body Lotion',
    category: 'Bath & Body',
    price: 429,
    originalPrice: 549,
    discount: '22% off',
    offerCount: 2,
    badge: 'New Launch',
    activeIngredient: 'Hyaluronic Acid',
    range: '200 ml',
    image: 'https://images.unsplash.com/photo-1619451334792-150fd785ee74?auto=format&fit=crop&w=900&q=80',
    rating: 4.4,
    reviews: 168
  },
  {
    brand: 'Good Vibes',
    name: 'Rosehip Glow Face Cream',
    category: 'Skincare',
    price: 289,
    originalPrice: 399,
    discount: '28% off',
    offerCount: 1,
    badge: 'Budget Pick',
    activeIngredient: 'Vitamin C',
    range: '50 ml',
    image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=80',
    rating: 4.2,
    reviews: 201
  },
  {
    brand: 'Faces Canada',
    name: 'Weightless Matte Lipstick',
    category: 'Makeup',
    price: 329,
    originalPrice: 449,
    discount: '27% off',
    offerCount: 2,
    badge: 'Trending',
    activeIngredient: 'Hyaluronic Acid',
    range: '15 ml',
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=80',
    rating: 4.5,
    reviews: 390
  },
  {
    brand: 'Mamaearth',
    name: 'Retinol Night Repair Cream',
    category: 'Skincare',
    price: 649,
    originalPrice: 799,
    discount: '19% off',
    offerCount: 2,
    badge: 'Night Care',
    activeIngredient: 'Retinol',
    range: '50 ml',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80',
    rating: 4.4,
    reviews: 225
  },
  {
    brand: 'Minimalist',
    name: 'Niacinamide 10% Face Serum',
    category: 'Skincare',
    price: 549,
    originalPrice: 649,
    discount: '15% off',
    offerCount: 3,
    badge: 'Derm Favourite',
    activeIngredient: 'Niacinamide',
    range: '30 ml',
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=80',
    rating: 4.7,
    reviews: 432
  },
  {
    brand: 'Chemist at Play',
    name: 'Brightening Underarm Roll-On',
    category: 'Bath & Body',
    price: 249,
    originalPrice: 299,
    discount: '17% off',
    offerCount: 3,
    badge: 'Viral',
    activeIngredient: 'Niacinamide',
    range: '50 ml',
    image: 'https://images.unsplash.com/photo-1601612628452-9e99ced43524?auto=format&fit=crop&w=900&q=80',
    rating: 4.6,
    reviews: 617
  },
  {
    brand: 'Bare Anatomy',
    name: 'Anti-Frizz Shampoo',
    category: 'Hair Care',
    price: 379,
    originalPrice: 499,
    discount: '24% off',
    offerCount: 2,
    badge: 'Salon Edit',
    activeIngredient: 'Ceramides',
    range: '200 ml',
    image: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=900&q=80',
    rating: 4.3,
    reviews: 188
  },
  {
    brand: 'SunScoop',
    name: 'Invisible Sunscreen Mist',
    category: 'Skincare',
    price: 459,
    originalPrice: 599,
    discount: '23% off',
    offerCount: 2,
    badge: 'Outdoor Must',
    activeIngredient: 'Vitamin C',
    range: '100 ml',
    image: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=900&q=80',
    rating: 4.3,
    reviews: 149
  },
  {
    brand: 'Good Vibes',
    name: 'Coffee Body Scrub',
    category: 'Bath & Body',
    price: 319,
    originalPrice: 425,
    discount: '25% off',
    offerCount: 1,
    badge: 'Spa Time',
    activeIngredient: 'Salicylic Acid',
    range: '200 ml',
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80',
    rating: 4.1,
    reviews: 138
  },
  {
    brand: 'Faces Canada',
    name: 'Dewy Tint Blush Stick',
    category: 'Makeup',
    price: 479,
    originalPrice: 599,
    discount: '20% off',
    offerCount: 2,
    badge: 'Fresh Face',
    activeIngredient: 'Hyaluronic Acid',
    range: '15 ml',
    image: 'https://images.unsplash.com/photo-1631730486572-645c2cf29efb?auto=format&fit=crop&w=900&q=80',
    rating: 4.5,
    reviews: 242
  },
  {
    brand: 'Mamaearth',
    name: 'Rice Water Face Wash',
    category: 'Skincare',
    price: 299,
    originalPrice: 349,
    discount: '14% off',
    offerCount: 2,
    badge: 'Daily Use',
    activeIngredient: 'Ceramides',
    range: '100 ml',
    image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=80',
    rating: 4.2,
    reviews: 174
  },
  {
    brand: 'Minimalist',
    name: 'Hyaluronic Acid Cleanser',
    category: 'Skincare',
    price: 399,
    originalPrice: 499,
    discount: '20% off',
    offerCount: 2,
    badge: 'Barrier Care',
    activeIngredient: 'Hyaluronic Acid',
    range: '100 ml',
    image: 'https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?auto=format&fit=crop&w=900&q=80',
    rating: 4.6,
    reviews: 309
  }
];

export const products = Array.from({ length: 48 }, (_, index) => {
  const product = baseProducts[index % baseProducts.length];
  const cycle = Math.floor(index / baseProducts.length);

  return {
    ...product,
    id: index + 1,
    price: product.price + cycle * 15,
    originalPrice: product.originalPrice + cycle * 15,
    reviews: product.reviews + cycle * 21
  };
});
