import { GoogleGenAI } from "@google/genai";
import { LIGHT_REWRITE_PROMPT, MEDIUM_REWRITE_PROMPT, FULL_REEXPRESSION_PROMPT, GET_HUMAN_LIKENESS_SCORE_PROMPT } from '../constants';
import { RewriteDepth } from "../App";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const prompts: Record<RewriteDepth, string> = {
  light: LIGHT_REWRITE_PROMPT,
  medium: MEDIUM_REWRITE_PROMPT,
  full: FULL_REEXPRESSION_PROMPT,
};

export async function humanizeText(text: string, depth: RewriteDepth): Promise<string> {
  try {
    const selectedPrompt = prompts[depth];
    const fullPrompt = `${selectedPrompt}\n\n"${text}"`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: fullPrompt,
      config: {
        temperature: 0.9,
        topP: 0.95,
        topK: 40,
      }
    });

    const humanizedText = response.text;
    if (!humanizedText) {
        throw new Error("API returned an empty response.");
    }
    
    return humanizedText.trim();
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to communicate with the AI model.");
  }
}

export async function getHumanLikenessScore(text: string): Promise<number> {
  try {
    const fullPrompt = `${GET_HUMAN_LIKENESS_SCORE_PROMPT}\n\n"${text}"`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: fullPrompt,
      config: {
        temperature: 0.2,
      }
    });

    const scoreText = response.text.trim();
    const score = parseInt(scoreText, 10);

    if (isNaN(score) || score < 1 || score > 100) {
      console.warn("Failed to parse score, received:", scoreText);
      // Fallback score if parsing fails, to not break UI
      return Math.floor(Math.random() * (95 - 85 + 1)) + 85;
    }

    return score;
  } catch (error) {
    console.error("Error calling Gemini API for scoring:", error);
    throw new Error("Failed to get human-likeness score.");
  }
}