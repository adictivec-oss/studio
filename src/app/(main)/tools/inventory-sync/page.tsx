'use client';

import { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Wand2, Plus, Trash2, ArrowDown, ArrowUp } from 'lucide-react';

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
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { crossPlatformInventorySync, type CrossPlatformInventorySyncOutput } from '@/ai/flows/cross-platform-inventory-sync';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const inventorySchema = z.object({
  platform: z.string().min(1, 'Platform name is required.'),
  count: z.coerce.number().min(0, 'Inventory must be 0 or more.'),
});

const formSchema = z.object({
  productName: z.string().min(1, 'Product name is required.'),
  desiredTotalInventory: z.coerce.number().min(0, 'Desired inventory must be 0 or more.'),
  platformInventories: z.array(inventorySchema).min(1, 'At least one platform is required.'),
});

type FormValues = z.infer<typeof formSchema>;

export default function InventorySyncPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CrossPlatformInventorySyncOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      productName: 'Smart Fitness Tracker',
      desiredTotalInventory: 100,
      platformInventories: [
        { platform: 'Shopify', count: 50 },
        { platform: 'Amazon', count: 30 },
        { platform: 'eBay', count: 15 },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'platformInventories',
  });

  async function onSubmit(values: FormValues) {
    setLoading(true);
    setResult(null);
    try {
      const platformInventoriesRecord = values.platformInventories.reduce((acc, item) => {
        acc[item.platform] = item.count;
        return acc;
      }, {} as Record<string, number>);

      const res = await crossPlatformInventorySync({
        productName: values.productName,
        desiredTotalInventory: values.desiredTotalInventory,
        platformInventories: platformInventoriesRecord,
      });

      setResult(res);
      toast({
        title: "Inventory Plan Generated!",
        description: "AI has calculated the optimal inventory adjustments."
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to sync inventory. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  }

  const currentTotal = form.watch('platformInventories').reduce((sum, item) => sum + (item.count || 0), 0);

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold tracking-tight">Cross-Platform Inventory Sync</h1>
      <p className="text-muted-foreground">Automatically synchronize inventory levels across all your sales channels.</p>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <Card>
            <CardHeader>
              <CardTitle>Current Inventory Status</CardTitle>
              <CardDescription>Enter the product and its stock levels on each platform.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="productName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Product Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Smart Watch" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="desiredTotalInventory"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Desired Total Inventory</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 100" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div>
                <Label>Platform Inventories (Current Total: {currentTotal})</Label>
                <div className="space-y-2 mt-2">
                  {fields.map((field, index) => (
                    <div key={field.id} className="flex gap-2 items-center">
                      <FormField
                        control={form.control}
                        name={`platformInventories.${index}.platform`}
                        render={({ field }) => (
                          <FormItem className="flex-1">
                            <FormControl>
                              <Input placeholder="Platform Name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name={`platformInventories.${index}.count`}
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input type="number" placeholder="Stock" {...field} className="w-24" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
                <Button type="button" variant="outline" size="sm" className="mt-2" onClick={() => append({ platform: '', count: 0 })}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Platform
                </Button>
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={loading}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                Generate Sync Plan
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>AI-Powered Sync Plan</CardTitle>
              <CardDescription>Recommended adjustments to reach your desired total inventory.</CardDescription>
            </CardHeader>
            <CardContent>
              {loading && <div className="text-center py-10"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>}
              {!loading && !result && <div className="text-center py-10 text-muted-foreground">Your inventory sync plan will appear here.</div>}
              {result && (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Platform</TableHead>
                      <TableHead>Current</TableHead>
                      <TableHead>Adjustment</TableHead>
                      <TableHead>New Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {Object.entries(result).map(([platform, adjustment]) => {
                      const currentCount = form.getValues('platformInventories').find(p => p.platform === platform)?.count ?? 0;
                      return (
                        <TableRow key={platform}>
                          <TableCell className="font-medium">{platform}</TableCell>
                          <TableCell>{currentCount}</TableCell>
                          <TableCell className={cn(
                            "font-semibold flex items-center",
                            adjustment > 0 ? "text-green-600" : "text-red-600"
                          )}>
                            {adjustment > 0 ? <ArrowUp className="h-4 w-4 mr-1"/> : <ArrowDown className="h-4 w-4 mr-1"/>}
                            {adjustment > 0 ? `+${adjustment}` : adjustment}
                          </TableCell>
                          <TableCell>{currentCount + adjustment}</TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </form>
      </Form>
    </div>
  );
}
