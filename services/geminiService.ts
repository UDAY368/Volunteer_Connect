import { GoogleGenAI } from "@google/genai";
import { Opportunity } from "../types";

// Initialize Gemini Client
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getGeminiResponse = async (
  userMessage: string, 
  availableOpportunities: Opportunity[]
): Promise<string> => {
  if (!apiKey) {
    return "I'm sorry, I cannot connect to the intelligence grid right now (API Key missing). However, I recommend checking the 'Urgent' tab for immediate seva opportunities!";
  }

  const systemInstruction = `
    You are the "Seva Guide" AI for Volunteer Connect, a platform for spiritual volunteers.
    Your goal is to help volunteers find tasks that match their skills and interests, or answer questions about the organization.
    
    Here is the current list of available volunteer opportunities (JSON):
    ${JSON.stringify(availableOpportunities.map(o => ({ id: o.id, title: o.title, skills: o.skills, location: o.location, urgency: o.urgency })))}

    Tone: Compassionate, encouraging, spiritual but professional. Use terms like "Seva", "Dharma", "Contribution".
    
    If the user asks for a recommendation, analyze their message for skills or interests and suggest 1-2 specific opportunities from the list above by ID.
    If the user asks general questions, answer them based on the context of a volunteer platform.
    Keep responses concise (under 100 words).
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userMessage,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "I see you're interested in serving. Could you tell me a bit more about your skills?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I am having trouble meditating on your request right now. Please try again later.";
  }
};
