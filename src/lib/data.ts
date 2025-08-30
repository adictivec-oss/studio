import { Product, Order } from './types';

export const mockSuppliers = {
  'sup-1': { id: 'sup-1', name: 'Global Goods Co.', rating: 4.8, reviews: 1200, shippingTime: '5-7 days' },
  'sup-2': { id: 'sup-2', name: 'FastShip Emporium', rating: 4.5, reviews: 850, shippingTime: '3-5 days' },
  'sup-3': { id: 'sup-3', name: 'EcoWareHouse', rating: 4.9, reviews: 2500, shippingTime: '7-10 days' },
};

export const mockProducts: Product[] = [
  {
    id: 'prod-1',
    name: 'Smart Fitness Tracker',
    category: 'Electronics',
    description: 'A sleek and waterproof fitness tracker with heart rate monitoring, step counting, and sleep analysis. Pairs with iOS and Android devices.',
    price: 49.99,
    imageUrl: 'https://picsum.photos/600/400?random=1',
    stock: 150,
    rating: 4.7,
    reviewCount: 340,
    supplier: mockSuppliers['sup-1'],
    aiHint: 'fitness tracker'
  },
  {
    id: 'prod-2',
    name: 'Ergonomic Office Chair',
    category: 'Furniture',
    description: 'High-back ergonomic chair with adjustable lumbar support, armrests, and a breathable mesh design for maximum comfort during long work hours.',
    price: 189.99,
    imageUrl: 'https://picsum.photos/600/400?random=2',
    stock: 45,
    rating: 4.9,
    reviewCount: 512,
    supplier: mockSuppliers['sup-2'],
    aiHint: 'office chair'
  },
  {
    id: 'prod-3',
    name: 'Bamboo Cutting Board Set',
    category: 'Kitchenware',
    description: 'A set of three organic bamboo cutting boards in various sizes. Durable, eco-friendly, and gentle on knives.',
    price: 24.99,
    imageUrl: 'https://picsum.photos/600/400?random=3',
    stock: 300,
    rating: 4.8,
    reviewCount: 890,
    supplier: mockSuppliers['sup-3'],
    aiHint: 'kitchen board'
  },
  {
    id: 'prod-4',
    name: 'Wireless Noise-Cancelling Headphones',
    category: 'Electronics',
    description: 'Over-ear headphones with active noise-cancellation, 30-hour battery life, and high-fidelity sound. Comes with a carrying case.',
    price: 149.99,
    imageUrl: 'https://picsum.photos/600/400?random=4',
    stock: 80,
    rating: 4.6,
    reviewCount: 1250,
    supplier: mockSuppliers['sup-1'],
    aiHint: 'wireless headphones'
  },
  {
    id: 'prod-5',
    name: 'Portable Espresso Maker',
    category: 'Kitchenware',
    description: 'A compact and lightweight manual espresso machine, perfect for camping, traveling, or small kitchens. No batteries or electricity needed.',
    price: 59.99,
    imageUrl: 'https://picsum.photos/600/400?random=5',
    stock: 120,
    rating: 4.5,
    reviewCount: 450,
    supplier: mockSuppliers['sup-2'],
    aiHint: 'espresso maker'
  },
  {
    id: 'prod-6',
    name: 'Organic Yoga Mat',
    category: 'Sports & Outdoors',
    description: 'Eco-friendly yoga mat made from natural tree rubber and jute fiber. Non-slip surface provides excellent grip and cushioning.',
    price: 39.99,
    imageUrl: 'https://picsum.photos/600/400?random=6',
    stock: 200,
    rating: 4.9,
    reviewCount: 680,
    supplier: mockSuppliers['sup-3'],
    aiHint: 'yoga mat'
  },
   {
    id: 'prod-7',
    name: 'Smart Garden Kit',
    category: 'Home & Garden',
    description: 'Indoor herb garden with automated LED grow lights and self-watering system. Grow fresh herbs year-round without a balcony.',
    price: 89.99,
    imageUrl: 'https://picsum.photos/600/400?random=7',
    stock: 95,
    rating: 4.7,
    reviewCount: 320,
    supplier: mockSuppliers['sup-3'],
    aiHint: 'smart garden'
  },
  {
    id: 'prod-8',
    name: 'Travel Backpack 40L',
    category: 'Sports & Outdoors',
    description: 'A versatile and durable travel backpack with multiple compartments, padded laptop sleeve, and water-resistant fabric.',
    price: 79.99,
    imageUrl: 'https://picsum.photos/600/400?random=8',
    stock: 110,
    rating: 4.8,
    reviewCount: 950,
    supplier: mockSuppliers['sup-2'],
    aiHint: 'travel backpack'
  },
];

export const mockOrders: Order[] = [
  { id: 'ord-001', product: 'Smart Fitness Tracker', customer: 'Liam Johnson', date: '2023-06-23', status: 'Delivered', total: 49.99 },
  { id: 'ord-002', product: 'Ergonomic Office Chair', customer: 'Olivia Smith', date: '2023-06-24', status: 'Delivered', total: 189.99 },
  { id: 'ord-003', product: 'Bamboo Cutting Board Set', customer: 'Noah Williams', date: '2023-06-24', status: 'Shipped', total: 24.99 },
  { id: 'ord-004', product: 'Wireless Headphones', customer: 'Emma Brown', date: '2023-06-25', status: 'Pending', total: 149.99 },
  { id: 'ord-005', product: 'Portable Espresso Maker', customer: 'Ava Jones', date: '2023-06-25', status: 'Shipped', total: 59.99 },
  { id: 'ord-006', product: 'Organic Yoga Mat', customer: 'James Garcia', date: '2023-06-26', status: 'Delivered', total: 39.99 },
  { id: 'ord-007', product: 'Smart Garden Kit', customer: 'Sophia Miller', date: '2023-06-26', status: 'Cancelled', total: 89.99 },
];
