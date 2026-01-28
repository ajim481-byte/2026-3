
import { GoogleGenAI } from "@google/genai";
import { TrendType, Option } from "./types.ts";

export const getFutureForecast = async (type: string, selections: { round: number, choice: string, text: string }[]) => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    return "API 키가 설정되지 않았습니다. 관리자에게 문의하세요.";
  }

  const ai = new GoogleGenAI({ apiKey });
  const model = "gemini-3-flash-preview";
  
  const choicesContext = selections.map(s => `Round ${s.round}: ${s.text}`).join("\n");
  
  const prompt = `
    You are a world-class Futurologist and Trend Consultant in the year 2026.
    A player has completed a '2026 Trend Quest' and their result is: ${type}.
    
    Here are their specific choices throughout the quest:
    ${choicesContext}
    
    Based on their specific choices and their final Trend Type, please write a personalized "2026 Future Forecast" in Korean.
    The tone should be professional, visionary, and inspiring. 
    
    Structure the response as follows (around 3 paragraphs):
    1. A greeting acknowledging their specific strengths as a ${type}.
    2. A specific scenario of how their day-to-day work or life will look in 2026 based on their choices.
    3. A concluding piece of advice or a "hidden trend" only they should watch out for.
    
    Keep it within 800 characters. Use Markdown for formatting.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        temperature: 0.8,
        topP: 0.95,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "미래 데이터를 불러오는 중 오류가 발생했습니다. 하지만 당신의 직관은 이미 정답을 알고 있습니다.";
  }
};
