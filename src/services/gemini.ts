import { GoogleGenAI } from "@google/genai";
import { ArchitecturalOutput } from "../types";

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateArchitecturalBrief(brief: string): Promise<ArchitecturalOutput> {
  const model = "gemini-3.1-pro-preview";
  
  const prompt = `You are ARCHMIND, an AI-native architectural design copilot. 
Transform the following natural language brief into a structured architectural output.
Follow Spanish/European building norms (CTE, Eurocodes) unless specified otherwise.

Brief: "${brief}"

Output format: Return ONLY a valid JSON object with the following structure:
{
  "summary": "High-level description",
  "plan": { "spaces": [{ "name": "string", "area": number, "description": "string" }], "circulation": "string", "area": number },
  "massing": { "volumes": [{ "name": "string", "dimensions": "string", "material": "string" }], "heights": "string" },
  "normative": { "compliance": ["string"], "risks": ["string"] },
  "materials": ["string"],
  "cost": { "estimate": "string", "factors": ["string"] },
  "alternatives": ["string"],
  "refinement_instructions": ["string"]
}`;

  const response = await genAI.models.generateContent({
    model,
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: {
      responseMimeType: "application/json",
    },
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  
  return JSON.parse(text) as ArchitecturalOutput;
}
