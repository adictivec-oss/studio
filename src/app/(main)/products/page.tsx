import { mockProducts } from '@/lib/data';
import { ProductsClient } from './client';

export default function ProductsPage() {
  const products = mockProducts;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Products</h1>
      </div>
      <ProductsClient products={products} />
    </div>
  );
}
