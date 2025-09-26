
"use server";

import { aadhaarDBTAssistant } from "@/ai/flows/aadhaar-dbt-assistant";
import { transcribeAudio } from "@/ai/flows/transcribe-audio";
import { scholarshipEligibility, type ScholarshipEligibilityInput } from "@/ai/flows/scholarship-eligibility";
import { documentAssistant, type DocumentAssistantInput } from "@/ai/flows/document-assistant";
import { generatePosterImage as generatePosterImageFlow } from "@/ai/flows/generate-poster-image";
import { generatePamphletImage as generatePamphletImageFlow } from "@/ai/flows/generate-pamphlet-image";


// This is a server-side action and cannot access localStorage.
// The login logic has been moved to the client-side in `src/app/page.tsx`.
// This function remains to show how a server-side login might look.
export async function login(
  username: string,
  password?: string
): Promise<{
  success: boolean;
  error?: string;
}> {
  
  // This is a placeholder for server-side validation.
  // In a real app, you would check against a database here.
  console.log("Server-side login check for:", username);

  if (!process.env.DEMO_USERNAME || !process.env.DEMO_PASSWORD) {
    console.warn("Demo credentials are not set in environment variables.");
    // Fallback for when env vars are not set, which we don't want to block login for this simulation.
    return { success: true };
  }

  if (username === process.env.DEMO_USERNAME && password === process.env.DEMO_PASSWORD) {
    return { success: true };
  }

  // In this simulation, we'll often return success since client-side handles the logic.
  // Or we could return a generic error.
  return { success: false, error: "Invalid server-side credentials." };
}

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
    // First, transcribe the audio
    const transcriptionResult = await transcribeAudio({ audioDataUri });
    const query = transcriptionResult.transcription;

    if (!query) {
      return {
        success: false,
        error: "Sorry, I couldn't understand the audio. Please try speaking clearly.",
        transcription: "",
      };
    }

    // Then, use the transcription to ask the assistant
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

export async function getDocumentChecklist(
  input: DocumentAssistantInput
): Promise<{
  success: boolean;
  documents?: { name: string; description: string; issuingAuthority: string }[];
  error?: string;
}> {
  try {
    const result = await documentAssistant(input);
    return { success: true, documents: result.documents };
  } catch (error) {
    console.error("Error in document assistant action:", error);
    return {
      success: false,
      error: "Sorry, I encountered an error generating the document list. Please try again later.",
    };
  }
}

const handleImageGenerationError = (error: any): { success: false; error: string } => {
  console.error("Error in image generation action:", error);
  const errorMessage = error.message || '';
  if (errorMessage.includes("Imagen API is only accessible to billed users at this time")) {
    return {
      success: false,
      error: "This feature requires a billing-enabled Google Cloud project. Please enable billing and try again.",
    };
  }
  return {
    success: false,
    error: "Sorry, I encountered an error generating the image. Please try again later.",
  };
};


export async function generatePosterImage(
  prompt: string
): Promise<{
  success: boolean;
  imageUrl?: string;
  error?: string;
}> {
  try {
    const result = await generatePosterImageFlow({ prompt });
    return { success: true, imageUrl: result.imageUrl };
  } catch (error) {
    return handleImageGenerationError(error);
  }
}

export async function generatePamphletImage(
  prompt: string
): Promise<{
  success: boolean;
  imageUrl?: string;
  error?: string;
}> {
  try {
    const result = await generatePamphletImageFlow({ prompt });
    return { success: true, imageUrl: result.imageUrl };
  } catch (error) {
    return handleImageGenerationError(error);
  }
}
