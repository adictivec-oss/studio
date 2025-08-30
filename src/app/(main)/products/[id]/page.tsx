'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  Star,
  ShieldCheck,
  Truck,
  DollarSign,
  Heart,
  Camera,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { mockProducts } from '@/lib/data';
import type { Product } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

function ProfitCalculator({ productPrice }: { productPrice: number }) {
  const [shipping, setShipping] = useState(5);
  const [sellingPrice, setSellingPrice] = useState(productPrice * 2);
  const [profit, setProfit] = useState(0);

  useEffect(() => {
    const cost = productPrice + shipping;
    const calculatedProfit = sellingPrice - cost;
    setProfit(calculatedProfit);
  }, [productPrice, shipping, sellingPrice]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Profit Calculator</CardTitle>
        <CardDescription>
          Estimate your potential profit margin.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Product Cost</Label>
            <Input value={`$${productPrice.toFixed(2)}`} readOnly />
          </div>
          <div className="space-y-2">
            <Label htmlFor="shipping">Shipping Fees</Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="shipping"
                type="number"
                value={shipping}
                onChange={(e) => setShipping(parseFloat(e.target.value) || 0)}
                className="pl-8"
              />
            </div>
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="selling-price">Your Selling Price</Label>
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="selling-price"
              type="number"
              value={sellingPrice}
              onChange={(e) => setSellingPrice(parseFloat(e.target.value) || 0)}
              className="pl-8"
            />
          </div>
        </div>
        <Separator />
        <div className="flex justify-between items-center text-lg font-bold">
          <span>Potential Profit:</span>
          <span className={profit > 0 ? 'text-green-600' : 'text-red-600'}>
            ${profit.toFixed(2)}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const foundProduct = mockProducts.find((p) => p.id === params.id);
    setProduct(foundProduct);

    if (foundProduct) {
      const storedWishlist = localStorage.getItem('shopease-wishlist');
      if (storedWishlist) {
        const wishlist = JSON.parse(storedWishlist);
        setIsWishlisted(wishlist.includes(foundProduct.id));
      }
    }
  }, [params.id]);

  const handleToggleWishlist = () => {
    if (!product) return;
    const storedWishlist = localStorage.getItem('shopease-wishlist') || '[]';
    let wishlist = JSON.parse(storedWishlist);
    
    if (wishlist.includes(product.id)) {
      wishlist = wishlist.filter((id: string) => id !== product.id);
      setIsWishlisted(false);
      toast({ title: 'Removed from Wishlist', description: product.name });
    } else {
      wishlist.push(product.id);
      setIsWishlisted(true);
      toast({ title: 'Added to Wishlist', description: product.name });
    }
    
    localStorage.setItem('shopease-wishlist', JSON.stringify(wishlist));
  };

  if (!product) {
    return notFound();
  }

  const images = [
    product.imageUrl,
    product.imageUrl.replace('?random=','?random=10'),
    product.imageUrl.replace('?random=','?random=11'),
    product.imageUrl.replace('?random=','?random=12'),
  ];

  return (
    <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
      <div className="space-y-4">
        <Carousel className="w-full">
          <CarouselContent>
            {images.map((src, index) => (
              <CarouselItem key={index}>
                <Card>
                  <CardContent className="flex aspect-video items-center justify-center p-0">
                    <Image
                      alt={`${product.name} view ${index + 1}`}
                      className="object-cover rounded-lg"
                      src={src}
                      width={800}
                      height={450}
                      data-ai-hint={product.aiHint}
                    />
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4" />
          <CarouselNext className="right-4" />
        </Carousel>
        <Card>
          <CardHeader>
            <CardTitle>Supplier Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span className="font-semibold">{product.supplier.name}</span>
              <div className="flex items-center gap-1">
                <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                <span>{product.supplier.rating} ({product.supplier.reviews} reviews)</span>
              </div>
            </div>
            <Separator />
            <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                    <Truck className="h-5 w-5 text-muted-foreground" />
                    <span>Ships in {product.supplier.shippingTime}</span>
                </div>
                 <div className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-muted-foreground" />
                    <span>Verified Supplier</span>
                </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Badge variant="outline">{product.category}</Badge>
        <h1 className="text-4xl font-bold">{product.name}</h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
            <span>{product.rating} ({product.reviewCount} reviews)</span>
          </div>
          <Separator orientation="vertical" className="h-6" />
          <span className="text-green-600 font-semibold">{product.stock} in stock</span>
        </div>
        <p className="text-muted-foreground text-lg">{product.description}</p>
        
        <div className="text-5xl font-extrabold text-primary">${product.price.toFixed(2)}</div>
        
        <div className="flex gap-4">
          <Button size="lg" className="flex-1">Add to Cart</Button>
          <Button size="lg" variant="outline" onClick={handleToggleWishlist} className="flex-1">
            <Heart className={cn("mr-2 h-5 w-5", isWishlisted && "fill-red-500 text-red-500")} />
            {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-4">
            <Card className="p-4 flex flex-col items-center justify-center text-center">
                 <h4 className="font-semibold">Visualize in Your Space</h4>
                 <p className="text-xs text-muted-foreground mb-2">See how it looks before you buy.</p>
                 <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button variant="accent">
                            <Camera className="mr-2 h-4 w-4" /> View in AR
                        </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                        <AlertDialogTitle>Augmented Reality Preview</AlertDialogTitle>
                        <AlertDialogDescription>
                            This feature allows you to use your phone's camera to visualize the product in your own space. The AR experience is not available in this demo.
                        </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction>Continue</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </Card>
            <div className="col-span-2 md:col-span-1">
                 <ProfitCalculator productPrice={product.price} />
            </div>
        </div>

      </div>
    </div>
  );
}
