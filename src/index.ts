/**
 * London Heatwave Survival Bot — main demo.
 *
 * Runs all four workshop rounds back-to-back so you can see every Gemini
 * capability in one go. Each round prints its GOAL first, then the answer from
 * Gemini (live) or the mock (offline).
 *
 * Run with:  npm run dev
 * Mode is controlled by DEMO_MODE in .env (vertex = live Gemini, otherwise mock).
 */
import 'dotenv/config'; // loads .env into process.env before anything else runs
import chalk from 'chalk';
import { createAiClient } from './clients/index.js';
import { printGoal, printPrompt } from './lib/print.js';

// One client for the whole demo — live or mock, decided by DEMO_MODE.
const ai = createAiClient();

console.log(chalk.cyan('\n☀️  London Heatwave Survival Bot'));
console.log(chalk.gray(`Mode: ${process.env.DEMO_MODE === 'vertex' ? 'LIVE Gemini (Gemini Enterprise Agent Platform)' : 'offline mock'}`));

// 1) Text generation ---------------------------------------------------------
const textPrompt = 'Give me three rules for surviving a London heatwave as a Node.js developer.';
printGoal('1) Text generation', 'Get a single block of funny-but-useful advice from one prompt.');
printPrompt(textPrompt);
console.log(chalk.green(await ai.generateText(textPrompt)));

// 2) Streaming ---------------------------------------------------------------
const streamPrompt = 'Stream a dramatic but practical cooling plan for someone stuck near Oxford Circus.';
printGoal('2) Streaming', 'Render the answer token-by-token so the app feels alive.');
printPrompt(streamPrompt);
for await (const chunk of ai.streamText(streamPrompt)) {
  process.stdout.write(chalk.green(chunk));
}
process.stdout.write('\n');

// 3) Structured output -------------------------------------------------------
const jsonScenario = 'A developer has to commute on the Central line then present a demo in a glass office.';
printGoal('3) Structured output', 'Get strict JSON (a HeatwavePlan) that a UI could render directly.');
printPrompt(jsonScenario);
console.log(chalk.green(JSON.stringify(await ai.generateHeatwavePlan(jsonScenario), null, 2)));

// 4) Tool / function calling -------------------------------------------------
const toolRequest = 'I have a 3pm office meeting in London and the air conditioning has given up.';
printGoal('4) Tool calling', 'Let the model call local cooling logic, then phrase the result nicely.');
printPrompt(toolRequest);
console.log(chalk.green(await ai.planWithTool(toolRequest)));
