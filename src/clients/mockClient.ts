/**
 * Offline mock client.
 *
 * This is the DEFAULT implementation (used whenever DEMO_MODE is not "vertex").
 * It returns canned, deterministic responses so the entire workshop can be
 * completed with no Google Cloud project, no billing, and no internet.
 *
 * Each method mirrors the shape of the real GenAiVertexClient so participants
 * can flip to live Gemini later without touching any other code.
 */
import type { AiClient, HeatwavePlan } from '../lib/types.js';
import { recommendCoolingMove } from '../tools/coolingTool.js';

/** Small helper to simulate network latency in the streaming demo. */
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export class MockClient implements AiClient {
  // Round 1: return a single fixed block of text.
  async generateText(prompt: string): Promise<string> {
    return `Mock Gemini says: ${prompt.slice(0, 80)}...\n\nLondon heatwave rule #1: if the Tube platform feels like a dragon's armpit, the app should suggest water, shade, and a backup route.`;
  }

  // Round 2: yield the response one word at a time, pausing between each so the
  // terminal visibly "types" the answer — the same UX the real stream produces.
  async *streamText(prompt: string): AsyncGenerator<string> {
    const words = (`Streaming mock for: ${prompt}. The bot is checking the vibes: iced coffee status, fan availability, SPF level, and whether your laptop is making toaster noises.`).split(' ');
    for (const word of words) {
      await sleep(60);
      yield word + ' ';
    }
  }

  // Round 3: return a fully-typed HeatwavePlan object (no JSON parsing needed
  // because we build the object directly here).
  async generateHeatwavePlan(scenario: string): Promise<HeatwavePlan> {
    return {
      title: 'Operation: Stop Melting on the Central Line',
      // A tiny bit of "logic" so the mock reacts to its input.
      riskLevel: scenario.toLowerCase().includes('tube') ? 'high' : 'medium',
      summary: 'A practical plan for surviving a London heatwave without becoming a puddle in business casual.',
      actions: [
        'Carry water and take regular hydration breaks',
        'Avoid the hottest part of the day where possible',
        'Find shade, use SPF, and reduce unnecessary travel',
        'Move laptop-heavy work away from sunny windows'
      ],
      londonSpecificTips: [
        'Avoid peak-time Tube platforms when possible',
        'Choose shaded walking routes through parks or side streets',
        'Keep an emergency ice lolly budget'
      ],
      hydrationReminderMinutes: 30
    };
  }

  // Round 4: call the SAME local cooling tool the live client uses, then format
  // its result. (The live client lets Gemini decide to call the tool; the mock
  // just always calls it.)
  async planWithTool(userRequest: string): Promise<string> {
    const toolResult = recommendCoolingMove(userRequest);
    return `Cooling tool result: ${toolResult.recommendation}\nTemperature effect: ${toolResult.temperatureDrop}\nLondon vibe: ${toolResult.londonVibe}\nCaution: ${toolResult.caution}`;
  }
}
