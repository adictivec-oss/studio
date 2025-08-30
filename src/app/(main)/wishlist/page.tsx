'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, Star, X } from 'lucide-react';
import type { Product } from '@/lib/types';
import { mockProducts } from '@/lib/data';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

export default function WishlistPage() {
  const [wishlistedProducts, setWishlistedProducts] = useState<Product[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const storedWishlist = localStorage.getItem('shopease-wishlist');
    if (storedWishlist) {
      const wishlistIds: string[] = JSON.parse(storedWishlist);
      const products = mockProducts.filter((p) => wishlistIds.includes(p.id));
      setWishlistedProducts(products);
    }
  }, []);

  const handleRemoveFromWishlist = (productId: string) => {
    const newWishlistProducts = wishlistedProducts.filter((p) => p.id !== productId);
    setWishlistedProducts(newWishlistProducts);
    
    const wishlistIds = newWishlistProducts.map(p => p.id);
    localStorage.setItem('shopease-wishlist', JSON.stringify(wishlistIds));

    toast({
        title: "Removed from Wishlist",
        description: mockProducts.find(p => p.id === productId)?.name,
    });
  };

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold tracking-tight">Your Wishlist</h1>
      {wishlistedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlistedProducts.map((product) => (
            <Card key={product.id} className="flex flex-col">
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
                  onClick={() => handleRemoveFromWishlist(product.id)}
                  aria-label="Remove from wishlist"
                >
                  <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                </Button>
              </CardHeader>
              <CardContent className="p-4 flex-grow">
                 <Badge variant="outline" className="mb-2">{product.category}</Badge>
                <Link href={`/products/${product.id}`}>
                  <h3 className="text-lg font-semibold hover:text-primary">{product.name}</h3>
                </Link>
              </CardContent>
              <CardFooter className="p-4 pt-0 flex justify-between items-center">
                <div className="text-xl font-bold">${product.price.toFixed(2)}</div>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm text-muted-foreground">{product.rating}</span>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="text-center py-20">
            <CardContent className="flex flex-col items-center gap-4">
              <div className="p-3 rounded-full bg-primary/10">
                <Heart className="h-10 w-10 text-primary" />
              </div>
              <h2 className="text-2xl font-semibold">Your wishlist is empty</h2>
              <p className="text-muted-foreground">
                Add products you like to your wishlist to see them here.
              </p>
              <Button asChild>
                <Link href="/products">Browse Products</Link>
              </Button>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
