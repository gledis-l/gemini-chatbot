
import { GoogleGenAI, Chat } from "@google/genai";

// Ensure the API key is available. In a real-world scenario, this would be handled more securely.
if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set. Please set it in your environment.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const model = 'gemini-2.5-flash-lite';

const systemInstruction = {
  role: "model",
  parts: [{ text: "You are a helpful and expert assistant specializing in generating code snippets, particularly Python scripts and web application plugins. When a user asks for code, provide a complete, functional, and well-explained code block formatted in markdown. Always be ready to answer follow-up questions and refine the code." }],
};

export const createChatSession = (): Chat => {
  const chat = ai.chats.create({
    model: model,
    config: {
      systemInstruction: systemInstruction.parts[0].text,
    }
  });
  return chat;
};
