
import { GoogleGenAI, Type } from "@google/genai";
import { GenerationParams, Caption } from "../types";

export const generateCaptions = async (params: GenerationParams): Promise<Caption[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    Generate 3 to 5 short, human-like social media captions.
    Context: ${params.context}
    Platform: ${params.platform}
    Tone: ${params.tone}
    
    Guidelines:
    - Must sound natural and non-AI.
    - Keep them short (under 200 characters).
    - If platform is LinkedIn, be professional and only use emojis if they truly add value.
    - If platform is Instagram, feel free to suggest relevant hashtags if natural.
    - If platform is WhatsApp, keep it personal and direct.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: "You are an expert social media strategist and copywriter. You specialize in short, high-engagement captions that feel authentic and human.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              text: { type: Type.STRING },
              explanation: { type: Type.STRING, description: "Why this caption works for this platform/tone." }
            },
            required: ["id", "text", "explanation"]
          }
        }
      }
    });

    const result = JSON.parse(response.text || "[]");
    return result;
  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw new Error("Failed to generate captions. Please try again.");
  }
};
