'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, Search, Star, X } from 'lucide-react';
import { useDebounce } from 'use-debounce';

import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
}: {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
}) {
  return (
    <Card className="flex flex-col">
      <CardHeader className="p-0 relative">
        <Link href={`/products/${product.id}`}>
          <Image
            alt={product.name}
            className="object-cover rounded-t-lg aspect-video"
            height="200"
            src={product.imageUrl}
            width="400"
            data-ai-hint={product.aiHint}
          />
        </Link>
        <Button
          size="icon"
          variant="secondary"
          className="absolute top-2 right-2 rounded-full h-8 w-8"
          onClick={() => onToggleWishlist(product.id)}
          aria-label="Add to wishlist"
        >
          <Heart className={cn("h-4 w-4", isWishlisted ? "fill-red-500 text-red-500" : "text-muted-foreground")} />
        </Button>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <Badge variant="outline" className="mb-2">{product.category}</Badge>
        <Link href={`/products/${product.id}`}>
            <h3 className="text-lg font-semibold hover:text-primary">{product.name}</h3>
        </Link>
        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{product.description}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <div className="text-xl font-bold">${product.price.toFixed(2)}</div>
        <div className="flex items-center gap-1">
          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm text-muted-foreground">{product.rating} ({product.reviewCount})</span>
        </div>
      </CardFooter>
    </Card>
  );
}

export function ProductsClient({ products }: { products: Product[] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [wishlist, setWishlist] = useState<string[]>([]);
  const { toast } = useToast();

  const [debouncedSearchTerm] = useDebounce(searchTerm, 300);

  useEffect(() => {
    const storedWishlist = localStorage.getItem('shopease-wishlist');
    if (storedWishlist) {
      setWishlist(JSON.parse(storedWishlist));
    }
  }, []);

  const handleToggleWishlist = (productId: string) => {
    const newWishlist = wishlist.includes(productId)
      ? wishlist.filter((id) => id !== productId)
      : [...wishlist, productId];
    
    setWishlist(newWishlist);
    localStorage.setItem('shopease-wishlist', JSON.stringify(newWishlist));
    
    toast({
        title: wishlist.includes(productId) ? "Removed from Wishlist" : "Added to Wishlist",
        description: products.find(p => p.id === productId)?.name,
    });
  };

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(debouncedSearchTerm.toLowerCase());
      const matchesCategory =
        category === 'all' || product.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [products, debouncedSearchTerm, category]);

  const categories = useMemo(() => ['all', ...Array.from(new Set(products.map((p) => p.category)))], [products]);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              {category === 'all' ? 'All Categories' : category}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Filter by Category</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {categories.map((cat) => (
              <DropdownMenuItem key={cat} onClick={() => setCategory(cat)}>
                {cat === 'all' ? 'All Categories' : cat}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product}
            isWishlisted={wishlist.includes(product.id)}
            onToggleWishlist={handleToggleWishlist}
          />
        ))}
      </div>
      {filteredProducts.length === 0 && (
        <div className="text-center py-16 text-muted-foreground">
            <X className="mx-auto h-12 w-12" />
            <p className="mt-4">No products found.</p>
            <p>Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
