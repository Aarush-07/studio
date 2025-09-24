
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
import * as os from 'os';
import * as path from 'path';
import * as fs from 'fs/promises';
import ffmpeg from 'fluent-ffmpeg';

const TranscribeAudioInputSchema = z.object({
  audioDataUri: z.string().describe(
    "A chunk of audio to be transcribed, as a data URI. Expected format: 'data:audio/webm;base64,<encoded_data>'."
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

// Helper to convert webm to mp3 using ffmpeg
async function convertWebmToMp3(dataUri: string): Promise<string> {
    const rawData = dataUri.split(',')[1];
    const buffer = Buffer.from(rawData, 'base64');
  
    const tempIn = path.join(os.tmpdir(), `input-${Date.now()}.webm`);
    const tempOut = path.join(os.tmpdir(), `output-${Date.now()}.mp3`);
  
    await fs.writeFile(tempIn, buffer);
  
    await new Promise<void>((resolve, reject) => {
      ffmpeg(tempIn)
        .toFormat('mp3')
        .on('error', (err) => {
          console.error('ffmpeg error:', err);
          reject(err);
        })
        .on('end', () => {
          resolve();
        })
        .save(tempOut);
    });
  
    const mp3Buffer = await fs.readFile(tempOut);
    const mp3DataUri = `data:audio/mp3;base64,${mp3Buffer.toString('base64')}`;
  
    // Clean up temp files
    await fs.unlink(tempIn);
    await fs.unlink(tempOut);
  
    return mp3DataUri;
}


const transcribeAudioFlow = ai.defineFlow(
  {
    name: 'transcribeAudioFlow',
    inputSchema: TranscribeAudioInputSchema,
    outputSchema: TranscribeAudioOutputSchema,
  },
  async (input) => {
    // Gemini 1.5 Pro doesn't reliably support webm, so we convert to mp3
    const mp3DataUri = await convertWebmToMp3(input.audioDataUri);

    const { text } = await ai.generate({
      model: 'googleai/gemini-1.5-flash',
      prompt: [
        {
          text: `You are a transcription service. Transcribe the following audio accurately. Do not add any extra commentary, just provide the raw text transcription.`,
        },
        { media: { url: mp3DataUri } },
      ],
      config: { temperature: 0.0 },
    });

    return { transcription: text };
  }
);
