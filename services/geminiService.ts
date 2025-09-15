import { GoogleGenAI, Type } from "@google/genai";
import { MBTIResult } from '../types';
import { languageNames } from "../translations";

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getMbtiType = (answers: string[]): string => {
  const counts = answers.reduce((acc, val) => {
    acc[val] = (acc[val] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const first = (counts['E'] || 0) >= (counts['I'] || 0) ? 'E' : 'I';
  const second = (counts['S'] || 0) >= (counts['N'] || 0) ? 'S' : 'N';
  const third = (counts['T'] || 0) >= (counts['F'] || 0) ? 'T' : 'F';
  const fourth = (counts['J'] || 0) >= (counts['P'] || 0) ? 'P' : 'J';
  
  return `${first}${second}${third}${fourth}`;
};

export const getMBTIResult = async (answers: string[], language: string): Promise<MBTIResult> => {
  const mbtiType = getMbtiType(answers);
  const fullLanguageName = languageNames[language] || 'English';

  const prompt = `
    My calculated MBTI personality type is ${mbtiType}. 
    Please provide a detailed, positive, and insightful analysis of this personality type in the ${fullLanguageName} language.
    The analysis must be structured as a JSON object.
    The JSON object must include the 'type' (which is '${mbtiType}'), a 'description', a list of 'strengths', and a list of 'careerSuggestions'.
    Make the description encouraging and comprehensive. All text values in the JSON object must be in ${fullLanguageName}.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            type: {
              type: Type.STRING,
              description: "The 4-letter MBTI personality type."
            },
            description: {
              type: Type.STRING,
              description: `A detailed and positive description of the personality type in ${fullLanguageName}.`
            },
            strengths: {
              type: Type.ARRAY,
              items: {
                type: Type.STRING,
              },
              description: `A list of key strengths for this personality type in ${fullLanguageName}.`
            },
            careerSuggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.STRING
              },
              description: `A list of potential career paths suitable for this type in ${fullLanguageName}.`
            }
          },
          required: ["type", "description", "strengths", "careerSuggestions"]
        }
      }
    });

    const resultJson = JSON.parse(response.text);
    return resultJson as MBTIResult;

  } catch (error) {
    console.error("Error fetching MBTI result from Gemini API:", error);
    // Fallback in case of API error
    return {
      type: "Error",
      description: "We couldn't determine your personality type at this time. Please try again later.",
      strengths: [],
      careerSuggestions: []
    };
  }
};
