# London Heatwave Survival Bot

A funny 1-hour Node.js workshop that teaches the four core Gemini capabilities using
the Gemini Enterprise Agent Platform.

It runs in **mock mode by default**, so you can complete the entire workshop with **no
Google Cloud account, no billing, and no internet**. When you're ready, flip a single
env var to call **live Gemini**.

## What you build

A tiny terminal assistant that helps Londoners survive a ridiculous heatwave. Each round
maps to one practical Gemini capability:

1. **Text generation** — funny but responsible heatwave advice.
2. **Streaming** — responses arrive token-by-token, so the app feels alive.
3. **Structured output** — strict JSON that a UI could render.
4. **Tool / function calling** — Gemini decides when to call local cooling logic.

Every script prints its **goal** first, then the **answer** from Gemini (or the mock).

## Quick start (mock mode — no cloud needed)

```bash
npm install
cp .env.example .env      # defaults to DEMO_MODE=mock
npm run dev               # runs all four rounds
```

Run the rounds individually:

```bash
npm run exercise:text     # 1) text generation
npm run exercise:stream   # 2) streaming
npm run exercise:json     # 3) structured output
npm run exercise:tools    # 4) tool / function calling
npm run check             # type-check only (tsc --noEmit), no API calls
```

You're in mock mode if the output contains strings like `Mock Gemini says:` or
`Operation: Stop Melting on the Central Line`.

## Live mode (real Gemini on the Gemini Enterprise Agent Platform)

This calls a paid API (Gemini 2.5 Flash is very cheap, but it does require billing).
One-time setup:

### 1. Install the Google Cloud CLI

```bash
brew install --cask google-cloud-sdk   # macOS; or see cloud.google.com/sdk/docs/install
```

### 2. Create a project and link billing

```bash
gcloud auth login                                   # browser login
gcloud projects create YOUR_PROJECT_ID --set-as-default
gcloud billing accounts list                        # copy your ACCOUNT_ID
gcloud billing projects link YOUR_PROJECT_ID --billing-account=ACCOUNT_ID
```

> You can also reuse an existing project. Enabling the platform requires the project to have
> billing linked and your account to be Owner/Editor on it.

### 3. Enable the Gemini Enterprise Agent Platform API

```bash
gcloud services enable aiplatform.googleapis.com --project YOUR_PROJECT_ID
```

### 4. Set up Application Default Credentials

The app authenticates via ADC (not your `gcloud login` session):

```bash
gcloud auth application-default login
gcloud auth application-default set-quota-project YOUR_PROJECT_ID
```

### 5. Point `.env` at your project

```bash
DEMO_MODE=vertex
GOOGLE_CLOUD_PROJECT=YOUR_PROJECT_ID
GOOGLE_CLOUD_LOCATION=us-central1
GEMINI_MODEL=gemini-2.5-flash
```

### 6. Run it

```bash
npm run dev
```

If a model isn't available in your region you'll get a 404 — try another
`GOOGLE_CLOUD_LOCATION` or `GEMINI_MODEL`. To go back offline at any time, set
`DEMO_MODE=mock`.

## Project layout

```
src/
  index.ts                  # main demo — runs all four rounds
  clients/
    index.ts                # factory: picks live vs mock from DEMO_MODE
    genaiClient.ts          # LIVE Gemini via @google/genai (best reference file)
    mockClient.ts           # offline canned responses
  tools/
    coolingTool.ts          # deterministic local logic Gemini can call (Round 4)
  lib/
    types.ts                # the shared AiClient interface + data types
    print.ts                # terminal "goal / answer" presentation helpers
  exercises/
    01-text-generation.ts   # npm run exercise:text
    02-streaming.ts         # npm run exercise:stream
    03-structured-output.ts # npm run exercise:json
    04-function-calling.ts  # npm run exercise:tools
    legacy-vertexai-example.ts  # older @google-cloud/vertexai SDK, for contrast
```

Both clients implement the same `AiClient` interface (`src/lib/types.ts`), so switching
between live and mock changes nothing else in the app.

## Workshop storyline

The city is melting. Someone needs to build an emergency AI assistant before the office
fan becomes the most senior engineer in the room. Participants improve the bot in four
rounds: better/safer prompts → streaming UX → JSON contracts → tool calling.

See `london-heatwave-facilitator-guide.md` for the minute-by-minute run sheet.

## Notes

- `.env` is git-ignored (it holds your project id). Commit `.env.example` instead.
- This is a workshop app, not a medical or weather authority — advice should stay
  general; direct real health concerns to official guidance (NHS/UKHSA) or emergency
  services.
