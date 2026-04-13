import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn("GEMINI_API_KEY is not set. AI features will be disabled.");
}

export const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export async function generateMarketingAudit(websiteUrl: string, businessType: string) {
  if (!ai) return "AI Audit is currently unavailable. Please check your API key.";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a senior digital marketing strategist. Analyze the following business and provide a brief, high-impact marketing audit.
      
      Business Type: ${businessType}
      Website/Context: ${websiteUrl}
      
      Provide:
      1. A catchy headline for their next campaign.
      2. Three specific SEO/Ads improvements.
      3. A recommended social media strategy.
      
      Keep it professional, encouraging, and concise. Format with markdown.`,
    });

    return response.text || "Could not generate audit.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "An error occurred while generating the audit. Please try again.";
  }
}
