/**
 * Exercise 3 — Structured output
 * ------------------------------
 * Instead of free-form prose, we ask the model for JSON that matches an exact
 * schema (see `generateHeatwavePlan` in the live client). The result is a typed
 * `HeatwavePlan` object you could feed straight into a UI or another service.
 *
 * Run with:  npm run exercise:json
 * Try adding a field to the HeatwavePlan type + the responseSchema (e.g. a
 * "meltdownMeter") and watch it appear in the output.
 */
import 'dotenv/config';
import chalk from 'chalk';
import { createAiClient } from '../clients/index.js';
import { printGoal, printPrompt, printAnswerLabel } from '../lib/print.js';

const ai = createAiClient();

const scenario = 'Team lunch in Soho at 1pm, then a live demo in a sunny meeting room.';

// Goal + input first.
printGoal('Exercise 3 — Structured output', 'Get strict JSON (a HeatwavePlan) a UI could render directly.');
printPrompt(scenario);

// Then the structured answer, pretty-printed.
const plan = await ai.generateHeatwavePlan(scenario);
printAnswerLabel('HeatwavePlan JSON:');
console.log(chalk.green(JSON.stringify(plan, null, 2)));
