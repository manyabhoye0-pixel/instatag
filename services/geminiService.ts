import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedResult } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Helper to convert file to base64
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      let encoded = reader.result?.toString().replace(/^data:(.*,)?/, '');
      if (encoded && (encoded.length % 4) > 0) {
        encoded += '='.repeat(4 - (encoded.length % 4));
      }
      resolve(encoded || '');
    };
    reader.onerror = (error) => reject(error);
  });
};

const HASHTAG_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    groups: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          category: { type: Type.STRING, description: "Name of the category (e.g., 'Popular', 'Niche', 'Descriptive')" },
          tags: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "List of hashtags without the # symbol"
          }
        },
        required: ["category", "tags"]
      }
    }
  },
  required: ["groups"]
};

export const generateFromText = async (topic: string): Promise<GeneratedResult> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a curated list of Instagram hashtags for the topic: "${topic}". 
      Organize them into 3 distinct categories (e.g., 'High Volume', 'Niche/Community', 'Related').
      Provide about 10 tags per category.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: HASHTAG_SCHEMA,
        systemInstruction: "You are a social media growth expert. You generate high-performing, relevant hashtags. Do not include the '#' symbol in the string array, just the word.",
      },
    });

    const data = JSON.parse(response.text || '{}');
    return processResponse(data);
  } catch (error) {
    console.error("Text generation error:", error);
    throw new Error("Failed to generate hashtags. Please try again.");
  }
};

export const generateFromImage = async (base64Image: string, mimeType: string): Promise<GeneratedResult> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Image
            }
          },
          {
            text: "Analyze this image and generate Instagram hashtags. Categorize them into 'Visual Description', 'Mood/Vibe', and 'Trending/Viral'."
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: HASHTAG_SCHEMA,
        systemInstruction: "You are an expert Instagram strategist. Analyze images for content, style, and mood to generate relevant tags. Do not include '#' symbol.",
      },
    });

    const data = JSON.parse(response.text || '{}');
    return processResponse(data);
  } catch (error) {
    console.error("Image generation error:", error);
    throw new Error("Failed to analyze image. Please try again.");
  }
};

export const getTrendingTopics = async (): Promise<GeneratedResult> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Generate a list of currently trending general Instagram hashtags categorized by 'Daily', 'Lifestyle', and 'Creator Essentials'.",
      config: {
        responseMimeType: "application/json",
        responseSchema: HASHTAG_SCHEMA,
      },
    });
    
    const data = JSON.parse(response.text || '{}');
    return processResponse(data);
  } catch (error) {
    console.error("Trending fetch error:", error);
    throw new Error("Failed to fetch trending tags.");
  }
};

const processResponse = (data: any): GeneratedResult => {
  const groups = data.groups || [];
  let totalCount = 0;
  groups.forEach((g: any) => {
    // Add # prefix if missing (safety check, though prompt says not to)
    g.tags = g.tags.map((t: string) => t.startsWith('#') ? t : `#${t}`);
    totalCount += g.tags.length;
  });
  return { groups, totalCount };
};
