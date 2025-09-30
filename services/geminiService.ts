import { GoogleGenAI, Type } from "@google/genai";
import type { Recipe } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const recipeSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      recipeName: {
        type: Type.STRING,
        description: "The name of the recipe.",
      },
      description: {
        type: Type.STRING,
        description: "A short, enticing description of the dish.",
      },
      ingredients: {
        type: Type.ARRAY,
        items: {
          type: Type.STRING,
        },
        description: "A list of all ingredients required for the recipe, including quantities.",
      },
      instructions: {
        type: Type.ARRAY,
        items: {
          type: Type.STRING,
        },
        description: "Step-by-step instructions to prepare the dish.",
      },
    },
    required: ["recipeName", "description", "ingredients", "instructions"],
  },
};

export const generateRecipes = async (ingredients: string[]): Promise<Recipe[]> => {
  if (ingredients.length === 0) {
    return [];
  }

  const prompt = `
    Generate up to 2 creative and delicious recipes using ONLY the following ingredients: ${ingredients.join(", ")}.
    You are strictly forbidden from using any ingredient not on this list.
    The list of ingredients for each recipe you generate must be a subset of the provided ingredients list.
    For each recipe, provide a name, a short description, a list of ingredients with quantities, and step-by-step instructions.
    If you cannot create a reasonable recipe with only the provided ingredients, return an empty array.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: recipeSchema,
        thinkingConfig: { thinkingBudget: 0 },
      },
    });
    
    const jsonText = response.text.trim();
    // Handle cases where the model might return a non-JSON string or an empty response despite the prompt.
    if (!jsonText || !jsonText.startsWith('[')) {
        return [];
    }
    const recipes: Recipe[] = JSON.parse(jsonText);
    return recipes;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate recipes from the API.");
  }
};