
"use server";

import { aadhaarDBTAssistant } from "@/ai/flows/aadhaar-dbt-assistant";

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
