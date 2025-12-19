import { GoogleGenerativeAI } from "@google/generative-ai";
import type { AnalysisResult } from "../types";

// ----------------------------------
// Load API Key
// ----------------------------------
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  throw new Error("VITE_GEMINI_API_KEY not set");
}

// ----------------------------------
// Initialize Gemini (STABLE API)
// ----------------------------------
const genAI = new GoogleGenerativeAI(API_KEY);

// ----------------------------------
// Main Analysis Function
// ----------------------------------
export const analyzeReview = async (
  reviewText: string
): Promise<AnalysisResult> => {
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash", // ✅ CURRENTLY SUPPORTED
  });

  const prompt = `
Detect whether the following product review is fake.

Respond ONLY in valid JSON:
{
  "is_fake": boolean,
  "confidence_score": number,
  "explanation": string,
  "key_indicators": string[]
}

Review:
"${reviewText}"
`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    return JSON.parse(text) as AnalysisResult;

  } catch (error: any) {
    // Graceful fallback
    if (error?.status === 429) {
      return {
        is_fake: false,
        confidence_score: 50,
        explanation: "AI quota exceeded. Fallback logic applied.",
        key_indicators: [],
      };
    }

    console.error("Gemini error:", error);
    throw error;
  }
};
