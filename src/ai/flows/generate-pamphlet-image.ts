
'use server';
/**
 * @fileOverview A Genkit flow for generating a pamphlet image.
 *
 * - generatePamphletImage - A function that generates an image for an awareness pamphlet.
 * - GeneratePamphletImageOutput - The return type for the generatePamphletImage function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GeneratePamphletImageOutputSchema = z.object({
  imageUrl: z.string().url().describe('The URL of the generated pamphlet image.'),
});
export type GeneratePamphletImageOutput = z.infer<typeof GeneratePamphletImageOutputSchema>;

export async function generatePamphletImage(): Promise<GeneratePamphletImageOutput> {
  return generatePamphletImageFlow();
}

const generatePamphletImageFlow = ai.defineFlow(
  {
    name: 'generatePamphletImageFlow',
    outputSchema: GeneratePamphletImageOutputSchema,
  },
  async () => {
    const { media } = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: 'Generate an infographic-style illustration for a pamphlet about Aadhaar and DBT for scholarships in India. The image should be simple, clear, and use icons to represent concepts like "bank", "student", "government benefit", and "identity verification". Use a color scheme of sky blue, teal, and light gray. Do not include any text in the image.',
    });
    
    if (!media.url) {
        throw new Error('Image generation failed.');
    }

    return { imageUrl: media.url };
  }
);
