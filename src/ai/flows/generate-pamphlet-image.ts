
'use server';
/**
 * @fileOverview A Genkit flow for generating a pamphlet image.
 *
 * - generatePamphletImage - A function that handles the image generation process.
 * - GeneratePamphletImageInput - The input type for the function.
 * - GeneratePamphletImageOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GeneratePamphletImageInputSchema = z.object({
  prompt: z.string().describe('A detailed prompt describing the pamphlet infographic to be generated.'),
});
export type GeneratePamphletImageInput = z.infer<typeof GeneratePamphletImageInputSchema>;

const GeneratePamphletImageOutputSchema = z.object({
  imageUrl: z.string().describe('The data URI of the generated image.'),
});
export type GeneratePamphletImageOutput = z.infer<typeof GeneratePamphletImageOutputSchema>;

export async function generatePamphletImage(input: GeneratePamphletImageInput): Promise<GeneratePamphletImageOutput> {
  return generatePamphletImageFlow(input);
}

const generatePamphletImageFlow = ai.defineFlow(
  {
    name: 'generatePamphletImageFlow',
    inputSchema: GeneratePamphletImageInputSchema,
    outputSchema: GeneratePamphletImageOutputSchema,
  },
  async (input) => {
    const { media } = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Generate a visually appealing and informative infographic for a pamphlet based on the following theme: "${input.prompt}".

      The infographic should be A4 aspect ratio, clean, and modern. It should primarily use icons, diagrams, and illustrations to convey information.
      
      IMPORTANT: DO NOT include any text, letters, or numbers in the image. The image should be purely visual. Focus on creating clear, symbolic visuals that represent the topic.`,
      config: {
        aspectRatio: '9:16',
      }
    });

    if (!media.url) {
      throw new Error('Image generation failed to produce a URL.');
    }

    return { imageUrl: media.url };
  }
);
