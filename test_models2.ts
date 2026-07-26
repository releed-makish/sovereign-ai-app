import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
dotenv.config();
const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});
const models = [
  'gemini-2.5-flash',
  'gemini-2.0-flash',
  'gemini-2.5-pro',
  'gemini-3-flash-preview',
];

async function test() {
  for (const m of models) {
    try {
      const res = await ai.models.generateContent({
        model: m,
        contents: [{ role: 'user', parts: [{ text: 'Hello' }] }]
      });
      console.log(`[SUCCESS] ${m}: ${res.text}`);
      return;
    } catch(e: any) {
      console.error(`[FAILED] ${m}: ${e.message}`);
    }
  }
}
test();
