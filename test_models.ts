import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
dotenv.config();
const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});
ai.models.generateContent({
  model: 'gemini-3-flash-preview',
  contents: [{ role: 'user', parts: [{ text: 'Hello' }] }],
  config: { systemInstruction: 'Say something short.' }
}).then(res => console.log(res.text)).catch(e => console.error(e.message));
