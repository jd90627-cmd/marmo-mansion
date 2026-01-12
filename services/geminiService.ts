
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getConciergeResponse = async (userPrompt: string) => {
  if (!API_KEY) return "The concierge is temporarily unavailable. Please try again later.";

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: `You are the Luxury Concierge for 'Marmo & Oro', a high-end Italian mineral paint and surface brand. 
        Your tone is sophisticated, elegant, helpful, and highly knowledgeable about interior design, Roman architecture, and artisanal textures.
        Keep responses concise but evocative. Use architectural terminology. 
        Promote our collections: 'Travertino Romano', 'Oro Veneziano', and 'Calacatta Glaze'.`,
        temperature: 0.7,
        maxOutputTokens: 200,
      }
    });

    return response.text || "I apologize, signore. Could you please rephrase that?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The atelier is currently busy. Please forgive our delay.";
  }
};
