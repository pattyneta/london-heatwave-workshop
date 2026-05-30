/**
 * Exercise 4 — Tool / function calling
 * ------------------------------------
 * The model handles language; our local `recommendCoolingMove` tool provides the
 * actual facts. In live mode Gemini decides whether to call the tool and with
 * what arguments, we run it, then Gemini phrases the final answer (see
 * `planWithTool` in the live client). In mock mode we just call the tool directly.
 *
 * Run with:  npm run exercise:tools
 * Try adding a new situation (e.g. "school run") to src/tools/coolingTool.ts.
 */
import 'dotenv/config';
import chalk from 'chalk';
import { createAiClient } from '../clients/index.js';
import { printGoal, printPrompt, printAnswerLabel } from '../lib/print.js';

const ai = createAiClient();

const request = 'I need to cross London on the Tube during a heatwave.';

// Goal + input first.
printGoal('Exercise 4 — Tool calling', 'Combine model reasoning with deterministic local cooling logic.');
printPrompt(request);

// Then the final answer (grounded in the local tool's result).
const answer = await ai.planWithTool(request);
printAnswerLabel();
console.log(chalk.green(answer));
