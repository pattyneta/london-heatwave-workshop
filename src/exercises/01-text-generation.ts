/**
 * Exercise 1 — Text generation
 * ----------------------------
 * The simplest Gemini capability: send one prompt, get one block of text back.
 *
 * Run with:  npm run exercise:text
 * Try editing `prompt` (and, in the live client, the systemInstruction) to see
 * how the tone and content change.
 */
import 'dotenv/config'; // load DEMO_MODE / project settings from .env
import chalk from 'chalk';
import { createAiClient } from '../clients/index.js';
import { printGoal, printPrompt } from '../lib/print.js';

// Pick the live Vertex client or the offline mock based on DEMO_MODE.
const ai = createAiClient();

const prompt =
  'Write a funny but useful heatwave warning for London developers. Mention laptops, the Tube, and hydration.';

// Show the goal and the input first...
printGoal('Exercise 1 — Text generation', 'Turn a single prompt into one funny-but-safe block of advice.');
printPrompt(prompt);

// ...then the answer from Gemini (or the mock).
const answer = await ai.generateText(prompt);
console.log(chalk.green(answer));
