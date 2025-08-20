
import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedIdea } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a client-side check. The app will not function without the key
  // being set in the environment, but this provides a clearer error.
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const blogIdeaSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      title: {
        type: Type.STRING,
        description: "A catchy and SEO-friendly title for a blog post.",
      },
      description: {
        type: Type.STRING,
        description: "A brief, one-sentence summary of what the blog post would be about.",
      },
    },
    required: ["title", "description"],
  },
};

export const generateBlogIdeas = async (topic: string): Promise<GeneratedIdea[] | null> => {
  if (!API_KEY) {
      throw new Error("API key is not configured.");
  }
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate 5 blog post ideas about the topic: "${topic}". The ideas should be suitable for a personal blog focused on tech, finance, and productivity.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: blogIdeaSchema,
        temperature: 0.8,
      },
    });

    const jsonText = response.text.trim();
    const ideas = JSON.parse(jsonText) as GeneratedIdea[];
    return ideas;

  } catch (error) {
    console.error("Error generating blog ideas:", error);
    // You could check for specific error types from the Gemini SDK if needed
    if (error instanceof Error) {
        throw new Error(`Failed to generate ideas from AI: ${error.message}`);
    }
    throw new Error("An unknown error occurred while communicating with the AI.");
  }
};
