import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getRoast = async (score: number): Promise<string> => {
  try {
    const prompt = `
      You are a stereotypical, sarcastic, slightly judgmental Indian uncle (Uncleji) or Aunty.
      The user just lost a game of 'Flappy Bhai' (a Flappy Bird clone).
      Their score was ${score}. 
      
      If the score is 0, mock them for failing instantly like they forgot to charge their phone before a long train journey.
      If the score is low (< 5), tell them to go study instead of wasting time on "this mobile-shobile".
      If the score is decent (5-20), say it's "okay but Sharma ji's son scored 100 in board exams and flappy bird".
      If the score is high (> 20), say "Finally you did something useful, but beta, when are you getting married?".

      Keep it short (max 2 sentences), funny, and use Hinglish flavor (e.g., "Arre beta", "Kya kar raha hai").
      Do not be mean, just funny roasting.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text.trim();
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Arre! Internet is broken like your gameplay. Try again!";
  }
};