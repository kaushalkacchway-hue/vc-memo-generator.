import { GoogleGenAI } from "@google/genai";
import { ANALYSIS_PROMPT, EXTRACTION_PROMPT, MEMO_PROMPT } from "@/lib/prompts";

export const runtime = "nodejs";

async function stage(client: GoogleGenAI, system: string, input: string) {
  const response = await client.models.generateContent({
    model: process.env.GEMINI_MODEL || "gemini-3.1-flash-lite",
    contents: input,
    config: {
      systemInstruction: system,
      temperature: 0.2,
    },
  });
  return response.text?.trim() || "";
}

export async function POST(req: Request) {
  try {
    const body = await req.json() as { source?: string; companyName?: string };
    const source = body.source?.trim() || "";

    if (source.length < 80) {
      return Response.json({ error: "Please provide at least 80 characters of source notes." }, { status: 400 });
    }
    if (source.length > 60000) {
      return Response.json({ error: "Please keep input under 60,000 characters." }, { status: 413 });
    }
    if (!process.env.GEMINI_API_KEY) {
      return Response.json({ error: "Gemini is not configured. Add GEMINI_API_KEY to .env.local and restart the server." }, { status: 503 });
    }

    const client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const company = body.companyName || "Not provided";
    const extracted = await stage(client, EXTRACTION_PROMPT, "Company: " + company + "\n\n" + source);
    const analysis = await stage(client, ANALYSIS_PROMPT, extracted);
    const memo = await stage(client, MEMO_PROMPT, "FACTS:\n" + extracted + "\n\nANALYSIS:\n" + analysis);

    return Response.json({ memo, extracted, analysis });
  } catch (e) {
    console.error("Gemini generation error:", e);
    const message = e instanceof Error ? e.message : "Unknown error";
    return Response.json({ error: "Gemini generation failed: " + message }, { status: 500 });
  }
}
