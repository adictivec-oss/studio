'use server';
/**
 * @fileOverview Automatically synchronizes inventory levels across all connected dropshipping platforms and sales channels.
 *
 * - crossPlatformInventorySync - A function that handles the inventory synchronization process.
 * - CrossPlatformInventorySyncInput - The input type for the crossPlatformInventorySync function.
 * - CrossPlatformInventorySyncOutput - The return type for the crossPlatformInventorySync function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CrossPlatformInventorySyncInputSchema = z.object({
  productName: z.string().describe('The name of the product to synchronize inventory for.'),
  platformInventories: z.record(z.string(), z.number()).describe(
    'A record of platform names to inventory counts, e.g. `{shopify: 10, amazon: 5}`.  Platforms include shopify, amazon, ebay etc.'
  ),
  desiredTotalInventory: z.number().describe('The desired total inventory across all platforms.'),
});
export type CrossPlatformInventorySyncInput = z.infer<typeof CrossPlatformInventorySyncInputSchema>;

const CrossPlatformInventorySyncOutputSchema = z.record(z.string(), z.number()).describe(
  'A record of platform names to suggested inventory adjustments, e.g. `{shopify: -2, amazon: +2}`.  Negative numbers indicate a decrease in inventory, positive numbers indicate an increase.'
);
export type CrossPlatformInventorySyncOutput = z.infer<typeof CrossPlatformInventorySyncOutputSchema>;

export async function crossPlatformInventorySync(input: CrossPlatformInventorySyncInput): Promise<CrossPlatformInventorySyncOutput> {
  return crossPlatformInventorySyncFlow(input);
}

const inventorySyncPrompt = ai.definePrompt({
  name: 'inventorySyncPrompt',
  input: {schema: CrossPlatformInventorySyncInputSchema},
  output: {schema: CrossPlatformInventorySyncOutputSchema},
  prompt: `You are an expert inventory manager for a dropshipping business.

  Given the current inventory levels across different platforms and the desired total inventory, suggest inventory adjustments for each platform to achieve the desired total inventory while minimizing disruption.

  Product Name: {{{productName}}}
  Current Platform Inventories: {{JSON.stringify platformInventories}}
  Desired Total Inventory: {{{desiredTotalInventory}}}

  Return a JSON object where each key is the platform name and the value is the suggested inventory adjustment (positive or negative).  The sum of the adjustments should equal to the difference between the current total inventory and the desired total inventory.
  Do not suggest adjustments which will cause the inventory to go below zero on any platform.
`,
});

const crossPlatformInventorySyncFlow = ai.defineFlow(
  {
    name: 'crossPlatformInventorySyncFlow',
    inputSchema: CrossPlatformInventorySyncInputSchema,
    outputSchema: CrossPlatformInventorySyncOutputSchema,
  },
  async input => {
    const {output} = await inventorySyncPrompt(input);
    return output!;
  }
);
