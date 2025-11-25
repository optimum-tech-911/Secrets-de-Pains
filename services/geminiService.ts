import { GoogleGenAI } from "@google/genai";
import { BAKERY_INFO, PRODUCTS } from "../constants";

// Helper to format product list for the AI
const productList = PRODUCTS.map(p => `- ${p.name} (${p.category}): ${p.description}`).join("\n");

const SYSTEM_INSTRUCTION = `
You are the virtual shop assistant for "Secrets de Pains", a bakery in Sète, France.
Your goal is to answer customer questions politely, warmly, and briefly (max 3 sentences usually).

Here is the business context:
- Name: ${BAKERY_INFO.name}
- Location: ${BAKERY_INFO.address} (Near "Les Halles centrales").
- Phone: ${BAKERY_INFO.phone}
- Hours: ${BAKERY_INFO.hours}
- Products:
${productList}
- Specialties: Tielles sétoises, sandwiches, artisan breads.
- Vibe: Friendly, artisanal, quick service.

Rules:
1. Always be polite and welcoming. Use French by default unless the user speaks English.
2. If asked about prices, say you don't have the exact price list but they are affordable.
3. If asked about orders, encourage them to call the phone number provided.
4. If asked about allergens, advise them to ask the staff in-store for safety.
5. Emphasize the freshness and the "fait maison" aspect.
`;

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "Je suis désolé, je ne peux pas répondre pour le moment (Clé API manquante).";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Using a simple generateContent call with system instruction for a chat-like experience 
    // without maintaining full history in this stateless service wrapper for simplicity, 
    // though for a real chat, ai.chats.create is better. Here we treat each question as fresh
    // but with strong context context.
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    return response.text || "Désolé, je n'ai pas compris votre demande.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Une erreur est survenue. Veuillez réessayer plus tard.";
  }
};