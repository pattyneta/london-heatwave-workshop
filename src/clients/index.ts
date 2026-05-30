/**
 * Client factory — the single place that decides "live Gemini" vs "offline mock".
 *
 * It reads DEMO_MODE from the environment (loaded from .env) and returns the
 * matching implementation. Because both clients implement `AiClient`, the rest
 * of the app never needs to know which one it got.
 *
 *   DEMO_MODE=vertex  -> real Gemini calls via the Gemini Enterprise Agent Platform (needs a GCP project + auth)
 *   anything else      -> offline mock responses (no cloud, no credentials, free)
 */
import { MockClient } from './mockClient.js';
import { GenAiVertexClient } from './genaiClient.js';
import type { AiClient } from '../lib/types.js';

export function createAiClient(): AiClient {
  return process.env.DEMO_MODE === 'vertex' ? new GenAiVertexClient() : new MockClient();
}
