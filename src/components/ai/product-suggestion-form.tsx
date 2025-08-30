'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Wand2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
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
import { suggestProducts, type SuggestProductsOutput } from '@/ai/flows/product-suggestion-based-on-trends';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  marketTrends: z.string().min(10, {
    message: 'Please enter at least 10 characters for market trends.',
  }),
  socialMediaActivity: z.string().min(10, {
    message: 'Please enter at least 10 characters for social media activity.',
  }),
  userInterests: z.string().min(10, {
    message: 'Please enter at least 10 characters for user interests.',
  }),
});

export function ProductSuggestionForm() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SuggestProductsOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      marketTrends: 'Sustainable and eco-friendly products, home fitness equipment',
      socialMediaActivity: 'Viral challenges on TikTok, minimalist aesthetics on Instagram',
      userInterests: 'Gardening, pet care, DIY projects',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const res = await suggestProducts(values);
      setResult(res);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to get product suggestions. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle>AI Product Suggestions</CardTitle>
          <CardDescription>
            Get profitable product ideas based on market data.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="marketTrends"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Market Trends</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Rise of vintage fashion, demand for smart home devices"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="socialMediaActivity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Social Media Activity</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., #TikTokMadeMeBuyIt, unboxing videos"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="userInterests"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>User Interests</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Gaming, sustainable living, home decor"
                        {...field}
                      />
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
                Generate Ideas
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
              <p className="mt-2">AI is brainstorming ideas...</p>
            </div>
          </Card>
        )}
        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Suggested Products</CardTitle>
              <CardDescription>
                Based on your input, here are some product ideas.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5">
                {result.suggestedProducts.map((product, index) => (
                  <li key={index}>{product}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
