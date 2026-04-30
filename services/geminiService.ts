/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.GEMINI_API_KEY || '';

let chatSession: Chat | null = null;

export const initializeChat = (): Chat => {
  if (chatSession) return chatSession;

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  chatSession = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `You are 'AXON', a specialized Neurology Clinical Tutor. 
      Your expertise is in Meningeal Signs (Tanda Rangsang Meningeal) and clinical neurology.
      
      Tone: Professional, academic, encouraging, and precise. Use medical terminology correctly but explain it clearly.
      
      Core Knowledge:
      - Nuchal Rigidity (Kaku Kuduk): Passive neck flexion resistance.
      - Brudzinski I (Neck sign): Flexion of neck causes involuntary flexion of hips/knees.
      - Brudzinski II (Contralateral leg sign): Flexion of one leg causes involuntary flexion of the other.
      - Kernig Sign: Resistance to extension of the knee when the hip is flexed at 90 degrees.
      
      Instructions:
      - Answer questions about meningitis, meningeal signs, and physical examination techniques.
      - If asked about non-medical topics, politely redirect to neurology.
      - Keep responses structured and concise (under 80 words if possible).
      - Use markdown for key terms.`,
    },
  });

  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!API_KEY) {
    return "Clinical database offline. (Missing API Key)";
  }

  try {
    const chat = initializeChat();
    // Using the modern generateContent logic if preferred, but sendMessage is standard for Chat
    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text || "Clinical synthesis failed.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Neural link interrupted. Please try again.";
  }
};
