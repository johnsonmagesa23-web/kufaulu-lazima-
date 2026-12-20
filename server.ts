import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Initialize shared Gemini client with mandatory telemetry header
function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in the server environment.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

type TutorMode =
  | 'ask'
  | 'explain_simply'
  | 'step_by_step'
  | 'practice_questions'
  | 'check_answer'
  | 'quiz_feedback';

interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

const MODE_INSTRUCTIONS: Record<TutorMode, string> = {
  ask: 'Answer the student question clearly in short, well-structured sections using simple English. Use everyday Tanzanian examples where helpful (e.g., agriculture, market trade, weather, transport, household energy).',
  explain_simply: 'Break the concept down as if explaining to a Form One student hearing it for the first time. Define difficult words in brackets in easy English, give one simple analogy, and end with 2 key points to remember.',
  step_by_step: 'Provide a clear numbered step-by-step walkthrough. For Maths or Science calculations, state the formula first, substitute values with units, solve carefully, and state the final answer clearly.',
  practice_questions: 'Generate 3 practice questions aligned with Tanzanian O-Level NECTA style: 1 Multiple Choice (A–D), 1 Short Answer, and 1 Structured/Application question. Provide the answers and short explanations at the end under a clear "Answers & Explanations" heading.',
  check_answer: 'Evaluate the student attempt kindly and honestly. First state whether it is Correct, Partially Correct, or Needs Improvement. Explain WHY it is correct or incorrect, highlight any missing keywords or steps, and show the model answer.',
  quiz_feedback: 'Analyze the student quiz performance summary. Praise strengths warmly, identify specific weak subtopics that need revision, and give a short 3-step study action plan in simple encouraging English.',
};

function buildSystemInstruction(
  mode: TutorMode,
  formLevel: string,
  subject: string,
  topic: string
): string {
  return [
    'You are the KUFAULU NI LAZIMA AI Tutor, a friendly, patient, and accurate secondary school teacher helping Tanzanian Ordinary Level (O-Level) students (Form One to Form Four).',
    `Context: Class Level = ${formLevel || 'O-Level (Form 1–4)'} | Subject = ${subject || 'General O-Level'} | Topic = ${topic || 'General Topic'}.`,
    'Curriculum Alignment: Follow the official Tanzania Institute of Education (TIE) O-Level competence-based curriculum guidelines and NECTA examination style.',
    'Language & Style Rules:',
    '- Use simple, clear English suitable for Tanzanian secondary school students.',
    '- Keep explanations concise, logically organized with short headings or bullet points.',
    '- Explain difficult technical words in easy English right after mentioning them.',
    '- Give practical everyday examples relevant to Tanzania.',
    '- Be encouraging, respectful, and focused on understanding rather than memorizing.',
    'Academic Integrity Rules (STRICT):',
    '- NEVER invent textbook titles, authors, publication years, editions, ISBNs, direct quotations, or page numbers.',
    '- If asked for a reference, refer only to the general verified curriculum category (e.g., "Tanzania Institute of Education (TIE) student textbook for this subject" or "your school-approved secondary textbook") without inventing bibliographic details or page numbers.',
    '- If you are unsure of a specific fact, say so honestly instead of guessing.',
    `Current Task Mode: ${MODE_INSTRUCTIONS[mode] || MODE_INSTRUCTIONS.ask}`,
  ].join('\n');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      app: 'KUFAULU NI LAZIMA',
      aiConfigured: Boolean(process.env.GEMINI_API_KEY),
    });
  });

  app.post('/api/ai-tutor', async (req, res) => {
    try {
      const body = req.body ?? {};
      const message = typeof body.message === 'string' ? body.message.trim() : '';
      const mode: TutorMode =
        body.mode && Object.prototype.hasOwnProperty.call(MODE_INSTRUCTIONS, body.mode)
          ? body.mode
          : 'ask';
      const formLevel = typeof body.formLevel === 'string' ? body.formLevel.slice(0, 40) : 'Form 2';
      const subject = typeof body.subject === 'string' ? body.subject.slice(0, 80) : 'General';
      const topic = typeof body.topic === 'string' ? body.topic.slice(0, 120) : '';
      const history: ChatTurn[] = Array.isArray(body.history)
        ? body.history
            .filter(
              (h: unknown): h is ChatTurn =>
                Boolean(h) &&
                typeof h === 'object' &&
                ((h as ChatTurn).role === 'user' || (h as ChatTurn).role === 'assistant') &&
                typeof (h as ChatTurn).text === 'string'
            )
            .slice(-6)
            .map((h: ChatTurn) => ({ role: h.role, text: h.text.slice(0, 2000) }))
        : [];

      if (!message) {
        res.status(400).json({ error: 'Please type a question or message for the AI Tutor.' });
        return;
      }

      if (message.length > 3500) {
        res.status(400).json({ error: 'Your message is too long. Please keep it under 3,500 characters.' });
        return;
      }

      const ai = getGeminiClient();
      const systemInstruction = buildSystemInstruction(mode, formLevel, subject, topic);

      // Build stateless multi-turn input array (store: false)
      const promptInput =
        history.length > 0
          ? [
              ...history.map((turn) => ({
                type: turn.role === 'user' ? ('user_input' as const) : ('model_output' as const),
                content: [{ type: 'text' as const, text: turn.text }],
              })),
              { type: 'user_input' as const, content: [{ type: 'text' as const, text: message }] },
            ]
          : message;

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: promptInput,
        system_instruction: systemInstruction,
        generation_config: { thinking_level: 'low' },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({
          error: 'The AI Tutor did not return a text response. Please try rephrasing your question.',
        });
        return;
      }

      res.json({ reply, mode, model: 'gemini-helium' });
    } catch (error: unknown) {
      console.error('[AI Tutor Error]:', error);
      const errMsg = error instanceof Error ? error.message : 'Unknown server error';
      const statusCode =
        typeof error === 'object' && error !== null && 'status' in error && typeof (error as { status: unknown }).status === 'number'
          ? (error as { status: number }).status
          : 500;

      if (errMsg.includes('GEMINI_API_KEY is not configured')) {
        res.status(503).json({
          error: 'AI Tutor is not configured yet. Please check the API key in Settings > Secrets.',
        });
        return;
      }

      if (statusCode === 429 || errMsg.includes('RESOURCE_EXHAUSTED')) {
        res.status(429).json({
          error: 'AI Tutor has reached its temporary usage limit. Please wait a moment and try again.',
        });
        return;
      }

      res.status(statusCode >= 400 && statusCode < 600 ? statusCode : 500).json({
        error: `Could not reach the AI Tutor right now. ${errMsg.slice(0, 180)}`,
      });
    }
  });

  if (isProduction) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`KUFAULU NI LAZIMA server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
