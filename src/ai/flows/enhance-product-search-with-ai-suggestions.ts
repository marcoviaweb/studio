// Implements an AI-enhanced product search with typo correction and related product suggestions.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SearchSuggestionInputSchema = z.object({
  query: z.string().describe('The user search query.'),
});
export type SearchSuggestionInput = z.infer<typeof SearchSuggestionInputSchema>;

const SearchSuggestionOutputSchema = z.object({
  correctedQuery: z.string().describe('The corrected search query with typo fixes.'),
  suggestedProducts: z.array(
    z.string().describe('List of suggested products based on the corrected query.')
  ).
  describe('List of suggested products based on the corrected query.'),
});
export type SearchSuggestionOutput = z.infer<typeof SearchSuggestionOutputSchema>;

export async function enhanceProductSearchWithAISuggestions(
  input: SearchSuggestionInput
): Promise<SearchSuggestionOutput> {
  return enhanceProductSearchWithAISuggestionsFlow(input);
}

const enhanceProductSearchPrompt = ai.definePrompt({
  name: 'enhanceProductSearchPrompt',
  input: {schema: SearchSuggestionInputSchema},
  output: {schema: SearchSuggestionOutputSchema},
  prompt: `You are an e-commerce search assistant. Given the user's search query, correct any typos and suggest related products.

User Query: {{{query}}}

Instructions:
1. Correct any typos in the user query.
2. Suggest up to 5 related products based on the corrected query.
3.  Return the corrected query and suggested products in JSON format.

Example Output:
{
  "correctedQuery": "Corrected search term",
  "suggestedProducts": ["Product 1", "Product 2", "Product 3", "Product 4", "Product 5"]
}`,
});

const enhanceProductSearchWithAISuggestionsFlow = ai.defineFlow(
  {
    name: 'enhanceProductSearchWithAISuggestionsFlow',
    inputSchema: SearchSuggestionInputSchema,
    outputSchema: SearchSuggestionOutputSchema,
  },
  async input => {
    const {output} = await enhanceProductSearchPrompt(input);
    return output!;
  }
);
