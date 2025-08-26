'use server';
/**
 * @fileOverview A chatbot flow that answers basic FAQs about Bimbel Arka.
 *
 * - chatbotFAQ - A function that handles the chatbot FAQ process.
 * - ChatbotFAQInput - The input type for the chatbotFAQ function.
 * - ChatbotFAQOutput - The return type for the chatbotFAQ function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatbotFAQInputSchema = z.object({
  query: z.string().describe('The user query.'),
});
export type ChatbotFAQInput = z.infer<typeof ChatbotFAQInputSchema>;

const ChatbotFAQOutputSchema = z.object({
  answer: z.string().describe('The answer to the user query.'),
});
export type ChatbotFAQOutput = z.infer<typeof ChatbotFAQOutputSchema>;

export async function chatbotFAQ(input: ChatbotFAQInput): Promise<ChatbotFAQOutput> {
  return chatbotFAQFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatbotFAQPrompt',
  input: {schema: ChatbotFAQInputSchema},
  output: {schema: ChatbotFAQOutputSchema},
  prompt: `You are a chatbot for Bimbel Arka, an educational institution that provides guidance for TNI, Polri, and Kedinasan entrance exams. Answer the following question about Bimbel Arka:

  {{query}}

  Keep your answer concise and helpful.
  `,
});

const chatbotFAQFlow = ai.defineFlow(
  {
    name: 'chatbotFAQFlow',
    inputSchema: ChatbotFAQInputSchema,
    outputSchema: ChatbotFAQOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
