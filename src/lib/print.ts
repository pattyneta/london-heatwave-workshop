/**
 * Tiny presentation helpers shared by the demo (src/index.ts) and every
 * exercise. They keep each exercise file focused on the Gemini concept it
 * teaches, while still giving participants a consistent
 * "here is the goal -> here is the answer" structure in the terminal.
 */
import chalk from 'chalk';

/** Print a section title plus a one-line description of what we are trying to do. */
export function printGoal(title: string, goal: string): void {
  console.log(chalk.cyan(`\n=== ${title} ===`));
  console.log(chalk.gray(`Goal: ${goal}`));
}

/** Print the prompt/scenario we are sending, so learners can see the input. */
export function printPrompt(prompt: string): void {
  console.log(chalk.gray(`Prompt: ${prompt}\n`));
}

/** Label the block that follows as the model's (or mock's) answer. */
export function printAnswerLabel(label = 'Gemini / mock answer:'): void {
  console.log(chalk.yellow(label));
}
