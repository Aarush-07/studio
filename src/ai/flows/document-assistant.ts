
'use server';
/**
 * @fileOverview An AI assistant to generate a document checklist for scholarship applications.
 *
 * - documentAssistant - A function that generates a personalized document checklist.
 * - DocumentAssistantInput - The input type for the documentAssistant function.
 * - DocumentAssistantOutput - The return type for the documentAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DocumentAssistantInputSchema = z.object({
  scholarshipName: z.string().describe('The official name of the scholarship scheme.'),
  state: z.string().describe("The student's state of domicile in India."),
  category: z.enum(['General', 'OBC', 'SC', 'ST', 'EWS']).describe("The student's social category."),
});
export type DocumentAssistantInput = z.infer<typeof DocumentAssistantInputSchema>;

const DocumentAssistantOutputSchema = z.object({
  documents: z.array(z.object({
    name: z.string().describe('The name of the required document (e.g., "Income Certificate", "Caste Certificate").'),
    description: z.string().describe('A brief, one-sentence description of what this document is for.'),
    issuingAuthority: z.string().describe('The government authority or office that issues this document (e.g., "Tahsildar Office", "Village Officer", "School Principal").'),
  })).describe('A list of required documents for the scholarship application.'),
});
export type DocumentAssistantOutput = z.infer<typeof DocumentAssistantOutputSchema>;

export async function documentAssistant(input: DocumentAssistantInput): Promise<DocumentAssistantOutput> {
  return documentAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'documentAssistantPrompt',
  input: { schema: DocumentAssistantInputSchema },
  output: { schema: DocumentAssistantOutputSchema },
  prompt: `You are an expert on documentation required for Indian government scholarships.
  Your task is to generate a checklist of essential documents for a student applying for a specific scholarship.

  Student Details:
  - Scholarship Name: {{scholarshipName}}
  - State: {{state}}
  - Category: {{category}}

  Based on these details, provide a list of mandatory documents. For each document, specify its name, a brief description of its purpose, and the typical government authority that issues it.

  Example for an "Income Certificate":
  - Name: Income Certificate
  - Description: An official document stating the annual income of your family from all sources.
  - Issuing Authority: Tahsildar Office or respective state's Revenue Department office.
  
  Do not invent documents. Only list documents commonly required for government scholarships in India based on the student's category and state. Focus on core documents like ID proofs, academic records, income, domicile, and category certificates.
  `,
});

const documentAssistantFlow = ai.defineFlow(
  {
    name: 'documentAssistantFlow',
    inputSchema: DocumentAssistantInputSchema,
    outputSchema: DocumentAssistantOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);
