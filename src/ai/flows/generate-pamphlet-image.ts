
'use server';
/**
 * @fileOverview A Genkit flow for generating a pamphlet image based on a user prompt.
 *
 * - generatePamphletImage - A function that generates an image for an awareness pamphlet.
 * - GeneratePamphletImageInput - The input type for the function.
 * - GeneratePamphletImageOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GeneratePamphletImageInputSchema = z.object({
  prompt: z.string().describe('The user-provided topic for the pamphlet infographic.'),
});
export type GeneratePamphletImageInput = z.infer<typeof GeneratePamphletImageInputSchema>;


const GeneratePamphletImageOutputSchema = z.object({
  imageUrl: z.string().url().describe('The URL of the generated pamphlet image.'),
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
  async ({ prompt }) => {
    const fullPrompt = `An infographic illustration for an Indian scholarship program pamphlet about "${prompt}". The image should be simple, clear, and use relevant icons. It must not contain any text. Use a color scheme of sky blue, teal, and light gray. The format should be clean and suitable for a pamphlet layout.`;
    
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
