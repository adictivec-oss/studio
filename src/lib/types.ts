export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  imageUrl: string;
  stock: number;
  rating: number;
  reviewCount: number;
  supplier: Supplier;
  aiHint: string;
};

export type Supplier = {
  id: string;
  name: string;
  rating: number;
  reviews: number;
  shippingTime: string;
};

export type Order = {
  id: string;
  product: string;
  customer: string;
  date: string;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled';
  total: number;
};
