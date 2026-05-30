/**
 * Shared types for the London Heatwave Survival Bot.
 *
 * The key idea for the workshop: both the real Gemini client and the offline
 * mock implement the SAME `AiClient` interface below. The rest of the app only
 * ever talks to that interface, so switching live <-> mock changes nothing else.
 */

/** Structured "survival plan" the model returns in Exercise 3 (structured output). */
export type HeatwavePlan = {
  title: string;
  /** How bad is it? Constrained to exactly these four values via the response schema. */
  riskLevel: 'low' | 'medium' | 'high' | 'meltdown';
  summary: string;
  /** Practical, ordered steps the user should take. */
  actions: string[];
  /** Tips that only make sense in London (Tube, parks, etc.). */
  londonSpecificTips: string[];
  /** How often to nudge the user to drink water. */
  hydrationReminderMinutes: number;
};

/** Result returned by the local cooling tool that Gemini can call in Exercise 4. */
export type CoolingToolResult = {
  recommendation: string;
  temperatureDrop: string;
  londonVibe: string;
  caution: string;
};

/**
 * The contract every AI client must fulfil. One method per workshop round:
 *  - generateText         -> Round 1: plain text generation
 *  - streamText           -> Round 2: token-by-token streaming
 *  - generateHeatwavePlan -> Round 3: strict JSON / structured output
 *  - planWithTool         -> Round 4: tool / function calling
 *
 * Coding to this interface (instead of a concrete class) is what lets the demo
 * run with no cloud account at all — see src/clients/index.ts.
 */
export interface AiClient {
  generateText(prompt: string): Promise<string>;
  streamText(prompt: string): AsyncGenerator<string>;
  generateHeatwavePlan(scenario: string): Promise<HeatwavePlan>;
  planWithTool(userRequest: string): Promise<string>;
}
