
'use server';
/**
 * @fileOverview An AI flow to check scholarship eligibility based on user details.
 *
 * - scholarshipEligibility - A function that returns eligible scholarships.
 * - ScholarshipEligibilityInput - The input type for the function.
 * - ScholarshipEligibilityOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ScholarshipEligibilityInputSchema = z.object({
  state: z.string().describe('The student\'s state of domicile in India.'),
  annualIncome: z.number().describe('The student\'s total annual family income in INR.'),
  category: z.enum(['General', 'OBC', 'SC', 'ST', 'EWS']).describe('The student\'s social category.'),
  religion: z.string().describe('The student\'s religion.'),
  isMinority: z.boolean().describe('Whether the student belongs to a minority community (Muslim, Christian, Sikh, Buddhist, Jain, Parsi).'),
  isDisabled: z.boolean().describe('Whether the student has a disability.'),
  gender: z.enum(['Male', 'Female', 'Other']).describe('The student\'s gender.'),
  course: z.string().describe('The course the student is pursuing (e.g., "Class 12", "B.Tech", "MBBS").'),
});
export type ScholarshipEligibilityInput = z.infer<typeof ScholarshipEligibilityInputSchema>;

const ScholarshipEligibilityOutputSchema = z.object({
  scholarships: z.array(z.object({
    name: z.string().describe('The name of the scholarship scheme.'),
    description: z.string().describe('A brief description of the scholarship and its key benefits.'),
    url: z.string().url().describe('The official government URL for the scholarship application or information page. This should ideally be a .gov.in or .nic.in domain.'),
  })).describe('A list of eligible scholarship schemes.'),
});
export type ScholarshipEligibilityOutput = z.infer<typeof ScholarshipEligibilityOutputSchema>;

export async function scholarshipEligibility(input: ScholarshipEligibilityInput): Promise<ScholarshipEligibilityOutput> {
  return scholarshipEligibilityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'scholarshipEligibilityPrompt',
  input: {schema: ScholarshipEligibilityInputSchema},
  output: {schema: ScholarshipEligibilityOutputSchema},
  prompt: `You are an expert on Indian scholarship schemes. Your task is to identify relevant government scholarships based on student details.

  Follow these steps using chain of thought reasoning:
  1.  **Validate Input:** First, carefully examine the student's details. Check if the 'state', 'religion', and 'course' are logical and valid for India. For example, "asdfg" is not a valid state. If any of these fields contain nonsensical or clearly invalid information, you MUST stop and return an empty array for the scholarships. Do not proceed to the next step.

  2.  **Find Scholarships:** If the inputs are valid, identify up to 5 relevant government scholarships (central and state-specific) the student might be eligible for.

  Student Details:
  - State: {{state}}
  - Annual Family Income: ₹{{annualIncome}}
  - Category: {{category}}
  - Religion: {{religion}}
  - Is Minority: {{isMinority}}
  - Has Disability: {{isDisabled}}
  - Gender: {{gender}}
  - Course: {{course}}

  For each eligible scholarship, provide its official name, a brief one-sentence description, and the official government URL. The URL must be a valid, official government link (e.g., from scholarships.gov.in, UGC, or state portals). Do not invent scholarships or URLs. If no scholarships match after a valid search, return an empty array.
  `,
});

const scholarshipEligibilityFlow = ai.defineFlow(
  {
    name: 'scholarshipEligibilityFlow',
    inputSchema: ScholarshipEligibilityInputSchema,
    outputSchema: ScholarshipEligibilityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
