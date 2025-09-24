
'use server';
/**
 * @fileOverview A Genkit flow for generating a poster image.
 *
 * - generatePosterImage - A function that generates an image for an awareness poster.
 * - GeneratePosterImageOutput - The return type for the generatePosterImage function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GeneratePosterImageOutputSchema = z.object({
  imageUrl: z.string().url().describe('The URL of the generated poster image.'),
});
export type GeneratePosterImageOutput = z.infer<typeof GeneratePosterImageOutputSchema>;

export async function generatePosterImage(): Promise<GeneratePosterImageOutput> {
  return generatePosterImageFlow();
}

const generatePosterImageFlow = ai.defineFlow(
  {
    name: 'generatePosterImageFlow',
    outputSchema: GeneratePosterImageOutputSchema,
  },
  async () => {
    const { media } = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: 'A poster for an Indian student scholarship campaign. The image should be modern and clean, with abstract designs representing students, identity, and financial growth. It must not contain any text. Use a color palette of sky blue, teal, and light gray.',
    });
    
    if (!media.url) {
        throw new Error('Image generation failed. The model did not return a URL.');
    }

    return { imageUrl: media.url };
  }
);
