'use server';

/**
 * @fileOverview Dynamically adjusts product prices based on competitor pricing and market demand using AI.
 *
 * - adjustDynamicPricing - A function that handles the dynamic pricing adjustment process.
 * - AdjustDynamicPricingInput - The input type for the adjustDynamicPricing function.
 * - AdjustDynamicPricingOutput - The return type for the adjustDynamicPricing function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustDynamicPricingInputSchema = z.object({
  productId: z.string().describe('The ID of the product to adjust the price for.'),
  currentPrice: z.number().describe('The current selling price of the product.'),
  competitorPricingData: z.string().describe('JSON string containing competitor pricing data for the product.'),
  marketDemandData: z.string().describe('JSON string containing market demand data for the product.'),
});
export type AdjustDynamicPricingInput = z.infer<typeof AdjustDynamicPricingInputSchema>;

const AdjustDynamicPricingOutputSchema = z.object({
  suggestedPrice: z.number().describe('The AI-suggested price for the product.'),
  reasoning: z.string().describe('The reasoning behind the suggested price adjustment.'),
});
export type AdjustDynamicPricingOutput = z.infer<typeof AdjustDynamicPricingOutputSchema>;

export async function adjustDynamicPricing(input: AdjustDynamicPricingInput): Promise<AdjustDynamicPricingOutput> {
  return adjustDynamicPricingFlow(input);
}

const dynamicPricingPrompt = ai.definePrompt({
  name: 'dynamicPricingPrompt',
  input: {schema: AdjustDynamicPricingInputSchema},
  output: {schema: AdjustDynamicPricingOutputSchema},
  prompt: `You are an AI-powered pricing strategist. Your task is to analyze competitor pricing data and market demand data to suggest an optimal price for a given product.

Product ID: {{{productId}}}
Current Price: {{{currentPrice}}}

Competitor Pricing Data: {{{competitorPricingData}}}
Market Demand Data: {{{marketDemandData}}}

Based on this information, provide a suggested price and explain your reasoning. Ensure the price is competitive while maximizing profit margins.
Consider the following:
- If competitor prices are lower and demand is low, consider lowering the price to match or slightly undercut competitors.
- If competitor prices are higher and demand is high, consider increasing the price to capture more profit.
- If competitor prices are similar and demand is moderate, maintain the current price or make small adjustments based on trends.
`,
});

const adjustDynamicPricingFlow = ai.defineFlow(
  {
    name: 'adjustDynamicPricingFlow',
    inputSchema: AdjustDynamicPricingInputSchema,
    outputSchema: AdjustDynamicPricingOutputSchema,
  },
  async input => {
    try {
      // Parse the JSON strings into objects
      const competitorPricingData = JSON.parse(input.competitorPricingData);
      const marketDemandData = JSON.parse(input.marketDemandData);

      const {output} = await dynamicPricingPrompt({
        ...input,
        competitorPricingData: JSON.stringify(competitorPricingData),
        marketDemandData: JSON.stringify(marketDemandData),
      });
      return output!;
    } catch (error: any) {
      console.error('Error parsing JSON data:', error);
      throw new Error(`Failed to parse JSON data: ${error.message}`);
    }
  }
);
