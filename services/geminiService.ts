import { GoogleGenAI } from "@google/genai";

const FALLBACK_PRAISES = [
  "Awesome job! 🎉",
  "You are a math genius! 🌟",
  "Keep it up! 🚀",
  "Fantastic! ✨",
  "Super smart! 🧠",
  "Way to go! 🌈",
  "You nailed it! 🔨",
  "So proud of you! ❤️"
];

let genAI: GoogleGenAI | null = null;

try {
  if (process.env.API_KEY) {
    genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
} catch (error) {
  console.error("Failed to initialize Gemini:", error);
}

export const getMascotPraise = async (streak: number): Promise<string> => {
  if (!genAI || !process.env.API_KEY) {
    return FALLBACK_PRAISES[Math.floor(Math.random() * FALLBACK_PRAISES.length)];
  }

  try {
    const response = await genAI.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a very short, cute, enthusiastic praise phrase (max 10 words) for a child who just solved a math problem correctly. Use emojis. Streak count: ${streak}.`,
      config: {
        systemInstruction: "You are a cute, friendly robot mascot named 'Robo-Math'. You love when kids solve math problems. Speak like a cheerful cartoon character.",
        thinkingConfig: { thinkingBudget: 0 }, // Minimize latency
      },
    });

    return response.text?.trim() || FALLBACK_PRAISES[0];
  } catch (error) {
    console.error("Gemini API error:", error);
    return FALLBACK_PRAISES[Math.floor(Math.random() * FALLBACK_PRAISES.length)];
  }
};
