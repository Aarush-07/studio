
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
      prompt: 'Generate a visually appealing and informative poster image for a campaign about the importance of Aadhaar and scholarship for Indian students. The style should be modern, clean, and use a color palette of sky blue, teal, and light gray. It should feature abstract representations of students, identity, and financial growth. Do not include any text in the image.',
    });
    
    if (!media.url) {
        throw new Error('Image generation failed.');
    }

    return { imageUrl: media.url };
  }
);
