/**
 * Exercise 2 — Streaming
 * ----------------------
 * Same idea as Exercise 1, but the answer arrives in chunks and we print each
 * one as it lands. This makes the app feel responsive instead of "frozen until
 * the whole reply is ready".
 *
 * Run with:  npm run exercise:stream
 * Note the use of `for await ... of` over an async generator, and
 * process.stdout.write (no newline) so chunks join into one flowing answer.
 */
import 'dotenv/config';
import chalk from 'chalk';
import { createAiClient } from '../clients/index.js';
import { printGoal, printPrompt, printAnswerLabel } from '../lib/print.js';

const ai = createAiClient();

const prompt = 'Explain why streaming responses are great for a heatwave survival assistant.';

// Goal + input first.
printGoal('Exercise 2 — Streaming', 'Render the answer token-by-token as it arrives.');
printPrompt(prompt);

// Then the streamed answer, chunk by chunk.
printAnswerLabel();
for await (const chunk of ai.streamText(prompt)) {
  process.stdout.write(chalk.green(chunk));
}
process.stdout.write('\n');
