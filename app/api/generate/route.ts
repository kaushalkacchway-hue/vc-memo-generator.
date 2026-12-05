import OpenAI from "openai";
import { ANALYSIS_PROMPT, EXTRACTION_PROMPT, MEMO_PROMPT } from "@/lib/prompts";
export const runtime = "nodejs";
async function stage(client: OpenAI, system: string, input: string) {
 const r = await client.chat.completions.create({ model: process.env.OPENAI_MODEL || "gpt-4.1-mini", temperature: 0.2, messages: [{ role:"system", content:system }, { role:"user", content:input }] });
 return r.choices[0]?.message?.content?.trim() || "";
}
export async function POST(req: Request) {
 try {
  const body = await req.json() as { source?: string; companyName?: string };
  const source = body.source?.trim() || "";
  if (source.length < 80) return Response.json({ error:"Please provide at least 80 characters of source notes." }, { status:400 });
  if (source.length > 60000) return Response.json({ error:"Please keep input under 60,000 characters." }, { status:413 });
  if (!process.env.OPENAI_API_KEY) return Response.json({ error:"AI is not configured. Add OPENAI_API_KEY to .env.local and restart the server." }, { status:503 });
  const client = new OpenAI({ apiKey:process.env.OPENAI_API_KEY });
  const extracted = await stage(client, EXTRACTION_PROMPT, "Company: "+(body.companyName || "Not provided")+"\n\n"+source);
  const analysis = await stage(client, ANALYSIS_PROMPT, extracted);
  const memo = await stage(client, MEMO_PROMPT, "FACTS:\n"+extracted+"\n\nANALYSIS:\n"+analysis);
  return Response.json({ memo, extracted, analysis });
 } catch (e) { console.error(e); return Response.json({ error:"Generation failed. Check server logs and API configuration." }, { status:500 }); }
}
