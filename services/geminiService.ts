
import { GoogleGenAI } from "@google/genai";

/**
 * Fetches a study tip using the Gemini 3 Flash model.
 * Adheres to strict initialization guidelines by using process.env.API_KEY directly.
 */
export const fetchStudyTip = async (subject: string): Promise<string> => {
  try {
    // Correctly initialize the GoogleGenAI client per guidelines
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Give me a one-sentence, highly motivating focus mantra or specific study tip for a student about to start a session on ${subject}. Keep it short and punchy.`,
    });
    // Property access .text is correct for GenerateContentResponse
    return response.text || "Focus on the process, and the results will follow.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The secret of getting ahead is getting started.";
  }
};

/**
 * Provides personalized encouragement and suggestions based on completed sessions.
 */
export const fetchProgressAnalysis = async (sessions: { subjectName: string, count: number }[]): Promise<string> => {
  try {
    // Re-initialize to ensure up-to-date configuration
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const sessionSummary = sessions.map(s => `${s.count} sessions of ${s.subjectName}`).join(', ');
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `A student has completed the following study sessions today: ${sessionSummary}. 
      Give a very brief (2 sentences) personalized encouragement and one suggestion for their next subject based on their balance.`,
    });
    // Property access .text is used instead of a method call
    return response.text || "Great work today! You're making steady progress across your subjects.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "You're doing great! Keep up the momentum.";
  }
};
