import { Product } from '@/lib/supabase'

// Import product images
import blackcotton from '@/assets/products/black-cotton.jpg'
import whiteCottonTee from '@/assets/products/white-cotton-tee.jpg'
import grayMelangeTee from '@/assets/products/gray-melange-tee.jpg'
import oliveGreenTee from '@/assets/products/olive-green-tee.jpg'
import oversizedStreetwear from '@/assets/products/oversized-streetwear.jpg'
import navyPolo from '@/assets/products/navy-polo.jpg'
import whitePolo from '@/assets/products/white-polo.jpg'
import charcoalPolo from '@/assets/products/charcoal-polo.jpg'
import royalBluePolo from '@/assets/products/royal-blue-polo.jpg'
import blackHoodie from '@/assets/products/black-hoodie.jpg'
import grayZipHoodie from '@/assets/products/gray-zip-hoodie.jpg'
import navyHoodie from '@/assets/products/navy-hoodie.jpg'
import blackTankTop from '@/assets/products/black-tank-top.jpg'


export const products: Product[] = [
  // Cotton Round Neck T-Shirts (5 products)
  {
    id: 'cotton-basic-black',
    name: 'Essential Cotton Tee - Black',
    description: 'Premium 100% cotton round neck t-shirt. Soft, comfortable, and perfect for everyday wear. Classic fit with reinforced seams.',
    price_inr: 399,
    category: 'Cotton Round Neck',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [blackcotton],
    stock: 50,
    rating: 4.8,
    reviews_count: 124,
    is_featured: true,
  },
  {
    id: 'cotton-basic-white',
    name: 'Classic White Cotton Tee',
    description: 'Timeless white cotton t-shirt made from premium combed cotton. Pre-shrunk and color-fast for long-lasting wear.',
    price_inr: 399,
    category: 'Cotton Round Neck',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [whiteCottonTee],
    stock: 45,
    rating: 4.7,
    reviews_count: 89,
  },
  {
    id: 'cotton-navy-blue',
    name: 'Navy Blue Cotton Essential',
    description: 'Deep navy blue cotton t-shirt with superior color retention. Lightweight yet durable construction.',
    price_inr: 549,
    category: 'Cotton Round Neck',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [navyPolo],
    stock: 38,
    rating: 4.6,
    reviews_count: 67,
    is_new: true,
  },
  {
    id: 'cotton-gray-melange',
    name: 'Gray Melange Cotton Tee',
    description: 'Stylish gray melange cotton t-shirt with a modern heather finish. Breathable and moisture-wicking.',
    price_inr: 499,
    category: 'Cotton Round Neck',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [grayMelangeTee],
    stock: 42,
    rating: 4.9,
    reviews_count: 156,
  },
  {
    id: 'cotton-olive-green',
    name: 'Olive Green Cotton Classic',
    description: 'Military-inspired olive green cotton t-shirt. Sturdy construction meets comfort in this versatile piece.',
    price_inr: 499,
    category: 'Cotton Round Neck',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [oliveGreenTee],
    stock: 35,
    rating: 4.5,
    reviews_count: 93,
  },

  // Oversized T-Shirts (5 products)
  {
    id: 'oversized-streetwear-black',
    name: 'Streetwear Oversized Black Tee',
    description: 'Ultra-comfortable oversized fit t-shirt perfect for streetwear styling. Drop shoulders and relaxed silhouette.',
    price_inr: 699,
    category: 'Oversized T-Shirts',
    sizes: ['M', 'L', 'XL', 'XXL'],
    images: [oversizedStreetwear],
    stock: 28,
    rating: 4.8,
    reviews_count: 78,
    is_featured: true,
  },
  {
    id: 'oversized-vintage-wash',
    name: 'Vintage Wash Oversized Tee',
    description: 'Retro-styled oversized t-shirt with vintage wash effect. Soft hand feel with contemporary urban fit.',
    price_inr: 599,
    category: 'Oversized T-Shirts',
    sizes: ['M', 'L', 'XL', 'XXL'],
    images: [oversizedStreetwear],
    stock: 32,
    rating: 4.7,
    reviews_count: 104,
    is_new: true,
  },
  {
    id: 'oversized-cream-beige',
    name: 'Cream Beige Oversized Essential',
    description: 'Minimalist cream beige oversized tee. Perfect for layering and casual styling with premium cotton blend.',
    price_inr: 449,
    category: 'Oversized T-Shirts',
    sizes: ['M', 'L', 'XL'],
    images: [oversizedStreetwear],
    stock: 25,
    rating: 4.6,
    reviews_count: 61,
  },
  {
    id: 'oversized-forest-green',
    name: 'Forest Green Oversized Tee',
    description: 'Bold forest green oversized t-shirt with enhanced durability. Perfect for making a statement.',
    price_inr: 749,
    category: 'Oversized T-Shirts',
    sizes: ['M', 'L', 'XL', 'XXL'],
    images: [oversizedStreetwear],
    stock: 30,
    rating: 4.8,
    reviews_count: 87,
  },
  {
    id: 'oversized-burgundy',
    name: 'Burgundy Oversized Streetwear',
    description: 'Rich burgundy oversized fit with modern streetwear aesthetics. Superior comfort and style combined.',
    price_inr: 549,
    category: 'Oversized T-Shirts',
    sizes: ['M', 'L', 'XL', 'XXL'],
    images: [oversizedStreetwear],
    stock: 22,
    rating: 4.9,
    reviews_count: 95,
  },

  // Polycotton Polo Shirts (5 products)
  {
    id: 'polo-classic-navy',
    name: 'Classic Navy Polo Shirt',
    description: 'Premium polycotton polo with traditional collar and three-button placket. Perfect for smart-casual occasions.',
    price_inr: 299,
    category: 'Polycotton Polo Shirts',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [navyPolo],
    stock: 40,
    rating: 4.7,
    reviews_count: 112,
    is_featured: true,
  },
  {
    id: 'polo-white-premium',
    name: 'Premium White Polo',
    description: 'Crisp white polycotton polo shirt with ribbed collar and cuffs. Moisture-wicking and wrinkle-resistant.',
    price_inr: 399,
    category: 'Polycotton Polo Shirts',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [whitePolo],
    stock: 35,
    rating: 4.8,
    reviews_count: 89,
  },
  {
    id: 'polo-charcoal-gray',
    name: 'Charcoal Gray Performance Polo',
    description: 'Modern charcoal gray polo with performance fabric technology. Ideal for work and weekend wear.',
    price_inr: 449,
    category: 'Polycotton Polo Shirts',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [charcoalPolo],
    stock: 38,
    rating: 4.6,
    reviews_count: 76,
    is_new: true,
  },
  {
    id: 'polo-royal-blue',
    name: 'Royal Blue Classic Polo',
    description: 'Vibrant royal blue polo shirt with traditional styling. Comfortable polycotton blend for all-day wear.',
    price_inr: 299,
    category: 'Polycotton Polo Shirts',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [royalBluePolo],
    stock: 44,
    rating: 4.7,
    reviews_count: 98,
  },
  {
    id: 'polo-burgundy-premium',
    name: 'Burgundy Premium Polo',
    description: 'Sophisticated burgundy polo with enhanced fit and finish. Perfect for professional and casual settings.',
    price_inr: 549,
    category: 'Polycotton Polo Shirts',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [navyPolo],
    stock: 29,
    rating: 4.9,
    reviews_count: 134,
  },

  // Premium Hoodies (5 products)
  {
    id: 'hoodie-black-essential',
    name: 'Essential Black Hoodie',
    description: 'Premium cotton-blend hoodie with adjustable drawstrings and kangaroo pocket. Perfect for layering.',
    price_inr: 899,
    category: 'Premium Hoodies',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [blackHoodie],
    stock: 35,
    rating: 4.8,
    reviews_count: 167,
    is_featured: true,
  },
  {
    id: 'hoodie-gray-melange',
    name: 'Gray Melange Zip Hoodie',
    description: 'Stylish zip-up hoodie in gray melange with premium quality zipper and reinforced pockets.',
    price_inr: 299,
    category: 'Premium Hoodies',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [grayZipHoodie],
    stock: 28,
    rating: 4.7,
    reviews_count: 89,
    is_new: true,
  },
  {
    id: 'hoodie-navy-premium',
    name: 'Navy Premium Pullover Hoodie',
    description: 'Ultra-soft navy hoodie with fleece lining. Perfect weight for year-round comfort and style.',
    price_inr: 299,
    category: 'Premium Hoodies',
    sizes: ['M', 'L', 'XL', 'XXL'],
    images: [navyHoodie],
    stock: 31,
    rating: 4.9,
    reviews_count: 123,
  },
  {
    id: 'hoodie-olive-streetwear',
    name: 'Olive Streetwear Hoodie',
    description: 'Urban-inspired olive green hoodie with oversized fit and premium cotton construction.',
    price_inr: 299,
    category: 'Premium Hoodies',
    sizes: ['M', 'L', 'XL', 'XXL'],
    images: [oversizedStreetwear],
    stock: 24,
    rating: 4.6,
    reviews_count: 74,
  },
  {
    id: 'hoodie-burgundy-luxury',
    name: 'Burgundy Luxury Hoodie',
    description: 'Luxurious burgundy hoodie with premium fabric blend and sophisticated finish. Limited edition.',
    price_inr: 299,
    category: 'Premium Hoodies',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [blackHoodie],
    stock: 18,
    rating: 4.9,
    reviews_count: 156,
  },

  // Additional Varieties (2+ products)
  {
    id: 'tank-top-black',
    name: 'Athletic Black Tank Top',
    description: 'Performance tank top for workouts and casual wear. Moisture-wicking fabric with comfortable fit.',
    price_inr: 599,
    category: 'Tank Tops',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [blackTankTop],
    stock: 40,
    rating: 4.5,
    reviews_count: 45,
    is_new: true,
  },
  {
    id: 'henley-navy-long-sleeve',
    name: 'Navy Long Sleeve Henley',
    description: 'Classic henley shirt with long sleeves and three-button neckline. Perfect for transitional weather.',
    price_inr: 1149,
    category: 'Long Sleeve',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [navyPolo],
    stock: 26,
    rating: 4.7,
    reviews_count: 68,
  },
]

export const categories = [
  'All',
  'Cotton Round Neck',
  'Oversized T-Shirts', 
  'Polycotton Polo Shirts',
  'Premium Hoodies',
  'Tank Tops',
  'Long Sleeve',
]

export const sizes = ['S', 'M', 'L', 'XL', 'XXL']

export const priceRanges = [
  { label: 'Under ₹1000', min: 0, max: 999 },
  { label: '₹1000 - ₹1500', min: 1000, max: 1499 },
  { label: '₹1500 - ₹2000', min: 1500, max: 1999 },
  { label: 'Above ₹2000', min: 2000, max: 10000 },
]

export const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-low-high', label: 'Price: Low to High' },
  { value: 'price-high-low', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'popular', label: 'Most Popular' },
]

// Utility functions
export const getProductsByCategory = (category: string): Product[] => {
  if (category === 'All' || !category) return products
  return products.filter((product) => product.category === category)
}

export const getFeaturedProducts = (): Product[] => {
  return products.filter((product) => product.is_featured)
}

export const getNewProducts = (): Product[] => {
  return products.filter((product) => product.is_new)
}

export const searchProducts = (query: string): Product[] => {
  const lowercaseQuery = query.toLowerCase()
  return products.filter(
    (product) =>
      product.name.toLowerCase().includes(lowercaseQuery) ||
      product.description.toLowerCase().includes(lowercaseQuery) ||
      product.category.toLowerCase().includes(lowercaseQuery)
  )
}

export const filterProducts = (
  products: Product[],
  filters: {
    category?: string
    priceRange?: [number, number]
    size?: string
    search?: string
  }
): Product[] => {
  let filtered = [...products]

  if (filters.category && filters.category !== 'All') {
    filtered = filtered.filter((product) => product.category === filters.category)
  }

  if (filters.priceRange) {
    const [min, max] = filters.priceRange
    filtered = filtered.filter(
      (product) => product.price_inr >= min && product.price_inr <= max
    )
  }

  if (filters.size) {
    filtered = filtered.filter((product) => product.sizes.includes(filters.size))
  }

  if (filters.search) {
    const query = filters.search.toLowerCase()
    filtered = filtered.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    )
  }

  return filtered
}

export const sortProducts = (products: Product[], sortBy: string): Product[] => {
  const sorted = [...products]

  switch (sortBy) {
    case 'price-low-high':
      return sorted.sort((a, b) => a.price_inr - b.price_inr)
    case 'price-high-low':
      return sorted.sort((a, b) => b.price_inr - a.price_inr)
    case 'rating':
      return sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0))
    case 'popular':
      return sorted.sort((a, b) => (b.reviews_count || 0) - (a.reviews_count || 0))
    case 'newest':
    default:
      return sorted // Assuming the array is already in newest-first order
  }
}