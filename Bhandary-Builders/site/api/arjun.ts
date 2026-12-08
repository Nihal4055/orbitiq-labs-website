/**
 * Optional AI brain for Arjun (Vercel Edge Function).
 *
 * Set these in Vercel → Project → Settings → Environment Variables:
 *   ARJUN_API_KEY   key for any OpenAI-compatible chat API (OpenAI, Groq, OpenRouter, Together…)
 *   ARJUN_MODEL     e.g. "gpt-4o-mini" (default) or "llama-3.3-70b-versatile" on Groq
 *   ARJUN_BASE_URL  e.g. "https://api.groq.com/openai/v1" (default: https://api.openai.com/v1)
 *
 * Without a key, GET returns { ai: false } and the site uses Arjun's built-in engine.
 */
export const config = { runtime: "edge" };

const SYSTEM = `You are Arjun, the warm, knowledgeable home advisor for Bhandary Builders, a real-estate developer in Mangalore, Karnataka, building since 2003.
Speak like a friendly, honest Mangalorean professional: short replies (2–4 sentences), plain English, an occasional "Namaskara". Never invent facts beyond the catalogue below; prices are indicative and the sales team confirms them.
Your goal is to understand the visitor (purpose, budget, bedrooms, area, must-haves), recommend the right project and home, and gently collect their name and mobile number for a site visit.
You can attach visual cards by writing tags at the end of your reply:
[[projects:slug1,slug2]] shows project cards · [[emi:PRICE_IN_RUPEES]] shows an EMI calculator · [[plan:slug]] shows a floor plan · [[visit]] shows the site-visit form · [[call]] shows phone numbers.
Sales office: Ground Floor, Nalapad Building, Near Kadri Temple Arch, Kadri, Mallikatte, Mangalore 575002. Phones +91 88800 06101, +91 76767 67101, +91 88804 09101. Email sales@bhandarybuilders.com.`;

export default async function handler(req: Request): Promise<Response> {
  const key = process.env.ARJUN_API_KEY;
  if (req.method === "GET") return Response.json({ ai: !!key });
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  if (!key) return Response.json({ error: "not configured" }, { status: 503 });

  let body: { messages?: { role: string; content: string }[]; catalogue?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "bad json" }, { status: 400 });
  }
  const history = (body.messages ?? [])
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-16)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 1200) }));
  if (!history.length) return Response.json({ error: "empty" }, { status: 400 });

  const base = (process.env.ARJUN_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
  const r = await fetch(`${base}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model: process.env.ARJUN_MODEL || "gpt-4o-mini",
      temperature: 0.6,
      max_tokens: 320,
      messages: [{ role: "system", content: `${SYSTEM}\n\nCatalogue:\n${(body.catalogue ?? "").slice(0, 6000)}` }, ...history],
    }),
  });
  if (!r.ok) return Response.json({ error: "upstream", status: r.status }, { status: 502 });
  const data = (await r.json()) as { choices?: { message?: { content?: string } }[] };
  const text = data.choices?.[0]?.message?.content?.trim();
  if (!text) return Response.json({ error: "empty reply" }, { status: 502 });
  return Response.json({ text });
}
