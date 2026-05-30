/**
 * Live Gemini client (Gemini Enterprise Agent Platform).
 *
 * Used only when DEMO_MODE=vertex. It talks to Gemini through the modern
 * `@google/genai` SDK. This is the file to read if you want to see real,
 * up-to-date Gemini-on-Vertex code for the four core capabilities.
 *
 * Requirements (see README): a GCP project with the Gemini Enterprise Agent
 * Platform API (aiplatform.googleapis.com) enabled,
 * billing linked, and Application Default Credentials configured via
 * `gcloud auth application-default login`.
 */
import { GoogleGenAI, Type } from '@google/genai';
import type { AiClient, HeatwavePlan } from '../lib/types.js';
import { recommendCoolingMove } from '../tools/coolingTool.js';

/**
 * Extract plain text from a Gemini response. The SDK usually exposes a handy
 * `.text`, but we fall back to walking the candidate parts so this keeps working
 * across responses (and streaming chunks) that don't set `.text`.
 */
function textFromResponse(response: any): string {
  if (typeof response.text === 'string') return response.text;
  return response.candidates?.[0]?.content?.parts?.map((p: any) => p.text ?? '').join('') ?? '';
}

export class GenAiVertexClient implements AiClient {
  private ai: GoogleGenAI;
  private model: string;

  constructor() {
    // All of these come from .env. Project is required; the others have defaults.
    const project = process.env.GOOGLE_CLOUD_PROJECT;
    const location = process.env.GOOGLE_CLOUD_LOCATION ?? 'us-central1';
    if (!project) throw new Error('GOOGLE_CLOUD_PROJECT is required when DEMO_MODE=vertex');

    // `vertexai: true` routes calls through the Gemini Enterprise Agent Platform (using your GCP project +
    // ADC) instead of the public Gemini API key endpoint.
    this.ai = new GoogleGenAI({ vertexai: true, project, location });
    this.model = process.env.GEMINI_MODEL ?? 'gemini-2.5-flash';
  }

  // Round 1 — Text generation: one prompt in, one block of text out.
  async generateText(prompt: string): Promise<string> {
    const response = await this.ai.models.generateContent({
      model: this.model,
      contents: prompt,
      config: {
        temperature: 0.8, // higher = more creative/varied wording
        // The system instruction sets the bot's persona and safety guardrails.
        systemInstruction: 'You are a funny but responsible London heatwave assistant for a Node.js developer workshop. Keep advice safe and practical.'
      }
    });
    return textFromResponse(response);
  }

  // Round 2 — Streaming: same call, but `generateContentStream` returns an async
  // iterable of partial chunks so we can render the answer as it arrives.
  async *streamText(prompt: string): AsyncGenerator<string> {
    const stream = await this.ai.models.generateContentStream({
      model: this.model,
      contents: prompt,
      config: {
        temperature: 0.8,
        systemInstruction: 'Be concise, funny, and practical. Mention London heatwave survival without giving medical diagnosis.'
      }
    });

    // Yield each chunk's text as soon as it's available.
    for await (const chunk of stream) {
      const text = textFromResponse(chunk);
      if (text) yield text;
    }
  }

  // Round 3 — Structured output: ask Gemini to return JSON that matches an exact
  // schema. `responseMimeType` + `responseSchema` force the model to comply, so
  // the result is safe to JSON.parse and hand straight to a UI.
  async generateHeatwavePlan(scenario: string): Promise<HeatwavePlan> {
    const response = await this.ai.models.generateContent({
      model: this.model,
      contents: `Create a London heatwave survival plan for this scenario: ${scenario}. Make it funny but safe.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            // `enum` constrains the model to exactly these risk levels.
            riskLevel: { type: Type.STRING, enum: ['low', 'medium', 'high', 'meltdown'] },
            summary: { type: Type.STRING },
            actions: { type: Type.ARRAY, items: { type: Type.STRING } },
            londonSpecificTips: { type: Type.ARRAY, items: { type: Type.STRING } },
            hydrationReminderMinutes: { type: Type.NUMBER }
          },
          // `required` guarantees these keys are always present in the output.
          required: ['title', 'riskLevel', 'summary', 'actions', 'londonSpecificTips', 'hydrationReminderMinutes']
        }
      }
    });
    return JSON.parse(textFromResponse(response)) as HeatwavePlan;
  }

  // Round 4 — Function/tool calling. This is a TWO-STEP conversation:
  //   1. We describe our local `recommendCoolingMove` tool to Gemini. Gemini
  //      reads the user's request and decides whether to "call" it (and with
  //      what arguments). It does NOT run our code — it just asks us to.
  //   2. We actually run the tool, then send the result back so Gemini can write
  //      a friendly final answer grounded in that real data.
  async planWithTool(userRequest: string): Promise<string> {
    // Step 1: offer the tool and let the model decide.
    const first = await this.ai.models.generateContent({
      model: this.model,
      contents: userRequest,
      config: {
        systemInstruction: 'You are helping a Londoner survive a heatwave. Use the tool when a cooling recommendation would help.',
        tools: [{
          functionDeclarations: [{
            name: 'recommendCoolingMove',
            description: 'Recommend a practical cooling move for a London heatwave scenario.',
            parameters: {
              type: Type.OBJECT,
              properties: {
                activity: { type: Type.STRING, description: 'The activity or situation, e.g. Tube commute, office meeting, park picnic.' }
              },
              required: ['activity']
            }
          }]
        }]
      }
    });

    // If the model chose NOT to call our tool, just return whatever text it gave.
    const call = first.functionCalls?.[0];
    if (!call || call.name !== 'recommendCoolingMove') return textFromResponse(first);

    // Step 2: run the local tool with the arguments the model picked...
    const toolResult = recommendCoolingMove(String(call.args?.activity ?? userRequest));

    // ...then feed the tool's result back for a final, human-friendly reply.
    const final = await this.ai.models.generateContent({
      model: this.model,
      contents: `User request: ${userRequest}\nTool result: ${JSON.stringify(toolResult)}\nWrite a short, funny, safe response for the app user.`
    });
    return textFromResponse(final);
  }
}
