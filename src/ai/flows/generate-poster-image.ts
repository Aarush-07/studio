
'use server';
/**
 * @fileOverview A Genkit flow for generating a poster image.
 *
 * - generatePosterImage - A function that handles the image generation process.
 * - GeneratePosterImageInput - The input type for the function.
 * - GeneratePosterImageOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GeneratePosterImageInputSchema = z.object({
  prompt: z.string().describe('A detailed prompt describing the poster to be generated.'),
});
export type GeneratePosterImageInput = z.infer<typeof GeneratePosterImageInputSchema>;

const GeneratePosterImageOutputSchema = z.object({
  imageUrl: z.string().describe('The data URI of the generated image.'),
});
export type GeneratePosterImageOutput = z.infer<typeof GeneratePosterImageOutputSchema>;

export async function generatePosterImage(input: GeneratePosterImageInput): Promise<GeneratePosterImageOutput> {
  return generatePosterImageFlow(input);
}

const generatePosterImageFlow = ai.defineFlow(
  {
    name: 'generatePosterImageFlow',
    inputSchema: GeneratePosterImageInputSchema,
    outputSchema: GeneratePosterImageOutputSchema,
  },
  async (input) => {
    const { media } = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Generate a visually striking educational poster with a clear and positive message. The theme is: "${input.prompt}". The poster should be square (1:1 aspect ratio), bold, and suitable for a student audience. The style should be modern and engaging.`,
    });

    if (!media.url) {
      throw new Error('Image generation failed to produce a URL.');
    }

    return { imageUrl: media.url };
  }
);
