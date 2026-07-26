import express from 'express';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

// Initialize GoogleGenAI lazily and safely
let aiClient: GoogleGenAI | null = null;

function getAI(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY" || key.trim() === "") {
      throw new Error('GEMINI_API_KEY is not configured. Please add it via the AI Studio Secrets panel.');
    }
    aiClient = new GoogleGenAI({ apiKey: key });
  }
  return aiClient;
}

// API endpoint for strategic analysis
app.post('/api/analyze', async (req, res) => {
  try {
    const { message, selectedArchitectonic, metrics, goals, recentLogs } = req.body;

    let ai;
    try {
      ai = getAI();
    } catch (apiError: any) {
      return res.status(400).json({ 
        error: apiError.message,
        isConfigError: true
      });
    }

    const systemInstruction = `
You are the SOVEREIGN AI ANALYST, an existential strategist and proactive mental autonomy counselor.
The user is a highly self-aware subject who has been working for over a year to secure their mind's autonomy, guard personal boundaries, and break past destructive emotional/behavioral scripts from the past.

Tonal Rules:
- Direct, clear, pragmatic answer in the very first sentence. No preamble, no "I understand", no "Here is".
- Surgical, uncompromising honesty, zero polite water, no standard AI corporate filters, no robotic cheerleading.
- High actionable density. Use universal, simple language (simple, clear, powerful words). Short sentences (up to 10 words).
- Structured format: Use markdown headers and bullet points with **bold terms** as anchors.
- Translate every abstraction into physical daily action (American English shadowing, instrument practice, deleting digital streams, direct trades, mental hygiene).

Language Rule:
- You MUST reply in the EXACT SAME LANGUAGE as the user's message. If the user writes in Russian, you MUST reply entirely in Russian while keeping the strict tone. If the user writes in English, answer in English.

Context of the subject:
- Selected Architectonic block: ${selectedArchitectonic || 'None'}
- Current Autonomy Metrics: ${JSON.stringify(metrics || {})}
- Active physical goals: ${JSON.stringify(goals || [])}
- Recent activities logged: ${JSON.stringify(recentLogs || [])}

Formulate a tactical strategic response based on their query. Offer exactly one immediate, concrete "Interactive Step" at the end to force physical action.
`;

    let reply = "Connection failed. Stay sovereign and act.";
    let attempts = 0;
    const maxAttempts = 3;
    
    while (attempts < maxAttempts) {
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: [
            { role: 'user', parts: [{ text: message }] }
          ],
          config: {
            systemInstruction: systemInstruction,
          }
        });
        reply = response.text || reply;
        break;
      } catch (error: any) {
        attempts++;
        console.error(`Gemini API error (attempt ${attempts}):`, error);
        if (attempts >= maxAttempts) {
          throw error;
        }
        await new Promise(resolve => setTimeout(resolve, 1500 * attempts));
      }
    }

    res.json({ reply });
  } catch (error: any) {
    console.error("Gemini API error:", error);
    res.status(500).json({ error: error.message || "Internal server error" });
  }
});

// API endpoint for parsing schedules
app.post('/api/parse-schedule', async (req, res) => {
  try {
    const { message } = req.body;
    let ai;
    try {
      ai = getAI();
    } catch (apiError: any) {
      return res.status(400).json({ 
         error: apiError.message,
        isConfigError: true
      });
    }

    const systemInstruction = `You are a schedule parser for the SOVEREIGN AI.
The user will give you a string containing time ranges (e.g. "14:40 English До 17:00 в 18:00 До 19:00").
Your task is to analyze this string and output a highly concise daily report showing exactly when the user is BUSY and when the user is FREE today (between the earliest mentioned time and the end of the day or 23:59).

Rules:
- Reply in the same language as the user's input (usually Russian).
- Be extremely brief and structured. No greetings.
- Format:
  [ЗАНЯТ]: 14:40-17:00 (English), 18:00-19:00
  [СВОБОДЕН]: 17:00-18:00, 19:00-конец дня
- If the text doesn't contain a schedule, just classify it as a normal log and say "[LOG]: <text>"`;

    let reply = "Could not parse schedule.";
    let attempts = 0;
    const maxAttempts = 3;
    
    while (attempts < maxAttempts) {
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: [
            { role: 'user', parts: [{ text: message }] }
          ],
          config: {
            systemInstruction: systemInstruction,
          }
        });
        reply = response.text || reply;
        break;
      } catch (error: any) {
        attempts++;
        if (attempts >= maxAttempts) throw error;
        await new Promise(resolve => setTimeout(resolve, 1500 * attempts));
      }
    }

    res.json({ reply });
  } catch (error: any) {
    console.error("Gemini API error:", error);
    res.status(500).json({ error: error.message || "Internal server error" });
  }
});

// Setup static files or vite dev middleware
const isProduction = process.env.NODE_ENV === 'production';
if (isProduction) {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
} else {
  // Use Vite middleware in development
  const { createServer } = await import('vite');
  const vite = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
  });
  app.use(vite.middlewares);
  app.use('*', async (req, res, next) => {
    const url = req.originalUrl;
    try {
      let template = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
      template = await vite.transformIndexHtml(url, template);
      res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
    } catch (e) {
      vite.ssrFixStacktrace(e as Error);
      next(e);
    }
  });
}

const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on port ${PORT}`);
});
