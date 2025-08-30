'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Wand2, Lightbulb, DollarSign } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { adjustDynamicPricing, type AdjustDynamicPricingOutput } from '@/ai/flows/dynamic-pricing-adjustment';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

const defaultCompetitorData = JSON.stringify(
  [
    { "competitor": "ShopA", "price": 48.50 },
    { "competitor": "RetailB", "price": 51.00 },
    { "competitor": "MarketC", "price": 49.00 }
  ],
  null,
  2
);

const defaultDemandData = JSON.stringify(
  {
    "search_volume": "high",
    "seasonal_trend": "stable",
    "conversion_rate": "3.5%"
  },
  null,
  2
);

const formSchema = z.object({
  productId: z.string().min(1, "Product ID is required."),
  currentPrice: z.coerce.number().positive("Price must be a positive number."),
  competitorPricingData: z.string().refine(
    (val) => {
      try {
        JSON.parse(val);
        return true;
      } catch {
        return false;
      }
    },
    { message: "Invalid JSON format." }
  ),
  marketDemandData: z.string().refine(
    (val) => {
      try {
        JSON.parse(val);
        return true;
      } catch {
        return false;
      }
    },
    { message: "Invalid JSON format." }
  ),
});

export default function DynamicPricingPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AdjustDynamicPricingOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      productId: 'prod-1',
      currentPrice: 49.99,
      competitorPricingData: defaultCompetitorData,
      marketDemandData: defaultDemandData,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const res = await adjustDynamicPricing(values);
      setResult(res);
      toast({
        title: "Pricing Suggestion Generated!",
        description: "The AI has analyzed the data and provided a new price."
      })
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to get pricing suggestion. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight">AI Dynamic Pricing</h1>
        <p className="text-muted-foreground">Optimize your product prices using real-time market data and AI analysis.</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <Card>
            <CardHeader>
            <CardTitle>Market Input</CardTitle>
            <CardDescription>
                Provide the data for AI analysis.
            </CardDescription>
            </CardHeader>
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
                <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="productId"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Product ID</FormLabel>
                        <FormControl>
                        <Input placeholder="e.g., prod-1" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="currentPrice"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Current Price</FormLabel>
                        <FormControl>
                        <Input type="number" step="0.01" placeholder="e.g., 49.99" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                </div>
                <FormField
                    control={form.control}
                    name="competitorPricingData"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Competitor Pricing (JSON)</FormLabel>
                        <FormControl>
                        <Textarea placeholder="Enter JSON data" {...field} rows={8} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="marketDemandData"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Market Demand (JSON)</FormLabel>
                        <FormControl>
                        <Textarea placeholder="Enter JSON data" {...field} rows={8} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                </CardContent>
                <CardFooter>
                <Button type="submit" disabled={loading}>
                    {loading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                    <Wand2 className="mr-2 h-4 w-4" />
                    )}
                    Adjust Price
                </Button>
                </CardFooter>
            </form>
            </Form>
        </Card>
        
        <div className="space-y-4">
            {loading && (
            <Card className="flex items-center justify-center min-h-[400px]">
                <div className="text-center text-muted-foreground">
                <Loader2 className="mx-auto h-8 w-8 animate-spin" />
                <p className="mt-2">AI is analyzing the market...</p>
                </div>
            </Card>
            )}
            {result && (
            <Card className="bg-accent/30 border-accent">
                <CardHeader>
                <CardTitle>AI Suggestion</CardTitle>
                <CardDescription>
                    Optimal pricing based on your inputs.
                </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-center text-center gap-4 p-6 bg-background rounded-lg">
                    <div>
                      <p className="text-sm text-muted-foreground">Current Price</p>
                      <p className="text-2xl font-semibold line-through">${form.getValues('currentPrice').toFixed(2)}</p>
                    </div>
                     <div className="text-primary">
                      <p className="text-lg font-semibold">Suggested Price</p>
                      <p className="text-5xl font-bold">${result.suggestedPrice.toFixed(2)}</p>
                    </div>
                  </div>
                  
                  <Separator />

                  <div>
                    <h4 className="font-semibold flex items-center mb-2"><Lightbulb className="w-4 h-4 mr-2 text-yellow-500" />Reasoning</h4>
                    <p className="text-sm text-muted-foreground bg-background/50 p-4 rounded-md border">{result.reasoning}</p>
                  </div>
                </CardContent>
            </Card>
            )}
            {!loading && !result && (
              <Card className="flex items-center justify-center min-h-[400px] border-dashed">
                <div className="text-center text-muted-foreground">
                <DollarSign className="mx-auto h-12 w-12" />
                <p className="mt-2">Your pricing suggestion will appear here.</p>
                </div>
              </Card>
            )}
        </div>

        </div>
    </div>
  );
}
