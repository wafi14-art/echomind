// geminiService.ts — Server-side only
// Uses @google/genai (the installed SDK). Do NOT call from client components.
// For client-side usage, call /api/analyze via fetch instead.

import { GoogleGenAI } from "@google/genai";

// GEMINI_API_KEY is a server-side env var (no NEXT_PUBLIC_ prefix).
// This file must only be imported in API routes or Server Actions.
const genAI = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY ?? "",
});

export interface GeminiDetectionResult {
    detectedObject: string;
    aiDescription: string;
}

export async function analyzeWasteImage(
    base64Image: string,
): Promise<GeminiDetectionResult> {
    try {
        // Strip the data URI prefix if present
        // e.g. "data:image/jpeg;base64,/9j/..." → mimeType + raw base64
        const match = base64Image.match(
            /^data:([a-zA-Z0-9+\-/.]+);base64,(.+)$/,
        );
        const mimeType = match?.[1] ?? "image/jpeg";
        const imageData = match?.[2] ?? base64Image;

        const prompt = `You are an AI environmental waste detection assistant.

Your task:
1. Identify the primary waste object in the image.
2. Return ONLY:
   - detected object name
   - short environmental description

Do NOT determine recyclability %, hazard level, or disposal classification.
Keep the response concise.

Format response EXACTLY like this:
Object: plastic bottle
Description: Transparent PET plastic bottle commonly used for beverages.`;

        const response = await genAI.models.generateContent({
            model: "gemini-1.5-flash",
            contents: [
                prompt,
                {
                    inlineData: {
                        mimeType,
                        data: imageData,
                    },
                },
            ],
        });

        const text = response.text ?? "";

        const objectMatch = text.match(/Object:\s*(.*)/i);
        const descriptionMatch = text.match(/Description:\s*(.*)/i);

        return {
            detectedObject: objectMatch?.[1]?.trim() ?? "unknown",
            aiDescription: descriptionMatch?.[1]?.trim() ?? "",
        };
    } catch (error) {
        console.error("Gemini analysis error:", error);
        return {
            detectedObject: "unknown",
            aiDescription: "Unable to analyze waste image.",
        };
    }
}
