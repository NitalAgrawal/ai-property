import { callLLM } from './useOpenRouter.js';

export const parseQuery = async (userQuery) => {
  const defaultResponse = {
    bhk: null,
    minPrice: null,
    maxPrice: null,
    sector: null,
    amenities: [],
    preferences: []
  };

  try {
    const prompt = `You are a real estate filter extractor for a Gurgaon property platform.
Given a natural language search query, extract structured filters.
Return ONLY valid JSON with these exact keys:
{
  "bhk": number or null,
  "minPrice": number in Lakhs or null,
  "maxPrice": number in Lakhs or null,
  "sector": string or null (sector name only e.g. Sector 50),
  "amenities": array of strings e.g. [gym, parking],
  "preferences": array of strings e.g. [good sunlight, near school]
}
Return ONLY the JSON object. No explanation. No markdown. No extra text.
Query: ${userQuery}`;

    const rawResponse = await callLLM(prompt);

    if (!rawResponse) {
      return defaultResponse;
    }

    // Clean the response
    let cleanedResponse = rawResponse.trim();
    
    // Strip ```json or ``` from start
    if (cleanedResponse.startsWith("```json")) {
      cleanedResponse = cleanedResponse.substring(7);
    } else if (cleanedResponse.startsWith("```")) {
      cleanedResponse = cleanedResponse.substring(3);
    }
    
    // Strip ``` from end
    if (cleanedResponse.endsWith("```")) {
      cleanedResponse = cleanedResponse.substring(0, cleanedResponse.length - 3);
    }
    
    cleanedResponse = cleanedResponse.trim();

    const parsedJson = JSON.parse(cleanedResponse);
    return parsedJson;
  } catch (error) {
    console.error("Failed to parse query:", error);
    return defaultResponse;
  }
};
