'use server';
/**
 * @fileOverview AI-powered product suggestions based on current market trends, social media activity, and user interests.
 *
 * - suggestProducts - A function that suggests profitable products to dropship.
 * - SuggestProductsInput - The input type for the suggestProducts function.
 * - SuggestProductsOutput - The return type for the suggestProducts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestProductsInputSchema = z.object({
  marketTrends: z.string().describe('Current market trends.'),
  socialMediaActivity: z.string().describe('Recent social media activity.'),
  userInterests: z.string().describe('User interests.'),
  productDescription: z.string().optional().describe('Product description to use in the suggestions.'),
});
export type SuggestProductsInput = z.infer<typeof SuggestProductsInputSchema>;

const SuggestProductsOutputSchema = z.object({
  suggestedProducts: z
    .array(z.string())
    .describe('A list of suggested products to dropship.'),
});
export type SuggestProductsOutput = z.infer<typeof SuggestProductsOutputSchema>;

export async function suggestProducts(input: SuggestProductsInput): Promise<SuggestProductsOutput> {
  return suggestProductsFlow(input);
}

const productSuggestionPrompt = ai.definePrompt({
  name: 'productSuggestionPrompt',
  input: {schema: SuggestProductsInputSchema},
  output: {schema: SuggestProductsOutputSchema},
  prompt: `You are an AI assistant designed to suggest profitable products for dropshipping based on current market trends, social media activity, and user interests.

  Market Trends: {{{marketTrends}}}
  Social Media Activity: {{{socialMediaActivity}}}
  User Interests: {{{userInterests}}}

  Suggest products that align with these factors. Respond with a list of product names. If productDescription is available, provide a brief explanation of each suggested product.

  {{#if productDescription}}
  Product Description: {{{productDescription}}}
  {{/if}}
  `,
});

const suggestProductsFlow = ai.defineFlow(
  {
    name: 'suggestProductsFlow',
    inputSchema: SuggestProductsInputSchema,
    outputSchema: SuggestProductsOutputSchema,
  },
  async input => {
    const {output} = await productSuggestionPrompt(input);
    return output!;
  }
);
