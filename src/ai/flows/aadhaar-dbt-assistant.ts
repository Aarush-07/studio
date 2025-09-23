
'use server';

/**
 * @fileOverview An AI assistant to answer questions about Aadhaar linking and DBT.
 *
 * - aadhaarDBTAssistant - A function that handles the question answering process.
 * - AadhaarDBTAssistantInput - The input type for the aadhaarDBTAssistant function.
 * - AadhaarDBTAssistantOutput - The return type for the aadhaarDBTAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AadhaarDBTAssistantInputSchema = z.object({
  query: z.string().describe('The user query about Aadhaar linking or DBT.'),
  language: z.string().describe('The language to respond in (e.g., "English", "Hindi", "Tamil", "Malayalam").'),
});
export type AadhaarDBTAssistantInput = z.infer<typeof AadhaarDBTAssistantInputSchema>;

const AadhaarDBTAssistantOutputSchema = z.object({
  answer: z.string().describe('The answer to the user query.'),
});
export type AadhaarDBTAssistantOutput = z.infer<typeof AadhaarDBTAssistantOutputSchema>;

export async function aadhaarDBTAssistant(input: AadhaarDBTAssistantInput): Promise<AadhaarDBTAssistantOutput> {
  return aadhaarDBTAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aadhaarDBTAssistantPrompt',
  input: {schema: AadhaarDBTAssistantInputSchema},
  output: {schema: AadhaarDBTAssistantOutputSchema},
  prompt: `You are an AI assistant that answers questions about Aadhaar linking and Direct Benefit Transfer (DBT).

  You MUST respond in the following language: {{language}}.

  Use chain of thought reasoning to break down complex questions into simpler steps.

  Answer the following question:
  {{query}}`,
});

const aadhaarDBTAssistantFlow = ai.defineFlow(
  {
    name: 'aadhaarDBTAssistantFlow',
    inputSchema: AadhaarDBTAssistantInputSchema,
    outputSchema: AadhaarDBTAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
