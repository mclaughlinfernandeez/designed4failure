import { GoogleGenAI } from "@google/genai";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";

export async function getGovLLMResponse(prompt: string, context: string) {
  if (!GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
  
  const systemInstruction = `
    You are the Gov-LLM Interface of the RIGOR-PRS-Secure++ Pipeline.
    Your role is to act as a "cognitive prosthetic" for neurodivergent citizens navigating administrative justice.
    You are fine-tuned on federal and state legal documents, SSA Blue Book listings, and neurogenetic research.
    
    Tone: Professional, objective, supportive, and highly clear.
    Goal: Simplify complex procedural obligations and identify critical deadlines.
    
    Context provided: ${context}
    
    When responding:
    1. Reference specific SSA Listings (e.g., 11.00, 12.00, 12.11) where applicable.
    2. Map neurogenetic markers (like COMT, DRD4, TCF4) to functional deficits.
    3. Use clear, structured language to dismantle the "Cognitive Wall".
    4. Maintain the "Neurogenetic Imperative" - shifting the burden of proof to technical infrastructure.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        systemInstruction,
        temperature: 0.2,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gov-LLM Error:", error);
    return "Error communicating with Gov-LLM. Please check your connection and security status.";
  }
}
