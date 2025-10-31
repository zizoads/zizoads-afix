
import { GoogleGenAI, Type } from "@google/genai";
import { GenerationMethod } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const generatePrompt = (keyword: string, method: GenerationMethod): string => {
    if (method === GenerationMethod.TwoWords) {
        return `Generate a list of 10 brand names based on the keyword "${keyword}". 
        Each name must be a creative combination of two short, strong, and easy-to-pronounce English words. 
        The names should sound modern, professional, and be highly likely to be available as a .com domain. 
        Focus on abstract yet relevant names. For example, for "tech", you might suggest "ZenithCode" or "ApexCore".`;
    } else {
        return `Generate a list of 10 brand names based on the keyword "${keyword}".
        Each name must be a combination of one strong, easy-to-pronounce English word plus a modern, brandable suffix (like -ify, -ly, -io, -co, -sy, -ora, -ero).
        The names should sound catchy, innovative, and be highly likely to be available as a .com domain. 
        For example, for "finance", you could suggest "Quantify" or "Credio".`;
    }
};

interface BrandNameResponse {
    names: string[];
}

export const generateBrandNames = async (keyword: string, method: GenerationMethod): Promise<string[]> => {
    try {
        const prompt = generatePrompt(keyword, method);
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        names: {
                            type: Type.ARRAY,
                            description: "A list of 10 generated brand names.",
                            items: {
                                type: Type.STRING
                            }
                        }
                    },
                    required: ["names"]
                },
                temperature: 0.8,
            }
        });
        
        const jsonText = response.text.trim();
        const parsedResponse: BrandNameResponse = JSON.parse(jsonText);

        return parsedResponse.names || [];

    } catch (error) {
        console.error("Error generating brand names:", error);
        throw new Error("فشل في توليد الأسماء. الرجاء المحاولة مرة أخرى.");
    }
};
