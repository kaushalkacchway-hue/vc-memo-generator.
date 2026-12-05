# VC Memo Generator

Turn founder notes and pitch-deck text into an evidence-aware first-draft venture-capital investment memo.

## MVP workflow
1. Paste founder notes or extracted pitch-deck text.
2. Extract facts and label missing information.
3. Analyze market, product, business model, traction, team, competition, and risks.
4. Draft an editable investment memo with diligence questions and an investment thesis.

## Stack
Next.js App Router, TypeScript, Tailwind CSS, and the OpenAI API.

## Setup
```bash
npm install
cp .env.example .env.local
# Add OPENAI_API_KEY to .env.local
npm run dev
```

Open http://localhost:3000.

## Important
Outputs are drafts for fundraising practice and diligence preparation, not investment advice. Verify all claims, metrics, market sizing, and citations against source materials before external use.
