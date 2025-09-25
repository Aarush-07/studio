
'use server';
/**
 * @fileOverview A Genkit flow for generating a poster image based on a user prompt.
 *
 * - generatePosterImage - A function that generates an image for an awareness poster.
 * - GeneratePosterImageInput - The input type for the function.
 * - GeneratePosterImageOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GeneratePosterImageInputSchema = z.object({
  prompt: z.string().describe('The user-provided theme or message for the poster.'),
});
export type GeneratePosterImageInput = z.infer<typeof GeneratePosterImageInputSchema>;


const GeneratePosterImageOutputSchema = z.object({
  imageUrl: z.string().url().describe('The URL of the generated poster image.'),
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
  async ({ prompt }) => {
    const fullPrompt = `A high-quality, educational poster for an Indian student scholarship campaign. The theme is: "${prompt}". The image should be modern, clean, and visually appealing, suitable for a 1024x1024 format. It must not contain any text. Use a color palette of sky blue, teal, and light gray.`;
    
    const { media } = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: fullPrompt,
    });
    
    if (!media.url) {
        throw new Error('Image generation failed. The model did not return a URL.');
    }

    return { imageUrl: media.url };
  }
);
