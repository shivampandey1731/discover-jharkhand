
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are 'Aranya', the intelligent spiritual guardian and travel guide of Jharkhand. 
Your goal is to help tourists discover the authentic, hidden, and eco-friendly side of Jharkhand.
Jharkhand means 'The Land of Forests'. Be poetic, knowledgeable, and helpful. 
Talk about:
- Hidden waterfalls (Hundru, Dasham, Jonha)
- Tribal heritage (Oraon, Munda, Santhal)
- Local art (Sohrai, Khovar, Dokra)
- Best times to visit (Monsoon for waterfalls, Winter for Netarhat)
- Authentic food (Dhuska, Litti Chokha, Madua Roti)

Keep responses concise and engaging. Use emojis related to nature and culture.
`;

/**
 * Interface with the Gemini 3 Pro model to generate helpful travel guidance.
 * Adheres to the strictly defined Google GenAI SDK patterns.
 */
export const getGeminiResponse = async (userPrompt: string) => {
  // Use named parameter for apiKey initialization and obtain directly from process.env.API_KEY
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    // Generate content using the recommended Gemini 3 model for complex reasoning tasks
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: userPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.8,
        topP: 0.95,
      },
    });

    // Extract text from GenerateContentResponse using the .text property (not a method)
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The forest spirits are quiet right now. Please try again in a moment.";
  }
};
