
'use server';
/**
 * @fileOverview A Genkit flow for transcribing audio to text.
 *
 * - transcribeAudio - A function that handles the audio transcription process.
 * - TranscribeAudioInput - The input type for the transcribeAudio function.
 * - TranscribeAudioOutput - The return type for the transcribeAudio function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const TranscribeAudioInputSchema = z.object({
  audioDataUri: z.string().describe(
    "An audio recording to be transcribed, as a data URI. Expected format: 'data:audio/webm;base64,<encoded_data>'."
  ),
});
export type TranscribeAudioInput = z.infer<typeof TranscribeAudioInputSchema>;

const TranscribeAudioOutputSchema = z.object({
  transcription: z.string().describe('The transcribed text from the audio.'),
});
export type TranscribeAudioOutput = z.infer<typeof TranscribeAudioOutputSchema>;

export async function transcribeAudio(input: TranscribeAudioInput): Promise<TranscribeAudioOutput> {
  return transcribeAudioFlow(input);
}

const transcribeAudioFlow = ai.defineFlow(
  {
    name: 'transcribeAudioFlow',
    inputSchema: TranscribeAudioInputSchema,
    outputSchema: TranscribeAudioOutputSchema,
  },
  async (input) => {
    const { text } = await ai.generate({
      // Using a model that's strong at transcription and supports various audio formats.
      model: 'googleai/gemini-1.5-flash', 
      prompt: [
        {
          text: `You are a transcription service. Transcribe the following audio accurately. Provide only the raw text transcription without any additional commentary or formatting.`,
        },
        { media: { url: input.audioDataUri } },
      ],
      config: { temperature: 0.0 },
    });

    return { transcription: text };
  }
);
