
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
      prompt: 'An infographic illustration for an Indian scholarship program pamphlet. The image should be simple and clear, using icons for "bank," "student," "government," and "identity verification." It must not contain any text. Use a color scheme of sky blue, teal, and light gray.',
    });
    
    if (!media.url) {
        throw new Error('Image generation failed. The model did not return a URL.');
    }

    return { imageUrl: media.url };
  }
);

    