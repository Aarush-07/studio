
"use server";

import { aadhaarDBTAssistant } from "@/ai/flows/aadhaar-dbt-assistant";
import { transcribeAudio } from "@/ai/flows/transcribe-audio";
import { scholarshipEligibility, type ScholarshipEligibilityInput } from "@/ai/flows/scholarship-eligibility";
import { generatePosterImage } from "@/ai/flows/generate-poster-image";
import { generatePamphletImage } from "@/ai/flows/generate-pamphlet-image";

export async function askAssistant(
  query: string,
  language: string
): Promise<{
  success: boolean;
  answer?: string;
  error?: string;
}> {
  if (!query) {
    return { success: false, error: "Query cannot be empty." };
  }
  try {
    const result = await aadhaarDBTAssistant({ query, language });
    return { success: true, answer: result.answer };
  } catch (error) {
    console.error("Error in AI assistant action:", error);
    return {
      success: false,
      error: "Sorry, I encountered an error. Please try again later.",
    };
  }
}

export async function transcribeAndAsk(
  audioDataUri: string,
  language: string
): Promise<{
  success: boolean;
  answer?: string;
  transcription?: string;
  error?: string;
}> {
  if (!audioDataUri) {
    return { success: false, error: "Audio data cannot be empty." };
  }
  try {
    const transcriptionResult = await transcribeAudio({ audioDataUri });
    const query = transcriptionResult.transcription;

    if (!query) {
      return {
        success: false,
        error: "Sorry, I couldn't understand the audio. Please try speaking clearly.",
        transcription: "",
      };
    }

    const assistantResult = await aadhaarDBTAssistant({ query, language });
    return {
      success: true,
      answer: assistantResult.answer,
      transcription: query,
    };
  } catch (error) {
    console.error("Error in audio assistant action:", error);
    return {
      success: false,
      error: "Sorry, I encountered an error processing your audio. Please try again later.",
    };
  }
}

export async function checkScholarshipEligibility(
  input: ScholarshipEligibilityInput
): Promise<{
  success: boolean;
  scholarships?: { name: string; description: string; url: string }[];
  error?: string;
}> {
  try {
    const result = await scholarshipEligibility(input);
    return { success: true, scholarships: result.scholarships };
  } catch (error) {
    console.error("Error in scholarship eligibility action:", error);
    return {
      success: false,
      error: "Sorry, I encountered an error. Please try again later.",
    };
  }
}

export async function getPosterImage(): Promise<{
  success: boolean;
  imageUrl?: string;
  error?: string;
}> {
    try {
        const result = await generatePosterImage();
        return { success: true, imageUrl: result.imageUrl };
    } catch (error) {
        console.error("Error generating poster image:", error);
        return { success: false, error: "Failed to generate poster image." };
    }
}

export async function getPamphletImage(): Promise<{
  success: boolean;
  imageUrl?: string;
  error?: string;
}> {
    try {
        const result = await generatePamphletImage();
        return { success: true, imageUrl: result.imageUrl };
    } catch (error) {
        console.error("Error generating pamphlet image:", error);
        return { success: false, error: "Failed to generate pamphlet image." };
    }
}
