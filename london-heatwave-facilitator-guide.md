# Facilitator guide - London Heatwave Survival Bot

## Workshop promise

In one hour, participants build a small but real Node.js app that uses Gemini-style capabilities: text generation, streaming, structured output, and tool/function calling.

## Story

London is in a heatwave. The Tube feels volcanic, the office fan has become a team member, and everyone needs a practical assistant that can keep advice useful, safe, and funny.

## Timing

| Time | Segment | Goal |
|---:|---|---|
| 0-5 min | Welcome and storyline | Set context and make it fun |
| 5-15 min | Gemini Enterprise Agent Platform intro | Explain where Gemini, models, evaluation, and agents fit |
| 15-25 min | Round 1: text generation | Prompting and safety tone |
| 25-35 min | Round 2: streaming | Improve perceived responsiveness |
| 35-45 min | Round 3: structured output | Make model output application-friendly |
| 45-55 min | Round 4: tool calling | Combine model reasoning with deterministic code |
| 55-60 min | Demos and wrap | Share funniest safe output |

## Icebreaker

Ask: “What is the most British thing someone would do during a heatwave?”

Example answers:

- Wear a suit and say “it’s not too bad”.
- Queue for an iced coffee that has sold out.
- Stand on a Tube platform and question every life choice.

## Demo flow

```bash
npm install
cp .env.example .env
npm run dev
npm run exercise:text
npm run exercise:stream
npm run exercise:json
npm run exercise:tools
```

## Challenge prompts

- Make the bot more dramatic but still safe.
- Add a new cooling tool option for “school run”, “dog walk”, or “football practice”.
- Change the JSON schema so the UI can show a “meltdown meter”.
- Add one guardrail: no fake medical advice, no fake live transport data.

## Safety reminder

This is a workshop app, not a medical or weather authority. Advice should remain practical and general. For health symptoms, participants should direct users to official guidance or emergency services where appropriate.
