/**
 * Legacy comparison only — NOT part of the four workshop rounds.
 *
 * Many older tutorials use the `@google-cloud/vertexai` package. This file shows
 * that older style so you can contrast it with the modern `@google/genai` path
 * used everywhere else in this project (see src/clients/genaiClient.ts).
 *
 * It always talks to the live Gemini Enterprise Agent Platform (there is no mock here), so it needs a GCP
 * project + Application Default Credentials. Run with:  npm run legacy:vertex
 */
import 'dotenv/config';
import { VertexAI } from '@google-cloud/vertexai';

const project = process.env.GOOGLE_CLOUD_PROJECT;
const location = process.env.GOOGLE_CLOUD_LOCATION ?? 'us-central1';
const model = process.env.GEMINI_MODEL ?? 'gemini-2.5-flash';

if (!project) throw new Error('GOOGLE_CLOUD_PROJECT is required');

// Older SDK: construct a client, then get a model handle, then generate.
const vertexAI = new VertexAI({ project, location });
const generativeModel = vertexAI.getGenerativeModel({ model });

const result = await generativeModel.generateContent({
  // Note the more verbose `contents` shape compared with the new SDK.
  contents: [{ role: 'user', parts: [{ text: 'Say hello to London Node.js developers surviving a heatwave.' }] }]
});

const text = result.response.candidates?.[0]?.content?.parts?.map((part) => part.text ?? '').join('') ?? '';
console.log(text);
