# VC Memo Generator

An AI-assisted workspace that turns founder notes and pitch-deck text into an evidence-aware first-draft venture-capital investment memo.

## What it does

1. Accepts founder notes or extracted pitch-deck text.
2. Extracts facts and labels missing information.
3. Analyzes the market, product, business model, traction, team, competition, risks, and unknowns.
4. Drafts a structured VC memo with an investment thesis and open diligence questions.
5. Displays extracted facts and analysis separately, and supports copying or downloading the memo as Markdown.

## AI workflow

The server runs a three-stage prompt chain using the Google Gemini API:
- **Extraction:** captures only facts present in the supplied material and flags missing information.
- **Analysis:** evaluates the startup narrative, separating evidence, interpretation, and assumptions.
- **Drafting:** creates the memo and a verification checklist.

The prompts instruct the model not to invent metrics, names, credentials, external research, or citations.

## Technology

- Next.js App Router
- React and TypeScript
- Tailwind CSS
- Google Gemini API via `@google/genai`

## Run locally

Requirements: Node.js and a Google Gemini API key.

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env.local` in the project root (the same folder as `package.json`):
   ```env
   GEMINI_API_KEY=your_gemini_api_key
   GEMINI_MODEL=gemini-3.1-flash-lite
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open http://localhost:3000.

Never commit `.env.local` or expose your API key.

## Limitations and responsible use

Generated memos are first drafts for fundraising practice and diligence preparation, not investment advice. Founder-provided claims may be unverified. Review all claims, metrics, and assumptions against original source materials before relying on or sharing the output. Gemini API availability and free-tier limits are subject to Google's current terms and quotas.
