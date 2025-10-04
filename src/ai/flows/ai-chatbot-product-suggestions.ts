'use server';

/**
 * @fileOverview An AI chatbot flow that suggests products based on user queries.
 *
 * - aiChatbotProductSuggestions - A function that handles the chatbot interaction and suggests products.
 * - AIChatbotProductSuggestionsInput - The input type for the aiChatbotProductSuggestions function.
 * - AIChatbotProductSuggestionsOutput - The return type for the aiChatbotProductSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIChatbotProductSuggestionsInputSchema = z.object({
  query: z.string().describe('The user query for the chatbot.'),
  chatHistory: z.array(z.object({
    role: z.enum(['user', 'assistant']).describe('The role of the message sender.'),
    content: z.string().describe('The content of the message.'),
  })).optional().describe('Previous turns of the conversation.')
});
export type AIChatbotProductSuggestionsInput = z.infer<typeof AIChatbotProductSuggestionsInputSchema>;

const AIChatbotProductSuggestionsOutputSchema = z.object({
  reply: z.string().describe('The AI chatbot reply to the user query.'),
  productSuggestions: z.array(z.object({
    name: z.string().describe('The name of the product.'),
    description: z.string().describe('The description of the product.'),
    price: z.number().describe('The price of the product.'),
    image: z.string().describe('The image URL of the product.'),
  })).optional().describe('The product suggestions based on the user query.'),
});
export type AIChatbotProductSuggestionsOutput = z.infer<typeof AIChatbotProductSuggestionsOutputSchema>;

export async function aiChatbotProductSuggestions(input: AIChatbotProductSuggestionsInput): Promise<AIChatbotProductSuggestionsOutput> {
  return aiChatbotProductSuggestionsFlow(input);
}

const productSchema = z.object({
  name: z.string(),
  description: z.string(),
  price: z.number(),
  image: z.string(),
});

const getProducts = ai.defineTool({
  name: 'getProducts',
  description: 'Retrieves a list of products from the backend based on a query.',
  inputSchema: z.object({
    query: z.string().describe('The query to use when searching for products.  This should be based on the user message and previous turns of the conversation.'),
  }),
  outputSchema: z.array(productSchema),
}, async (input) => {
  // TODO: Implement the actual API call to the backend to fetch products.
  // Replace this with actual data fetching from the Django backend.
  const products = [
    {
      name: 'Example Product 1',
      description: 'This is an example product description.',
      price: 25.99,
      image: 'https://example.com/product1.jpg',
    },
    {
      name: 'Example Product 2',
      description: 'Another example product description.',
      price: 49.99,
      image: 'https://example.com/product2.jpg',
    },
  ];
  return products;
});

const prompt = ai.definePrompt({
  name: 'aiChatbotProductSuggestionsPrompt',
  input: {schema: AIChatbotProductSuggestionsInputSchema},
  output: {schema: AIChatbotProductSuggestionsOutputSchema},
  tools: [getProducts],
  prompt: `You are a helpful AI chatbot assistant for an e-commerce store.  Your goal is to answer user questions and suggest relevant products.

  {% if chatHistory %}
  Here is the previous chat history:
  {% for message in chatHistory %}
  {{message.role}}: {{message.content}}
  {% endfor %}
  {% endif %}

  When suggesting products, use the getProducts tool to find relevant products based on the user's query.  Be sure to incorporate previous turns of the conversation into the query.
  Format the product suggestions as a list with name, description, price, and image.
  If the user asks about a specific product, include its details in the response.

  User query: {{{query}}} `,
});

const aiChatbotProductSuggestionsFlow = ai.defineFlow(
  {
    name: 'aiChatbotProductSuggestionsFlow',
    inputSchema: AIChatbotProductSuggestionsInputSchema,
    outputSchema: AIChatbotProductSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
